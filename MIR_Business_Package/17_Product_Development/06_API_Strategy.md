# MIR | Model Incident Registry
## API Strategy

**Document Type:** API Design and Strategy
**Version:** 1.0
**Last Updated:** 2026-03-14
**Owner:** Engineering

---

## Table of Contents

1. [Design Philosophy](#design-philosophy)
2. [Versioning](#versioning)
3. [Authentication](#authentication)
4. [Rate Limiting](#rate-limiting)
5. [Public Endpoints](#public-endpoints)
6. [Authenticated Endpoints](#authenticated-endpoints)
7. [Enterprise Endpoints](#enterprise-endpoints)
8. [SDK Strategy](#sdk-strategy)
9. [OpenAPI Spec Workflow](#openapi-spec-workflow)
10. [Webhook Design](#webhook-design)

---

## Design Philosophy

REST. Not GraphQL. That's the first decision and it's worth explaining why.

MIR's data model is well-defined and stable. Incidents have a fixed schema. Models have known fields. Health scores are point-in-time values. GraphQL pays off when clients need to query a complex, interconnected data graph where different clients want very different shapes of data. That's not us, at least not in year one. Our query patterns are predictable: list incidents with filters, get a specific incident, get a model's health score. REST handles all of this cleanly.

GraphQL also adds operational overhead (persisted queries, query depth limiting, resolver instrumentation) that isn't justified at our scale yet. We'll revisit this if the data model becomes complex enough to warrant it. For now, REST wins on simplicity.

**Response format:**

We take inspiration from JSON:API without fully adopting the spec. JSON:API's opinionated structure (especially its relationship linking conventions) adds friction for simple clients. We adopt its best ideas: consistent envelope structure, predictable error format, and separation of data from metadata.

Every response looks like this:

```json
{
  "data": { ... },
  "meta": {
    "request_id": "req_01jq...",
    "timestamp": "2026-03-14T10:00:00Z"
  }
}
```

List responses add pagination metadata:

```json
{
  "data": [ ... ],
  "meta": {
    "request_id": "req_01jq...",
    "timestamp": "2026-03-14T10:00:00Z",
    "pagination": {
      "cursor": "eyJpZCI6MTIzfQ==",
      "has_more": true,
      "count": 25
    }
  }
}
```

**Error format:**

Every error response uses the same structure, regardless of status code:

```json
{
  "error": {
    "code": "INCIDENT_NOT_FOUND",
    "message": "No incident found with id inc_01jq...",
    "status": 404,
    "request_id": "req_01jq..."
  }
}
```

`code` is a machine-readable string for programmatic handling. `message` is a human-readable explanation. Clients should handle errors by `code`, not by parsing `message` text. We'll add new codes, but we won't change the meaning of existing ones without a major version bump.

**Pagination:**

Cursor-based, not offset-based. This is a deliberate choice for a registry that's append-heavy. Offset pagination breaks when new records are inserted mid-query: you miss records or see duplicates if rows shift between page requests. Cursor pagination gives stable, consistent results regardless of concurrent writes.

Cursors are opaque base64-encoded strings. Clients should not parse or construct cursors. They're not stable across API version changes.

Default page size is 25. Maximum is 100. Clients specify `?limit=N&cursor=<cursor>` to paginate. If `has_more` is false, there are no more results.

**Idempotency:**

Mutating endpoints (POST, PATCH) accept an `Idempotency-Key` header. If you send the same key twice, the second request returns the same result as the first without creating a duplicate resource. Keys must be unique per operation (UUID v4 recommended). We store idempotency keys for 24 hours.

This is especially important for the CLI's submission retry queue. If a submission fails mid-flight, the CLI can retry with the same idempotency key and get the original incident ID back rather than creating a duplicate.

---

## Versioning

URL-based versioning. The version is part of the path: `/v1/incidents`, `/v2/incidents`. Not in headers, not in query params. URL versioning is explicit and cacheable. It's also easier to reason about in logs and reverse proxies.

We don't use header-based versioning (`Accept: application/vnd.mir.v2+json`). Header versioning is hard to debug, hard to test in a browser, and hard to document. URL versioning is boring and obvious. That's the point.

**Version lifecycle:**

A new major version ships when there are breaking changes. We define "breaking" as:
- Removing a field from a response that was previously guaranteed to be present
- Changing the type of an existing field
- Removing an endpoint
- Changing the behavior of an endpoint in a way that breaks existing clients
- Changing authentication requirements for an endpoint

Adding new fields to responses is not breaking. Adding new optional query parameters is not breaking. Adding new endpoints is not breaking.

**Deprecation policy:**

When a new major version ships, the previous version enters a deprecation period of 6 months. During deprecation:
- The old version continues to work with no functional changes
- Responses include a `Deprecation` header with the sunset date
- Responses include a `Sunset` header with the date the version will stop responding
- Migration guide is published and linked in the deprecation headers

After the 6-month deprecation period, the old version returns `410 Gone` for all requests. We never silently redirect old versions to new versions. That breaks clients in unpredictable ways.

We don't maintain more than two active major versions at once. When `v3` ships, `v1` goes to sunset if it hasn't already.

---

## Authentication

Three authentication mechanisms, each for a different use case.

### API Keys

API keys are the primary mechanism for programmatic access: the CLI, CI pipelines, third-party integrations. Keys are prefixed with `mir_` for easy identification in logs and secret scanners (`mir_live_...` for production, `mir_test_...` for test mode).

Keys are generated with CSPRNG, stored as bcrypt hashes in PostgreSQL. The plaintext key is shown once at creation and never again. If you lose it, revoke and regenerate.

**Key scopes:**

- `read` - GET endpoints on public resources. Default scope for new keys.
- `submit` - POST to incident submission endpoint. Requires explicit grant.
- `admin` - Full access including PATCH and DELETE on own resources, analytics endpoints.

Scopes are additive. A `submit` key can also read. An `admin` key can do everything. You can't grant a key more permissions than your account has.

Keys are passed in the `Authorization` header:

```
Authorization: Bearer mir_live_abc123...
```

### OAuth 2.0 + PKCE

Used for dashboard login and for CLI authentication when a user wants to link their CLI to their MIR account (as opposed to generating a standalone API key).

We implement the Authorization Code flow with PKCE (Proof Key for Code Exchange). No client secrets stored on end-user devices. The CLI initiates the OAuth flow by opening a browser, completing the authorization, and receiving the auth code via a localhost redirect.

We don't build our own OAuth server. We use an existing library (`oslo` or similar) and integrate with external identity providers:
- GitHub OAuth (primary, since our audience is developers)
- Google OAuth
- SAML/OIDC for enterprise SSO (added in M11)

OAuth scopes map to API key scopes. A user who authenticates via OAuth gets a session with the scopes they granted during authorization.

### JWT Tokens

After authentication (either API key verification or OAuth), we issue short-lived JWT access tokens for session continuity. JWTs are signed with RS256 (asymmetric, so the public key can be shared for verification).

- Access token expiry: 1 hour
- Refresh token expiry: 30 days
- Refresh token rotation: every refresh issues a new refresh token and invalidates the old one
- Refresh tokens are stored in an httpOnly, Secure, SameSite=Strict cookie for dashboard sessions. They're not returned in the response body for API clients (API clients use long-lived API keys instead, not refresh tokens).

Token revocation: we maintain a revocation list in Redis for tokens that need to be invalidated before expiry (logout, account suspension, detected compromise). Redis lookup adds <5ms to token validation.

The JWT payload contains: `sub` (user ID), `scope` (array of granted scopes), `iat`, `exp`, `jti` (unique token ID for revocation). No PII in the payload. The JWT is not encrypted, just signed.

---

## Rate Limiting

Rate limits are enforced at the API gateway layer, before requests hit application code. Limits are applied per API key or per IP for unauthenticated requests.

| Client Type | Limit | Window |
|------------|-------|--------|
| Unauthenticated (IP-based) | 60 requests | 1 hour |
| API key, free tier | 1,000 requests | 1 hour |
| API key, enterprise | 10,000 requests | 1 hour |
| Dashboard (session-based) | 5,000 requests | 1 hour |

Every response includes rate limit headers:

```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 843
X-RateLimit-Reset: 1741954800
X-RateLimit-Policy: 1000;w=3600
```

`X-RateLimit-Reset` is a Unix timestamp indicating when the current window resets. `X-RateLimit-Policy` follows the IETF draft standard for rate limit headers.

When the limit is exceeded, the response is `429 Too Many Requests` with a `Retry-After` header indicating the number of seconds until the client can retry.

Certain endpoints have independent rate limits in addition to the global rate limit:

- `POST /v1/incidents` (submission): 100 per hour per key, regardless of tier. This prevents bulk spam submissions even from paid accounts.
- `GET /v1/models/:id/health` with badge format: 10,000 per hour per badge URL. Badges get their own bucket because they're embedded in public pages and can receive high traffic from crawlers.

Rate limit state is stored in Redis. Window is sliding, not fixed. A fixed window rate limiter is gameable: if the limit is 60/hour and the window resets at :00, a client can make 120 requests in 2 minutes (60 just before :00 and 60 just after). Sliding windows prevent this.

---

## Public Endpoints

These endpoints require no authentication. They serve public data from the registry.

### `GET /v1/incidents`

List incidents from the public registry. Supports filtering and sorting.

**Query parameters:**
- `model_id` - Filter by model identifier (e.g., `claude-sonnet-4-6`)
- `severity` - Filter by severity: `critical`, `high`, `medium`, `low`
- `incident_type` - Filter by taxonomy code (e.g., `hallucination.factual`, `tool_call.failure`)
- `agent_platform` - Filter by agent platform: `claude-code`, `cursor`, `aider`, `copilot`
- `confirmed` - `true` returns only community-confirmed incidents
- `after` - ISO 8601 timestamp, returns incidents created after this date
- `before` - ISO 8601 timestamp
- `q` - Full-text search over incident descriptions
- `limit` - Page size, 1-100, default 25
- `cursor` - Pagination cursor from previous response
- `sort` - `created_at` (default, descending), `severity`, `confirmations`

**Response:** Paginated list of incident summaries. Full incident detail requires `GET /v1/incidents/:id`.

### `GET /v1/incidents/:id`

Retrieve a single incident by ID. Returns the full incident record including all fields, confirmation metadata, and related incident links (duplicate clusters).

### `GET /v1/models`

List all models tracked by MIR. Each entry includes the model identifier, provider, first incident date, and current health score.

**Query parameters:**
- `provider` - Filter by provider: `anthropic`, `openai`, `google`, `mistral`, etc.
- `active` - `true` returns only models with incidents in the past 90 days
- `limit`, `cursor` - Pagination

### `GET /v1/models/:id/health`

Current health score for a specific model.

**Response:**
```json
{
  "data": {
    "model_id": "claude-sonnet-4-6",
    "score": 87,
    "score_updated_at": "2026-03-14T06:00:00Z",
    "incident_count_30d": 12,
    "severity_distribution": {
      "critical": 0,
      "high": 2,
      "medium": 7,
      "low": 3
    },
    "trend": "stable",
    "trend_30d_delta": 2
  }
}
```

Accepts `?format=badge` to return an SVG badge instead of JSON. Badge responses are cached aggressively (5-minute CDN TTL, 1-minute browser TTL) since they're embedded in public pages.

### `GET /v1/taxonomy`

The complete incident classification taxonomy used by MIR. Returns a tree structure of all valid incident types with descriptions and examples. Useful for CLI tooling that needs to present valid options to users.

---

## Authenticated Endpoints

These require a valid API key or session token. Scope requirements are noted per endpoint.

### `POST /v1/incidents` (requires `submit` scope)

Submit a new incident to the registry.

**Request body:**
```json
{
  "model_id": "claude-sonnet-4-6",
  "agent_platform": "claude-code",
  "incident_type": "hallucination.factual",
  "description": "Model confidently cited a paper that does not exist.",
  "severity": "high",
  "tool_calls": [...],
  "reproduction_steps": "...",
  "session_hash": "sha256:...",
  "schema_version": "1"
}
```

`description` is required. Everything else has defaults or is optional.

On submission, the API:
1. Validates the schema
2. Checks for duplicates via embedding similarity (if deduplication is active)
3. Assigns an incident ID
4. Returns the created incident record, including any duplicate candidates flagged

If a duplicate is detected, the response includes a `duplicates` field:
```json
{
  "data": { ... created incident ... },
  "meta": {
    "duplicates": [
      { "id": "inc_01jq...", "similarity": 0.94 }
    ]
  }
}
```

The submission is still created. The reporter can decide whether to merge or keep it separate.

Accepts `Idempotency-Key` header.

### `PATCH /v1/incidents/:id` (requires `submit` scope, own incidents only)

Update your own incident. Allowed fields: `description`, `reproduction_steps`, `severity`. You can't change `model_id`, `incident_type`, or `agent_platform` after submission. If you got those wrong, file a new incident.

Edits are tracked. The incident record shows an edit history visible to all users.

### `POST /v1/incidents/:id/confirm` (requires `submit` scope)

Confirm that you've reproduced an incident independently.

**Request body:**
```json
{
  "session_hash": "sha256:...",
  "model_version_note": "Reproduced on 2026-03-14 using CLI 1.2.0",
  "severity_vote": "high"
}
```

Confirmations are public. The incident's `confirmation_count` increments. The consensus severity is recalculated from all severity votes. Confirmations cannot be deleted, only retracted (which marks them as retracted but keeps the record).

---

## Enterprise Endpoints

Require an API key with `admin` scope on an enterprise account, or a valid enterprise session.

### `POST /v1/private-registries`

Create a private incident registry for your organization. The registry is an isolated namespace. Incidents submitted to a private registry don't appear in public feeds or affect public health scores.

```json
{
  "name": "Acme Corp Internal Registry",
  "slug": "acme-corp",
  "settings": {
    "require_auth_to_view": true,
    "allow_public_submissions": false
  }
}
```

### `GET /v1/analytics`

Usage analytics for your account or private registry. Incident submission volume over time, active contributors, top incident types, model usage distribution.

Supports `?registry=<slug>` to scope to a private registry. Without this parameter, returns analytics for your account's public submissions.

Response is pre-aggregated data, not raw event streams. Raw event export is available as a scheduled export (CSV/JSON) for enterprise customers.

### Webhook Management

- `GET /v1/webhooks` - List configured webhooks
- `POST /v1/webhooks` - Register a new webhook
- `PATCH /v1/webhooks/:id` - Update a webhook
- `DELETE /v1/webhooks/:id` - Remove a webhook
- `POST /v1/webhooks/:id/test` - Send a test payload to a webhook URL

---

## SDK Strategy

We ship official SDKs for Python and TypeScript first. These two languages cover the overwhelming majority of our expected audience: data scientists, ML engineers, and web developers. We don't build SDKs we can't maintain properly.

**Why not Go or Rust first?** We'll support them eventually. Community SDKs for Go and Rust are explicitly welcome and will be linked from our documentation. But official SDKs require first-class maintenance: keeping up with API changes, writing docs, responding to issues. Two languages we can do well. Four would mean four mediocre SDKs.

**SDK generation:**

Both SDKs are auto-generated from the OpenAPI spec using `openapi-generator` with a custom template. Auto-generation ensures the SDK stays in sync with the API without manual tracking. We maintain the custom templates (they're much better than the defaults) and run generation as part of the API release process.

Auto-generation handles the boring parts: model classes, request serialization, response deserialization, error handling. We add hand-written convenience layers on top:
- Async iterators for paginated endpoints (so callers don't have to manage cursors)
- Typed error classes for each error code
- Retry logic with exponential backoff (for transient errors)
- Connection pooling

**TypeScript SDK:**

```typescript
import { MIRClient } from '@mir-registry/sdk';

const client = new MIRClient({ apiKey: 'mir_live_...' });

// Submit an incident
const incident = await client.incidents.submit({
  modelId: 'claude-sonnet-4-6',
  agentPlatform: 'claude-code',
  incidentType: 'hallucination.factual',
  description: 'Model cited a nonexistent paper.',
  severity: 'high',
});

// Paginate incidents with an async iterator
for await (const incident of client.incidents.list({ modelId: 'claude-sonnet-4-6' })) {
  console.log(incident.id, incident.severity);
}
```

**Python SDK:**

```python
from mir_registry import MIRClient

client = MIRClient(api_key="mir_live_...")

# Submit an incident
incident = client.incidents.submit(
    model_id="claude-sonnet-4-6",
    agent_platform="claude-code",
    incident_type="hallucination.factual",
    description="Model cited a nonexistent paper.",
    severity="high",
)

# Paginate with automatic cursor handling
for incident in client.incidents.list(model_id="claude-sonnet-4-6"):
    print(incident.id, incident.severity)
```

Both SDKs are published to their respective package registries (`npm` and `PyPI`) under the `mir-registry` namespace. They follow the same semver policy as the CLI: patches weekly, minor monthly, major quarterly.

**Community SDKs:**

We maintain a `community-sdks` section in the documentation. Any SDK that meets our quality bar (typed, tested, documented, and actively maintained) gets listed. We don't vet the code of community SDKs, but we reserve the right to remove listings for unmaintained or insecure SDKs.

---

## OpenAPI Spec Workflow

The OpenAPI spec (`openapi.yaml`) is the single source of truth for the API. It lives in the root of the repo.

**Spec-first development:**

API changes start with a spec update, not a code change. Before writing implementation code, the engineer updates `openapi.yaml` to describe the new or changed endpoint. The PR with the spec change goes through review. Only after the spec is approved does implementation begin.

This catches design issues before they're baked into code. It's much easier to rename a field in a YAML file than in a shipped API.

**Validation:**

Every PR that touches `openapi.yaml` runs `redocly lint openapi.yaml` in CI. This validates:
- YAML is syntactically valid
- All referenced schemas are defined
- All response codes have defined schemas
- Path parameters are defined in the path spec
- Examples are valid against their schemas

A PR with an invalid spec cannot merge. The CI check is required.

**SDK regeneration:**

When the spec changes, the SDK generation pipeline runs automatically. The pipeline:
1. Detects which SDKs need updates based on the spec diff
2. Runs `openapi-generator generate` with the MIR custom template
3. Runs the SDK test suites against the updated code
4. Opens a PR with the generated changes

The generated PR requires human review. Auto-generation can introduce subtle bugs, especially in edge cases of the custom template. We don't auto-merge SDK changes.

**Hosted documentation:**

We host interactive API documentation using Scalar (`scalar.com`). The docs are generated from `openapi.yaml` and deployed alongside the main docs site. Scalar gives users a clean interface to read the spec and try API calls from the browser.

The interactive docs are hosted at `docs.mir-registry.org/api`. They're rebuilt on every merge to `main`.

---

## Webhook Design

Webhooks are the primary mechanism for real-time integration. Instead of polling the API for new incidents or health score changes, external systems register webhooks and receive event payloads as things happen.

**Event types:**

- `incident.created` - A new incident was submitted to the public registry
- `incident.confirmed` - An existing incident received a confirmation
- `incident.updated` - An incident was edited
- `incident.merged` - Two incidents were merged into one (duplicate resolution)
- `model.health_changed` - A model's health score changed by more than 5 points
- `model.regression_detected` - Anomaly detection fired for a model

Enterprise accounts also receive:
- `private_incident.created` - Incident submitted to their private registry
- `private_incident.confirmed`

**Webhook registration:**

```json
POST /v1/webhooks
{
  "url": "https://example.com/webhooks/mir",
  "events": ["incident.created", "model.regression_detected"],
  "secret": "your-signing-secret",
  "filters": {
    "model_ids": ["claude-sonnet-4-6", "gpt-4o"],
    "severity": ["critical", "high"]
  }
}
```

The `filters` field lets subscribers narrow events to the models and severities they care about. A CI system that only wants to know about critical incidents on models it uses doesn't need to receive every incident submission.

**Payload format:**

```json
{
  "event": "incident.created",
  "event_id": "evt_01jq...",
  "timestamp": "2026-03-14T10:00:00Z",
  "data": {
    ... full incident object ...
  }
}
```

`event_id` is unique per event. If we deliver the same event twice (due to retry logic), the `event_id` is the same. Receivers should deduplicate on `event_id`.

**Delivery and retries:**

Webhooks are delivered over HTTPS. We do not support plain HTTP endpoints in production.

On delivery failure (any non-2xx response, or a connection timeout after 30 seconds), we retry with exponential backoff:

| Attempt | Delay |
|---------|-------|
| 1 | Immediate |
| 2 | 1 minute |
| 3 | 5 minutes |
| 4 | 30 minutes |
| 5 | 2 hours |
| 6 | 8 hours |

After 6 failed attempts (spanning roughly 10 hours), the event goes to a dead-letter queue and delivery stops. The webhook is automatically disabled after 3 consecutive dead-letter events. We send an email to the account owner before disabling.

Webhook delivery status is queryable: `GET /v1/webhooks/:id/deliveries` returns the last 100 delivery attempts with status codes, response times, and retry history.

**Signature verification:**

Every webhook request includes an `X-MIR-Signature-256` header. The value is `sha256=<hmac>` where the HMAC is computed as:

```
HMAC-SHA256(secret, timestamp + "." + raw_request_body)
```

`timestamp` comes from the `X-MIR-Timestamp` header (Unix timestamp as a string). Receivers must verify the signature before processing the payload. They should also check that the timestamp is within 5 minutes of the current time to prevent replay attacks.

Example verification in TypeScript:

```typescript
import { createHmac, timingSafeEqual } from 'crypto';

function verifyWebhookSignature(
  payload: string,
  timestamp: string,
  signature: string,
  secret: string
): boolean {
  const signedPayload = `${timestamp}.${payload}`;
  const expected = createHmac('sha256', secret)
    .update(signedPayload)
    .digest('hex');
  const expectedBuffer = Buffer.from(`sha256=${expected}`);
  const signatureBuffer = Buffer.from(signature);
  if (expectedBuffer.length !== signatureBuffer.length) return false;
  return timingSafeEqual(expectedBuffer, signatureBuffer);
}
```

We use `timingSafeEqual` to prevent timing attacks. Receivers should do the same.

**Testing webhooks:**

`POST /v1/webhooks/:id/test` sends a synthetic `ping` event to the configured URL. The request is signed with the webhook's secret. This lets you verify your endpoint is reachable and your signature verification is working before you wait for real events.

The test payload:
```json
{
  "event": "ping",
  "event_id": "evt_test_...",
  "timestamp": "...",
  "data": {
    "webhook_id": "wh_01jq...",
    "message": "Webhook test from MIR. If you receive this, delivery is working."
  }
}
```

---

*Cross-references: `02_Technical_Architecture_Overview.md`, `04_Product_Roadmap_12_Month.md`, `05_Sprint_and_Release_Planning.md`*
