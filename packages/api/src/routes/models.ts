import type { FastifyPluginAsync } from "fastify";
import { db, models, providers, incidents, modelHealthSnapshots } from "../db/index.js";
import { eq, and, desc, asc, sql, ilike, gte, lte } from "drizzle-orm";
import { z } from "zod";
import { authPreHandler } from "../middleware/auth.js";

const ListModelsQuerySchema = z.object({
  provider_id: z.string().uuid().optional(),
  provider_slug: z.string().optional(),
  is_multimodal: z.enum(["true", "false"]).optional(),
  is_open_weights: z.enum(["true", "false"]).optional(),
  q: z.string().max(200).optional(),
  sort: z.enum(["display_name", "release_date", "incident_count"]).default("display_name"),
  order: z.enum(["asc", "desc"]).default("asc"),
  limit: z.coerce.number().int().min(1).max(200).default(50),
  offset: z.coerce.number().int().min(0).default(0),
});

const IncidentsForModelQuerySchema = z.object({
  status: z.string().optional(),
  severity: z.coerce.number().int().min(1).max(5).optional(),
  category: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});

const modelsRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.addHook("preHandler", authPreHandler);

  // ── GET /v1/models ───────────────────────────────────────────────────────
  fastify.get("/v1/models", async (request, reply) => {
    const parseResult = ListModelsQuerySchema.safeParse(request.query);
    if (!parseResult.success) {
      return reply.code(400).send({ error: "Invalid query parameters", details: parseResult.error.flatten() });
    }

    const q = parseResult.data;
    const conditions = [];

    if (q.provider_id) conditions.push(eq(models.providerId, q.provider_id));
    if (q.is_multimodal !== undefined) {
      conditions.push(eq(models.isMultimodal, q.is_multimodal === "true"));
    }
    if (q.is_open_weights !== undefined) {
      conditions.push(eq(models.isOpenWeights, q.is_open_weights === "true"));
    }
    if (q.q) {
      conditions.push(
        ilike(models.displayName, `%${q.q}%`)
      );
    }

    // For provider_slug filter, join with providers
    let providerIdFromSlug: string | undefined;
    if (q.provider_slug) {
      const [prov] = await db
        .select({ id: providers.id })
        .from(providers)
        .where(eq(providers.slug, q.provider_slug))
        .limit(1);
      if (prov) {
        conditions.push(eq(models.providerId, prov.id));
      } else {
        // No matches for this slug
        return reply.send({ data: [], total: 0, limit: q.limit, offset: q.offset });
      }
    }

    // Incident count subquery
    const incidentCountSq = db
      .select({
        modelId: incidents.modelId,
        count: sql<number>`count(*)::int`.as("incident_count"),
      })
      .from(incidents)
      .groupBy(incidents.modelId)
      .as("incident_counts");

    const orderCol =
      q.sort === "release_date"
        ? models.releaseDate
        : q.sort === "incident_count"
        ? sql`coalesce(incident_counts.incident_count, 0)`
        : models.displayName;

    const orderFn = q.order === "desc" ? desc : asc;

    const rows = await db
      .select({
        id: models.id,
        slug: models.slug,
        displayName: models.displayName,
        family: models.family,
        versionTag: models.versionTag,
        contextWindow: models.contextWindow,
        parameterCount: models.parameterCount,
        isMultimodal: models.isMultimodal,
        isOpenWeights: models.isOpenWeights,
        apiIdentifier: models.apiIdentifier,
        releaseDate: models.releaseDate,
        trainingCutoff: models.trainingCutoff,
        deprecatedAt: models.deprecatedAt,
        providerId: models.providerId,
        providerSlug: providers.slug,
        providerName: providers.name,
        incidentCount: sql<number>`coalesce(incident_counts.incident_count, 0)`,
      })
      .from(models)
      .leftJoin(providers, eq(models.providerId, providers.id))
      .leftJoin(incidentCountSq, eq(models.id, incidentCountSq.modelId))
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(orderFn(orderCol))
      .limit(q.limit)
      .offset(q.offset);

    // Total count
    const [countRow] = await db
      .select({ total: sql<number>`count(*)::int` })
      .from(models)
      .leftJoin(providers, eq(models.providerId, providers.id))
      .where(conditions.length > 0 ? and(...conditions) : undefined);

    return reply.send({
      data: rows,
      total: countRow?.total ?? 0,
      limit: q.limit,
      offset: q.offset,
    });
  });

  // ── GET /v1/models/:id ──────────────────────────────────────────────────
  fastify.get<{ Params: { id: string } }>("/v1/models/:id", async (request, reply) => {
    const { id } = request.params;

    // Support UUID or slug (provider-slug/model-slug or just model-slug)
    const isUuid = /^[0-9a-f-]{36}$/i.test(id);
    const condition = isUuid ? eq(models.id, id) : eq(models.slug, id);

    const [row] = await db
      .select({
        model: models,
        provider: providers,
      })
      .from(models)
      .leftJoin(providers, eq(models.providerId, providers.id))
      .where(condition)
      .limit(1);

    if (!row) {
      return reply.code(404).send({ error: "Model not found" });
    }

    // Get latest health snapshot
    const [healthSnapshot] = await db
      .select()
      .from(modelHealthSnapshots)
      .where(eq(modelHealthSnapshots.modelId, row.model.id))
      .orderBy(desc(modelHealthSnapshots.snapshotAt))
      .limit(1);

    // Compute live incident stats
    const [stats] = await db
      .select({
        total: sql<number>`count(*)::int`,
        open: sql<number>`count(*) filter (where ${incidents.status} = 'open')::int`,
        confirmed: sql<number>`count(*) filter (where ${incidents.status} = 'confirmed')::int`,
        resolved: sql<number>`count(*) filter (where ${incidents.status} = 'resolved')::int`,
        avgSeverity: sql<number>`round(avg(${incidents.severityReported}), 1)`,
        incidents7d: sql<number>`count(*) filter (where ${incidents.createdAt} > now() - interval '7 days')::int`,
        incidents30d: sql<number>`count(*) filter (where ${incidents.createdAt} > now() - interval '30 days')::int`,
      })
      .from(incidents)
      .where(eq(incidents.modelId, row.model.id));

    return reply.send({
      ...row.model,
      provider: row.provider,
      health_snapshot: healthSnapshot ?? null,
      live_stats: stats,
    });
  });

  // ── GET /v1/models/:id/incidents ─────────────────────────────────────────
  fastify.get<{ Params: { id: string } }>("/v1/models/:id/incidents", async (request, reply) => {
    const { id } = request.params;

    const parseResult = IncidentsForModelQuerySchema.safeParse(request.query);
    if (!parseResult.success) {
      return reply.code(400).send({ error: "Invalid query parameters", details: parseResult.error.flatten() });
    }

    const q = parseResult.data;

    // Resolve model
    const isUuid = /^[0-9a-f-]{36}$/i.test(id);
    const [model] = await db
      .select({ id: models.id, displayName: models.displayName, slug: models.slug })
      .from(models)
      .where(isUuid ? eq(models.id, id) : eq(models.slug, id))
      .limit(1);

    if (!model) {
      return reply.code(404).send({ error: "Model not found" });
    }

    const conditions = [eq(incidents.modelId, model.id)];
    if (q.status) conditions.push(eq(incidents.status, q.status));
    if (q.severity) conditions.push(eq(incidents.severityReported, q.severity));
    if (q.category) conditions.push(eq(incidents.categorySlug, q.category));

    const rows = await db
      .select({
        id: incidents.id,
        mirId: incidents.mirId,
        title: incidents.title,
        categorySlug: incidents.categorySlug,
        severityReported: incidents.severityReported,
        status: incidents.status,
        confirmationCount: incidents.confirmationCount,
        agent: incidents.agent,
        createdAt: incidents.createdAt,
      })
      .from(incidents)
      .where(and(...conditions))
      .orderBy(desc(incidents.createdAt))
      .limit(q.limit)
      .offset(q.offset);

    const [countRow] = await db
      .select({ total: sql<number>`count(*)::int` })
      .from(incidents)
      .where(and(...conditions));

    return reply.send({
      model: { id: model.id, slug: model.slug, display_name: model.displayName },
      data: rows,
      total: countRow?.total ?? 0,
      limit: q.limit,
      offset: q.offset,
    });
  });
};

export default modelsRoutes;
