# Changelog

All notable changes to MIR Registry.

## [Unreleased] — 2026-03-14

### Added
- **packages/api**: Full Fastify REST API package scaffolded from scratch
  - `package.json` with all prod/dev dependencies (Fastify 4, Drizzle ORM, postgres.js, ioredis, bcrypt, etc.)
  - `tsconfig.json` — ES2022 target, NodeNext modules, strict, path alias for @mir/shared
  - `drizzle.config.ts` — PostgreSQL dialect pointing at src/db/schema.ts
  - `src/db/schema.ts` — Complete Drizzle schema for all 13 tables: providers, models, taxonomyVersions, taxonomyCategories, users, incidents, incidentCodeContext, confirmations, incidentEmbeddings, duplicateCandidates, modelHealthSnapshots, apiKeys, auditEvents. Full indexes including GIN tsvector for full-text search.
  - `src/db/index.ts` — postgres.js client, drizzle instance, re-exports all schema types
  - `src/db/seed.ts` — Seeds 7 providers (Anthropic, OpenAI, Google, Mistral, xAI, Meta, Cohere), 18 key models, and taxonomy v1 with all 15 BEHAVIOR_CATEGORIES
  - `src/lib/mir-id.ts` — MIR-YYYY-NNNNN generator using MAX(sequence) query per calendar year
  - `src/middleware/auth.ts` — Fastify preHandler supporting Bearer API keys (mir_live_* bcrypt lookup), Bearer JWT, and anonymous. Decorates request.auth with userId, accountType, scopes, isAuthenticated
  - `src/middleware/rate-limit.ts` — Redis-backed sliding window via @fastify/rate-limit; tiered limits: anonymous 30/min, community 120/min, verified 600/min, enterprise 3000/min, admin 10K/min
  - `src/routes/incidents.ts` — GET list (cursor pagination, full filter set, full-text search), GET /:id (with joins, code context, confirmation summary), POST (create with MIR ID generation, code context, auto provider resolution), PATCH (owner-only edit of description/steps/severity), POST /:id/confirm (upsert confirmation, recompute counts, auto-promote to confirmed at 3 confirmations)
  - `src/routes/models.ts` — GET list (incident counts subquery, all filters), GET /:id (live stats + health snapshot), GET /:id/incidents
  - `src/routes/search.ts` — GET /v1/search with tsvector plainto_tsquery, ts_rank relevance sorting, same filter set
  - `src/routes/taxonomy.ts` — GET /v1/taxonomy (latest version with hierarchy), GET /v1/taxonomy/versions, GET /v1/taxonomy/versions/:version
  - `src/routes/auth.ts` — POST /v1/auth/api-keys (bcrypt hash, return raw key once), GET list, DELETE /:id revoke
  - `src/server.ts` — Fastify entrypoint: CORS, Helmet, JWT, Redis rate-limit, all route plugins, /health with DB+Redis checks, graceful SIGTERM/SIGINT shutdown
  - `.env.example`
- **docker-compose.yml** (repo root) — PostgreSQL 16 (pgvector/pgvector:pg16 image) + Redis 7-alpine with named volumes, health checks. Optional `api` service under `--profile full`
- **infra/postgres/init.sql** — Enables pgvector, pg_trgm, uuid-ossp extensions on DB init
