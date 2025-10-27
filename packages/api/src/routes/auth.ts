import type { FastifyPluginAsync } from "fastify";
import { db, apiKeys, users } from "../db/index.js";
import { eq, and } from "drizzle-orm";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import { z } from "zod";
import { authPreHandler, requireAuth } from "../middleware/auth.js";

const BCRYPT_ROUNDS = 12;

/** Generate a cryptographically random API key in mir_live_<random> format */
function generateRawApiKey(): string {
  // 32 bytes of random hex = 64 char suffix
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return `mir_live_${hex}`;
}

const CreateApiKeySchema = z.object({
  name: z.string().min(1).max(128),
  scopes: z
    .array(z.enum(["submit:incident", "read:incidents", "admin:incidents"]))
    .default(["submit:incident", "read:incidents"]),
  expires_in_days: z.number().int().min(1).max(3650).optional(), // up to 10 years
});

const authRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.addHook("preHandler", authPreHandler);

  // ── POST /v1/auth/api-keys ────────────────────────────────────────────────
  fastify.post("/v1/auth/api-keys", {
    preHandler: [requireAuth],
    handler: async (request, reply) => {
      const parseResult = CreateApiKeySchema.safeParse(request.body);
      if (!parseResult.success) {
        return reply.code(422).send({
          error: "Validation failed",
          details: parseResult.error.flatten(),
        });
      }

      if (!request.auth.userId) {
        return reply.code(401).send({ error: "Authentication required" });
      }

      // Verify user exists and is active
      const [user] = await db
        .select({ id: users.id, isActive: users.isActive, accountType: users.accountType })
        .from(users)
        .where(eq(users.id, request.auth.userId))
        .limit(1);

      if (!user || !user.isActive) {
        return reply.code(403).send({ error: "User account is inactive" });
      }

      const data = parseResult.data;

      // Non-admin users cannot create admin scoped keys
      if (
        data.scopes.includes("admin:incidents") &&
        user.accountType !== "admin"
      ) {
        return reply.code(403).send({ error: "Admin scope requires admin account" });
      }

      // Generate raw key — returned once, never stored in plaintext
      const rawKey = generateRawApiKey();
      const keyPrefix = rawKey.slice(0, 8); // "mir_live"
      const keyHash = await bcrypt.hash(rawKey, BCRYPT_ROUNDS);

      const expiresAt = data.expires_in_days
        ? new Date(Date.now() + data.expires_in_days * 86_400_000)
        : null;

      const [created] = await db
        .insert(apiKeys)
        .values({
          userId: request.auth.userId,
          name: data.name,
          keyPrefix,
          keyHash,
          scopes: data.scopes,
          expiresAt: expiresAt ?? undefined,
          revoked: false,
        })
        .returning({
          id: apiKeys.id,
          name: apiKeys.name,
          keyPrefix: apiKeys.keyPrefix,
          scopes: apiKeys.scopes,
          expiresAt: apiKeys.expiresAt,
          createdAt: apiKeys.createdAt,
        });

      // Return raw key ONCE in the response — not stored
      return reply.code(201).send({
        ...created,
        key: rawKey,
        warning: "Store this key securely. It will not be shown again.",
      });
    },
  });

  // ── GET /v1/auth/api-keys ─────────────────────────────────────────────────
  fastify.get("/v1/auth/api-keys", {
    preHandler: [requireAuth],
    handler: async (request, reply) => {
      if (!request.auth.userId) {
        return reply.code(401).send({ error: "Authentication required" });
      }

      const keys = await db
        .select({
          id: apiKeys.id,
          name: apiKeys.name,
          keyPrefix: apiKeys.keyPrefix,
          scopes: apiKeys.scopes,
          lastUsedAt: apiKeys.lastUsedAt,
          expiresAt: apiKeys.expiresAt,
          revoked: apiKeys.revoked,
          createdAt: apiKeys.createdAt,
        })
        .from(apiKeys)
        .where(
          and(
            eq(apiKeys.userId, request.auth.userId),
            eq(apiKeys.revoked, false)
          )
        )
        .orderBy(apiKeys.createdAt);

      return reply.send({ data: keys });
    },
  });

  // ── DELETE /v1/auth/api-keys/:id ──────────────────────────────────────────
  fastify.delete<{ Params: { id: string } }>("/v1/auth/api-keys/:id", {
    preHandler: [requireAuth],
    handler: async (request, reply) => {
      if (!request.auth.userId) {
        return reply.code(401).send({ error: "Authentication required" });
      }

      const { id } = request.params;

      const [key] = await db
        .select({ id: apiKeys.id, userId: apiKeys.userId, revoked: apiKeys.revoked })
        .from(apiKeys)
        .where(eq(apiKeys.id, id))
        .limit(1);

      if (!key) {
        return reply.code(404).send({ error: "API key not found" });
      }

      // Only the key owner or an admin can revoke
      const isAdmin = request.auth.accountType === "admin";
      if (!isAdmin && key.userId !== request.auth.userId) {
        return reply.code(403).send({ error: "Not authorized to revoke this key" });
      }

      if (key.revoked) {
        return reply.code(409).send({ error: "API key is already revoked" });
      }

      await db
        .update(apiKeys)
        .set({ revoked: true })
        .where(eq(apiKeys.id, id));

      return reply.code(204).send();
    },
  });
};

export default authRoutes;
