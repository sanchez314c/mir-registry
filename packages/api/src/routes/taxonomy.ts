import type { FastifyPluginAsync } from "fastify";
import { db, taxonomyVersions, taxonomyCategories } from "../db/index.js";
import { eq, desc, asc } from "drizzle-orm";
import { authPreHandler } from "../middleware/auth.js";

const taxonomyRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.addHook("preHandler", authPreHandler);

  // ── GET /v1/taxonomy ──────────────────────────────────────────────────────
  fastify.get("/v1/taxonomy", async (_request, reply) => {
    // Get the latest published taxonomy version
    const [latestVersion] = await db
      .select()
      .from(taxonomyVersions)
      .orderBy(desc(taxonomyVersions.id))
      .limit(1);

    if (!latestVersion) {
      return reply.code(404).send({ error: "No taxonomy version found" });
    }

    const categories = await db
      .select()
      .from(taxonomyCategories)
      .where(eq(taxonomyCategories.taxonomyVerId, latestVersion.id))
      .orderBy(asc(taxonomyCategories.sortOrder), asc(taxonomyCategories.slug));

    // Build hierarchy: group subcategories under parents
    const parents = categories.filter((c) => !c.parentSlug);
    const children = categories.filter((c) => !!c.parentSlug);

    const hierarchy = parents.map((parent) => ({
      ...parent,
      subcategories: children.filter((c) => c.parentSlug === parent.slug),
    }));

    return reply.send({
      version: latestVersion.version,
      published_at: latestVersion.publishedAt,
      notes: latestVersion.notes,
      categories: hierarchy,
      flat: categories,
    });
  });

  // ── GET /v1/taxonomy/versions ─────────────────────────────────────────────
  fastify.get("/v1/taxonomy/versions", async (_request, reply) => {
    const versions = await db
      .select()
      .from(taxonomyVersions)
      .orderBy(desc(taxonomyVersions.id));

    return reply.send({ data: versions });
  });

  // ── GET /v1/taxonomy/versions/:version ────────────────────────────────────
  fastify.get<{ Params: { version: string } }>(
    "/v1/taxonomy/versions/:version",
    async (request, reply) => {
      const { version } = request.params;

      const [taxVersion] = await db
        .select()
        .from(taxonomyVersions)
        .where(eq(taxonomyVersions.version, version))
        .limit(1);

      if (!taxVersion) {
        return reply.code(404).send({ error: "Taxonomy version not found" });
      }

      const categories = await db
        .select()
        .from(taxonomyCategories)
        .where(eq(taxonomyCategories.taxonomyVerId, taxVersion.id))
        .orderBy(asc(taxonomyCategories.sortOrder), asc(taxonomyCategories.slug));

      return reply.send({
        version: taxVersion.version,
        published_at: taxVersion.publishedAt,
        notes: taxVersion.notes,
        categories,
      });
    }
  );
};

export default taxonomyRoutes;
