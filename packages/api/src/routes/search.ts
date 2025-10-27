import type { FastifyPluginAsync } from "fastify";
import { db, incidents, models, providers } from "../db/index.js";
import { eq, and, sql, desc, asc, gte, lte } from "drizzle-orm";
import { z } from "zod";
import { authPreHandler } from "../middleware/auth.js";

const SearchQuerySchema = z.object({
  q: z.string().min(2).max(500),
  model_id: z.string().uuid().optional(),
  provider_id: z.string().uuid().optional(),
  category: z.string().optional(),
  severity_min: z.coerce.number().int().min(1).max(5).optional(),
  severity_max: z.coerce.number().int().min(1).max(5).optional(),
  status: z.string().optional(),
  agent: z.string().optional(),
  since: z.string().datetime().optional(),
  until: z.string().datetime().optional(),
  sort: z.enum(["relevance", "created_at", "severity"]).default("relevance"),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});

const searchRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.addHook("preHandler", authPreHandler);

  // ── GET /v1/search ───────────────────────────────────────────────────────
  fastify.get("/v1/search", async (request, reply) => {
    const parseResult = SearchQuerySchema.safeParse(request.query);
    if (!parseResult.success) {
      return reply.code(400).send({
        error: "Invalid query parameters",
        details: parseResult.error.flatten(),
      });
    }

    const q = parseResult.data;
    const conditions = [];

    // Full-text search using tsvector
    const tsQuery = sql`plainto_tsquery('english', ${q.q})`;
    conditions.push(
      sql`to_tsvector('english', coalesce(${incidents.title}, '') || ' ' || coalesce(${incidents.description}, '')) @@ ${tsQuery}`
    );

    if (q.model_id) conditions.push(eq(incidents.modelId, q.model_id));
    if (q.provider_id) conditions.push(eq(incidents.providerId, q.provider_id));
    if (q.category) conditions.push(eq(incidents.categorySlug, q.category));
    if (q.status) conditions.push(eq(incidents.status, q.status));
    if (q.severity_min) conditions.push(gte(incidents.severityReported, q.severity_min));
    if (q.severity_max) conditions.push(lte(incidents.severityReported, q.severity_max));
    if (q.since) conditions.push(gte(incidents.createdAt, new Date(q.since)));
    if (q.until) conditions.push(lte(incidents.createdAt, new Date(q.until)));
    if (q.agent) conditions.push(eq(incidents.agent, q.agent));

    // Relevance rank using ts_rank
    const rankExpr = sql<number>`ts_rank(
      to_tsvector('english', coalesce(${incidents.title}, '') || ' ' || coalesce(${incidents.description}, '')),
      ${tsQuery}
    )`;

    const orderExpr =
      q.sort === "relevance"
        ? desc(rankExpr)
        : q.sort === "severity"
        ? desc(incidents.severityReported)
        : desc(incidents.createdAt);

    const rows = await db
      .select({
        id: incidents.id,
        mirId: incidents.mirId,
        title: incidents.title,
        description: incidents.description,
        categorySlug: incidents.categorySlug,
        severityReported: incidents.severityReported,
        status: incidents.status,
        confirmationCount: incidents.confirmationCount,
        agent: incidents.agent,
        createdAt: incidents.createdAt,
        relevanceScore: rankExpr,
        providerSlug: providers.slug,
        providerName: providers.name,
        modelSlug: models.slug,
        modelDisplayName: models.displayName,
      })
      .from(incidents)
      .leftJoin(providers, eq(incidents.providerId, providers.id))
      .leftJoin(models, eq(incidents.modelId, models.id))
      .where(and(...conditions))
      .orderBy(orderExpr)
      .limit(q.limit)
      .offset(q.offset);

    const [countRow] = await db
      .select({ total: sql<number>`count(*)::int` })
      .from(incidents)
      .where(and(...conditions));

    return reply.send({
      query: q.q,
      data: rows,
      total: countRow?.total ?? 0,
      limit: q.limit,
      offset: q.offset,
    });
  });
};

export default searchRoutes;
