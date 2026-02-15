import "dotenv/config";
import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import jwt from "@fastify/jwt";
import { Redis } from "ioredis";
import { sql } from "drizzle-orm";
import { db } from "./db/index.js";
import { registerRateLimit } from "./middleware/rate-limit.js";
import incidentsRoutes from "./routes/incidents.js";
import modelsRoutes from "./routes/models.js";
import searchRoutes from "./routes/search.js";
import taxonomyRoutes from "./routes/taxonomy.js";
import authRoutes from "./routes/auth.js";

const PORT = parseInt(process.env.PORT ?? "3100", 10);
const HOST = process.env.HOST ?? "0.0.0.0";
const JWT_SECRET = process.env.JWT_SECRET;
const REDIS_URL = process.env.REDIS_URL ?? "redis://localhost:6379";

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET environment variable is required");
}

const fastify = Fastify({
  logger: {
    level: process.env.LOG_LEVEL ?? (process.env.NODE_ENV === "production" ? "info" : "debug"),
    transport:
      process.env.NODE_ENV !== "production"
        ? { target: "pino-pretty", options: { colorize: true, translateTime: "HH:MM:ss" } }
        : undefined,
  },
  trustProxy: true, // for correct IP behind nginx/load-balancer
});

// ── Redis ─────────────────────────────────────────────────────────────────────

const redis = new Redis(REDIS_URL, {
  maxRetriesPerRequest: 3,
  enableReadyCheck: true,
  lazyConnect: true,
});

redis.on("error", (err) => {
  fastify.log.error(err, "Redis connection error");
});

// ── Core plugins ──────────────────────────────────────────────────────────────

await fastify.register(helmet, {
  contentSecurityPolicy: false, // API only — no HTML served
  crossOriginResourcePolicy: { policy: "cross-origin" },
});

await fastify.register(cors, {
  origin: process.env.CORS_ORIGIN?.split(",") ?? true,
  methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
});

await fastify.register(jwt, {
  secret: JWT_SECRET,
  sign: {
    expiresIn: "7d",
    algorithm: "HS256",
  },
});

// Connect Redis then register rate limiting
await redis.connect();
await registerRateLimit(fastify, redis);

// ── Health check ──────────────────────────────────────────────────────────────

fastify.get("/health", async (_request, reply) => {
  let dbOk = false;
  let redisOk = false;

  try {
    await db.execute(sql`SELECT 1`);
    dbOk = true;
  } catch {}

  try {
    await redis.ping();
    redisOk = true;
  } catch {}

  const status = dbOk && redisOk ? "ok" : "degraded";

  return reply
    .code(status === "ok" ? 200 : 503)
    .send({
      status,
      timestamp: new Date().toISOString(),
      version: process.env.npm_package_version ?? "0.1.0",
      checks: {
        database: dbOk ? "ok" : "error",
        redis: redisOk ? "ok" : "error",
      },
    });
});

// ── API Routes ────────────────────────────────────────────────────────────────

await fastify.register(incidentsRoutes);
await fastify.register(modelsRoutes);
await fastify.register(searchRoutes);
await fastify.register(taxonomyRoutes);
await fastify.register(authRoutes);

// ── 404 handler ───────────────────────────────────────────────────────────────

fastify.setNotFoundHandler((_request, reply) => {
  reply.code(404).send({ error: "Route not found" });
});

// ── Error handler ─────────────────────────────────────────────────────────────

fastify.setErrorHandler((error, _request, reply) => {
  fastify.log.error(error);

  if (error.validation) {
    return reply.code(400).send({
      error: "Validation error",
      message: error.message,
      details: error.validation,
    });
  }

  const statusCode = error.statusCode ?? 500;
  return reply.code(statusCode).send({
    error: statusCode >= 500 ? "Internal server error" : error.message,
    ...(process.env.NODE_ENV !== "production" && statusCode >= 500
      ? { stack: error.stack }
      : {}),
  });
});

// ── Start ─────────────────────────────────────────────────────────────────────

const start = async () => {
  try {
    await fastify.listen({ port: PORT, host: HOST });
    fastify.log.info(`MIR API server listening on ${HOST}:${PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

// Graceful shutdown
const shutdown = async (signal: string) => {
  fastify.log.info(`Received ${signal}, shutting down gracefully...`);
  await fastify.close();
  await redis.quit();
  process.exit(0);
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

start();
