import type { FastifyRequest, FastifyReply } from "fastify";
import { db, apiKeys, users } from "../db/index.js";
import { eq, and } from "drizzle-orm";
import bcrypt from "bcrypt";

export interface AuthContext {
  userId: string | null;
  accountType: "community" | "verified" | "enterprise" | "admin" | "anonymous";
  scopes: string[];
  isAuthenticated: boolean;
  apiKeyId: string | null;
}

declare module "fastify" {
  interface FastifyRequest {
    auth: AuthContext;
  }
}

const ANON_CONTEXT: AuthContext = {
  userId: null,
  accountType: "anonymous",
  scopes: ["read:incidents"],
  isAuthenticated: false,
  apiKeyId: null,
};

export async function authPreHandler(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const authHeader = request.headers.authorization;

  if (!authHeader) {
    request.auth = ANON_CONTEXT;
    return;
  }

  const [scheme, token] = authHeader.split(" ");

  if (!scheme || !token) {
    request.auth = ANON_CONTEXT;
    return;
  }

  // ── API Key (mir_live_... format) ────────────────────────────────────────
  if (scheme === "Bearer" && token.startsWith("mir_live_")) {
    try {
      const prefix = token.slice(0, 8);

      // Load all non-revoked keys with this prefix (should be very few)
      const candidates = await db
        .select({
          id: apiKeys.id,
          userId: apiKeys.userId,
          keyHash: apiKeys.keyHash,
          scopes: apiKeys.scopes,
          expiresAt: apiKeys.expiresAt,
        })
        .from(apiKeys)
        .where(and(eq(apiKeys.keyPrefix, prefix), eq(apiKeys.revoked, false)));

      for (const candidate of candidates) {
        if (candidate.expiresAt && candidate.expiresAt < new Date()) {
          continue;
        }

        const matches = await bcrypt.compare(token, candidate.keyHash);

        if (matches) {
          // Update last_used_at without blocking the request
          db.update(apiKeys)
            .set({ lastUsedAt: new Date() })
            .where(eq(apiKeys.id, candidate.id))
            .catch(() => {});

          const [user] = await db
            .select({ accountType: users.accountType })
            .from(users)
            .where(eq(users.id, candidate.userId))
            .limit(1);

          request.auth = {
            userId: candidate.userId,
            accountType: (user?.accountType as AuthContext["accountType"]) ?? "community",
            scopes: candidate.scopes ?? ["read:incidents"],
            isAuthenticated: true,
            apiKeyId: candidate.id,
          };
          return;
        }
      }

      // No matching key found — treat as anonymous but surface the error
      reply.code(401).send({ error: "Invalid or expired API key" });
      return;
    } catch (err) {
      request.server.log.error(err, "API key auth error");
      reply.code(500).send({ error: "Authentication error" });
      return;
    }
  }

  // ── JWT ──────────────────────────────────────────────────────────────────
  if (scheme === "Bearer") {
    try {
      const payload = await request.jwtVerify<{
        sub: string;
        accountType: string;
        scopes: string[];
      }>();

      request.auth = {
        userId: payload.sub,
        accountType: (payload.accountType as AuthContext["accountType"]) ?? "community",
        scopes: payload.scopes ?? ["read:incidents"],
        isAuthenticated: true,
        apiKeyId: null,
      };
      return;
    } catch {
      reply.code(401).send({ error: "Invalid or expired JWT" });
      return;
    }
  }

  // Unknown scheme
  request.auth = ANON_CONTEXT;
}

/** Require authentication — call in preHandler array */
export async function requireAuth(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  if (!request.auth?.isAuthenticated) {
    reply.code(401).send({ error: "Authentication required" });
  }
}

/** Require a specific scope */
export function requireScope(scope: string) {
  return async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
    if (!request.auth?.scopes?.includes(scope)) {
      reply.code(403).send({ error: `Scope '${scope}' required` });
    }
  };
}
