import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { db, incidents, incidentCodeContext, confirmations, models, providers, users, taxonomyVersions } from "../db/index.js";
import { eq, and, gte, lte, ilike, desc, asc, gt, sql, or } from "drizzle-orm";
import { generateMirId } from "../lib/mir-id.js";
import { authPreHandler, requireAuth, requireScope } from "../middleware/auth.js";
import { BEHAVIOR_CATEGORIES, INCIDENT_STATUSES } from "@mir/shared";

const categorySlugValues = Object.keys(BEHAVIOR_CATEGORIES) as [string, ...string[]];
const statusValues = [...INCIDENT_STATUSES] as [string, ...string[]];

const CreateIncidentSchema = z.object({
  title: z.string().min(10).max(200),
  description: z.string().min(20).max(10000),
  reproduction_steps: z.string().max(5000).optional(),
  model_id: z.string().uuid().optional(),
  provider_id: z.string().uuid().optional(),
  model_identifier_raw: z.string().max(255).optional(),
  model_version_raw: z.string().max(128).optional(),
  category_slug: z.enum(categorySlugValues).optional(),
  subcategory_slug: z.string().max(64).optional(),
  severity_reported: z.number().int().min(1).max(5),
  agent: z.string().max(64).optional(),
  agent_version: z.string().max(64).optional(),
  cli_version: z.string().max(64).optional(),
  os_type: z.enum(["linux", "macos", "windows", "other"]).optional(),
  occurred_at: z.string().datetime().optional(),
  code_context: z
    .object({
      prompt_snippet: z.string().max(4000).optional(),
      response_snippet: z.string().max(4000).optional(),
    })
    .optional(),
});

const PatchIncidentSchema = z.object({
  description: z.string().min(20).max(10000).optional(),
  reproduction_steps: z.string().max(5000).optional(),
  severity_reported: z.number().int().min(1).max(5).optional(),
});

const ConfirmSchema = z.object({
  confirmation_type: z.enum(["confirm", "dispute", "partial"]),
  severity_vote: z.number().int().min(1).max(5).optional(),
  notes: z.string().max(2000).optional(),
});

const ListQuerySchema = z.object({
  model_id: z.string().uuid().optional(),
  provider_id: z.string().uuid().optional(),
  severity: z.coerce.number().int().min(1).max(5).optional(),
  severity_min: z.coerce.number().int().min(1).max(5).optional(),
  severity_max: z.coerce.number().int().min(1).max(5).optional(),
  category: z.enum(categorySlugValues).optional(),
  agent: z.string().optional(),
  status: z.enum(statusValues).optional(),
  confirmed: z.enum(["true", "false"]).optional(),
  since: z.string().datetime().optional(),
  until: z.string().datetime().optional(),
  q: z.string().max(200).optional(),
  sort: z.enum(["created_at", "severity", "confirmation_count"]).default("created_at"),
  order: z.enum(["asc", "desc"]).default("desc"),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  cursor: z.string().optional(), // base64 encoded {created_at, id}
});

function encodeCursor(createdAt: Date, id: string): string {
  return Buffer.from(JSON.stringify({ t: createdAt.toISOString(), id })).toString("base64url");
}

function decodeCursor(cursor: string): { t: string; id: string } | null {
  try {
    return JSON.parse(Buffer.from(cursor, "base64url").toString());
  } catch {
    return null;
  }
}

const incidentsRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.addHook("preHandler", authPreHandler);

  // ── GET /v1/incidents ─────────────────────────────────────────────────────
  fastify.get("/v1/incidents", async (request, reply) => {
    const parseResult = ListQuerySchema.safeParse(request.query);
    if (!parseResult.success) {
      return reply.code(400).send({ error: "Invalid query parameters", details: parseResult.error.flatten() });
    }

    const q = parseResult.data;
    const conditions = [];

    if (q.model_id) conditions.push(eq(incidents.modelId, q.model_id));
    if (q.provider_id) conditions.push(eq(incidents.providerId, q.provider_id));
    if (q.category) conditions.push(eq(incidents.categorySlug, q.category));
    if (q.agent) conditions.push(ilike(incidents.agent, `%${q.agent}%`));
    if (q.status) conditions.push(eq(incidents.status, q.status));
    if (q.severity) conditions.push(eq(incidents.severityReported, q.severity));
    if (q.severity_min) conditions.push(gte(incidents.severityReported, q.severity_min));
    if (q.severity_max) conditions.push(lte(incidents.severityReported, q.severity_max));
    if (q.since) conditions.push(gte(incidents.createdAt, new Date(q.since)));
    if (q.until) conditions.push(lte(incidents.createdAt, new Date(q.until)));
    if (q.confirmed === "true") conditions.push(gte(incidents.confirmationCount, 1));
    if (q.confirmed === "false") conditions.push(eq(incidents.confirmationCount, 0));

    if (q.q) {
      conditions.push(
        sql`to_tsvector('english', coalesce(${incidents.title}, '') || ' ' || coalesce(${incidents.description}, '')) @@ plainto_tsquery('english', ${q.q})`
      );
    }

    if (q.cursor) {
      const decoded = decodeCursor(q.cursor);
      if (decoded) {
        conditions.push(
          or(
            lt_cursor(incidents.createdAt, new Date(decoded.t)),
            and(eq(incidents.createdAt, new Date(decoded.t)), gt(incidents.id, decoded.id))
          )
        );
      }
    }

    const sortCol =
      q.sort === "severity"
        ? incidents.severityReported
        : q.sort === "confirmation_count"
        ? incidents.confirmationCount
        : incidents.createdAt;

    const orderFn = q.order === "asc" ? asc : desc;

    const rows = await db
      .select({
        id: incidents.id,
        mirId: incidents.mirId,
        title: incidents.title,
        categorySlug: incidents.categorySlug,
        subcategorySlug: incidents.subcategorySlug,
        severityReported: incidents.severityReported,
        severityComputed: incidents.severityComputed,
        status: incidents.status,
        confirmationCount: incidents.confirmationCount,
        disputeCount: incidents.disputeCount,
        agent: incidents.agent,
        agentVersion: incidents.agentVersion,
        osType: incidents.osType,
        modelId: incidents.modelId,
        providerId: incidents.providerId,
        unknownModelFlag: incidents.unknownModelFlag,
        modelIdentifierRaw: incidents.modelIdentifierRaw,
        occurredAt: incidents.occurredAt,
        createdAt: incidents.createdAt,
        updatedAt: incidents.updatedAt,
        publishedAt: incidents.publishedAt,
        providerSlug: providers.slug,
        providerName: providers.name,
        modelSlug: models.slug,
        modelDisplayName: models.displayName,
      })
      .from(incidents)
      .leftJoin(providers, eq(incidents.providerId, providers.id))
      .leftJoin(models, eq(incidents.modelId, models.id))
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(orderFn(sortCol), asc(incidents.id))
      .limit(q.limit + 1);

    const hasMore = rows.length > q.limit;
    const items = hasMore ? rows.slice(0, q.limit) : rows;

    const nextCursor =
      hasMore && items.length > 0
        ? encodeCursor(items[items.length - 1].createdAt, items[items.length - 1].id)
        : null;

    return reply.send({
      data: items,
      pagination: {
        limit: q.limit,
        has_more: hasMore,
        next_cursor: nextCursor,
      },
    });
  });

  // ── GET /v1/incidents/:id ────────────────────────────────────────────────
  fastify.get<{ Params: { id: string } }>("/v1/incidents/:id", async (request, reply) => {
    const { id } = request.params;

    // Support lookup by UUID or MIR-YYYY-NNNNN
    const condition = id.startsWith("MIR-")
      ? eq(incidents.mirId, id)
      : eq(incidents.id, id);

    const [row] = await db
      .select({
        incident: incidents,
        provider: providers,
        model: models,
      })
      .from(incidents)
      .leftJoin(providers, eq(incidents.providerId, providers.id))
      .leftJoin(models, eq(incidents.modelId, models.id))
      .where(condition)
      .limit(1);

    if (!row) {
      return reply.code(404).send({ error: "Incident not found" });
    }

    // Fetch code context if present
    let codeCtx = null;
    if (row.incident.hasCodeContext) {
      const [ctx] = await db
        .select()
        .from(incidentCodeContext)
        .where(eq(incidentCodeContext.incidentId, row.incident.id))
        .limit(1);
      codeCtx = ctx ?? null;
    }

    // Recent confirmations summary
    const confirmSummary = await db
      .select({
        confirmationType: confirmations.confirmationType,
        count: sql<number>`count(*)::int`,
      })
      .from(confirmations)
      .where(eq(confirmations.incidentId, row.incident.id))
      .groupBy(confirmations.confirmationType);

    return reply.send({
      ...row.incident,
      provider: row.provider,
      model: row.model,
      code_context: codeCtx,
      confirmation_summary: confirmSummary,
    });
  });

  // ── POST /v1/incidents ───────────────────────────────────────────────────
  fastify.post("/v1/incidents", {
    preHandler: [requireScope("submit:incident")],
    handler: async (request, reply) => {
      const body = request.body as unknown;
      const parseResult = CreateIncidentSchema.safeParse(body);
      if (!parseResult.success) {
        return reply.code(422).send({ error: "Validation failed", details: parseResult.error.flatten() });
      }

      const data = parseResult.data;

      // Verify model/provider exist if provided
      if (data.model_id) {
        const [model] = await db
          .select({ id: models.id, providerId: models.providerId })
          .from(models)
          .where(eq(models.id, data.model_id))
          .limit(1);

        if (!model) {
          return reply.code(422).send({ error: "model_id not found" });
        }

        // Auto-resolve provider from model if not provided
        if (!data.provider_id) {
          data.provider_id = model.providerId;
        }
      }

      if (data.provider_id) {
        const [provider] = await db
          .select({ id: providers.id })
          .from(providers)
          .where(eq(providers.id, data.provider_id))
          .limit(1);

        if (!provider) {
          return reply.code(422).send({ error: "provider_id not found" });
        }
      }

      // Fetch current taxonomy version
      const [taxVersion] = await db
        .select({ id: taxonomyVersions.id })
        .from(taxonomyVersions)
        .orderBy(desc(taxonomyVersions.id))
        .limit(1);

      const mirId = await generateMirId();

      const [newIncident] = await db
        .insert(incidents)
        .values({
          mirId,
          title: data.title,
          description: data.description,
          reproductionSteps: data.reproduction_steps,
          modelId: data.model_id,
          providerId: data.provider_id,
          reporterId: request.auth.userId ?? undefined,
          taxonomyVerId: taxVersion?.id,
          categorySlug: data.category_slug,
          subcategorySlug: data.subcategory_slug,
          severityReported: data.severity_reported,
          agent: data.agent,
          agentVersion: data.agent_version,
          cliVersion: data.cli_version,
          osType: data.os_type,
          modelIdentifierRaw: data.model_identifier_raw,
          modelVersionRaw: data.model_version_raw,
          unknownModelFlag: !data.model_id,
          occurredAt: data.occurred_at ? new Date(data.occurred_at) : undefined,
          hasCodeContext: !!(data.code_context?.prompt_snippet || data.code_context?.response_snippet),
          status: "open",
          publishedAt: new Date(),
        })
        .returning();

      // Insert code context if present
      if (newIncident && data.code_context) {
        const { prompt_snippet, response_snippet } = data.code_context;
        if (prompt_snippet || response_snippet) {
          await db.insert(incidentCodeContext).values({
            incidentId: newIncident.id,
            promptSnippet: prompt_snippet,
            responseSnippet: response_snippet,
            redactionLog: null,
          });
        }
      }

      // Increment user submission count
      if (request.auth.userId) {
        db.update(users)
          .set({ submissionCount: sql`${users.submissionCount} + 1` })
          .where(eq(users.id, request.auth.userId))
          .catch(() => {});
      }

      return reply.code(201).send(newIncident);
    },
  });

  // ── PATCH /v1/incidents/:id ──────────────────────────────────────────────
  fastify.patch<{ Params: { id: string } }>("/v1/incidents/:id", {
    preHandler: [requireAuth],
    handler: async (request, reply) => {
      const { id } = request.params;

      const parseResult = PatchIncidentSchema.safeParse(request.body);
      if (!parseResult.success) {
        return reply.code(422).send({ error: "Validation failed", details: parseResult.error.flatten() });
      }

      const [existing] = await db
        .select({ id: incidents.id, reporterId: incidents.reporterId, status: incidents.status })
        .from(incidents)
        .where(eq(incidents.id, id))
        .limit(1);

      if (!existing) {
        return reply.code(404).send({ error: "Incident not found" });
      }

      // Only reporter or admin can patch
      const isAdmin = request.auth.accountType === "admin";
      if (!isAdmin && existing.reporterId !== request.auth.userId) {
        return reply.code(403).send({ error: "You can only edit your own incidents" });
      }

      // Cannot edit resolved/duplicate incidents
      if (["resolved", "duplicate", "invalid"].includes(existing.status ?? "")) {
        return reply.code(409).send({ error: "Incident is closed and cannot be edited" });
      }

      const data = parseResult.data;
      const updates: Partial<typeof incidents.$inferInsert> = {
        updatedAt: new Date(),
      };

      if (data.description !== undefined) updates.description = data.description;
      if (data.reproduction_steps !== undefined) updates.reproductionSteps = data.reproduction_steps;
      if (data.severity_reported !== undefined) updates.severityReported = data.severity_reported;

      const [updated] = await db
        .update(incidents)
        .set(updates)
        .where(eq(incidents.id, id))
        .returning();

      return reply.send(updated);
    },
  });

  // ── POST /v1/incidents/:id/confirm ───────────────────────────────────────
  fastify.post<{ Params: { id: string } }>("/v1/incidents/:id/confirm", {
    preHandler: [requireAuth, requireScope("submit:incident")],
    handler: async (request, reply) => {
      const { id } = request.params;

      const parseResult = ConfirmSchema.safeParse(request.body);
      if (!parseResult.success) {
        return reply.code(422).send({ error: "Validation failed", details: parseResult.error.flatten() });
      }

      const [incident] = await db
        .select({ id: incidents.id, reporterId: incidents.reporterId })
        .from(incidents)
        .where(eq(incidents.id, id))
        .limit(1);

      if (!incident) {
        return reply.code(404).send({ error: "Incident not found" });
      }

      // Users cannot confirm their own incidents
      if (incident.reporterId === request.auth.userId) {
        return reply.code(409).send({ error: "You cannot confirm your own incident" });
      }

      const data = parseResult.data;

      // Upsert confirmation (unique on incident + user)
      const [confirmation] = await db
        .insert(confirmations)
        .values({
          incidentId: id,
          userId: request.auth.userId ?? undefined,
          confirmationType: data.confirmation_type,
          severityVote: data.severity_vote,
          notes: data.notes,
        })
        .onConflictDoUpdate({
          target: [confirmations.incidentId, confirmations.userId],
          set: {
            confirmationType: data.confirmation_type,
            severityVote: data.severity_vote,
            notes: data.notes,
            createdAt: new Date(),
          },
        })
        .returning();

      // Recompute confirmation / dispute counts
      const counts = await db
        .select({
          type: confirmations.confirmationType,
          count: sql<number>`count(*)::int`,
        })
        .from(confirmations)
        .where(eq(confirmations.incidentId, id))
        .groupBy(confirmations.confirmationType);

      const confirmedCount = counts
        .filter((c) => c.type === "confirm" || c.type === "partial")
        .reduce((s, c) => s + c.count, 0);
      const disputedCount = counts.find((c) => c.type === "dispute")?.count ?? 0;

      const newStatus =
        confirmedCount >= 3 ? "confirmed" : undefined;

      await db
        .update(incidents)
        .set({
          confirmationCount: confirmedCount,
          disputeCount: disputedCount,
          updatedAt: new Date(),
          ...(newStatus ? { status: newStatus } : {}),
        })
        .where(eq(incidents.id, id));

      return reply.code(201).send(confirmation);
    },
  });
};

// helper to avoid ts complaint about undefined in `lt`
function lt_cursor(col: typeof incidents.createdAt, val: Date) {
  return sql`${col} < ${val}`;
}

export default incidentsRoutes;
