import type { FastifyInstance } from "fastify";
import type { Redis } from "ioredis";
import fastifyRateLimit from "@fastify/rate-limit";

export interface RateLimitConfig {
  windowMs: number;
  max: number;
}

export const RATE_LIMITS = {
  anonymous: { windowMs: 60_000, max: 30 },       // 30 req/min
  community: { windowMs: 60_000, max: 120 },       // 120 req/min
  verified: { windowMs: 60_000, max: 600 },        // 600 req/min
  enterprise: { windowMs: 60_000, max: 3000 },     // 3000 req/min
  admin: { windowMs: 60_000, max: 10_000 },        // effectively unlimited
} as const;

export async function registerRateLimit(
  fastify: FastifyInstance,
  redis: Redis
) {
  await fastify.register(fastifyRateLimit, {
    global: true,
    redis,
    // Use sliding window with Redis
    timeWindow: RATE_LIMITS.anonymous.windowMs,
    max: async (request) => {
      const auth = (request as any).auth;
      if (!auth?.isAuthenticated) return RATE_LIMITS.anonymous.max;

      switch (auth.accountType) {
        case "admin":
          return RATE_LIMITS.admin.max;
        case "enterprise":
          return RATE_LIMITS.enterprise.max;
        case "verified":
          return RATE_LIMITS.verified.max;
        case "community":
        default:
          return RATE_LIMITS.community.max;
      }
    },
    keyGenerator: (request) => {
      const auth = (request as any).auth;
      if (auth?.userId) return `rl:user:${auth.userId}`;
      // Fall back to IP
      return `rl:ip:${request.ip}`;
    },
    errorResponseBuilder: (_request, context) => ({
      error: "Too Many Requests",
      message: `Rate limit exceeded. Try again in ${Math.ceil(context.ttl / 1000)}s`,
      retryAfter: Math.ceil(context.ttl / 1000),
    }),
  });
}
