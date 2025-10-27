import { fetch, type RequestInit } from "undici";
import type { Incident, Model, ApiResponse, PaginationMeta } from "@mir/shared";
import type { IncidentSubmission } from "@mir/shared";
import { readConfig } from "../config/index.js";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SearchParams {
  q?: string;
  model_id?: string;
  severity?: number;
  category?: string;
  since?: string;
  limit?: number;
  cursor?: string;
  sort?: string;
}

export interface SearchResult {
  incidents: Incident[];
  pagination: PaginationMeta;
}

export interface TaxonomyCategory {
  slug: string;
  label: string;
  description: string;
}

export interface ApiClientError extends Error {
  status: number;
  code: string;
  requestId: string;
}

// ─── Retry Config ─────────────────────────────────────────────────────────────

const MAX_RETRIES = 3;
const BASE_DELAY_MS = 500;
const TIMEOUT_MS = 30_000;

// ─── Client ───────────────────────────────────────────────────────────────────

export class MirApiClient {
  private baseUrl: string;
  private apiKey: string | null;

  constructor(baseUrl?: string, apiKey?: string | null) {
    const config = readConfig();
    this.baseUrl = baseUrl ?? config.api_url;
    this.apiKey = apiKey !== undefined ? apiKey : config.api_key;
  }

  // ─── Core Request ──────────────────────────────────────────────────────────

  private async request<T>(
    method: string,
    path: string,
    body?: unknown,
    attempt = 1
  ): Promise<T> {
    const url = `${this.baseUrl.replace(/\/$/, "")}${path}`;
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      "User-Agent": `@mir/cli/0.1.0 Node/${process.version}`,
    };

    if (this.apiKey) {
      headers["Authorization"] = `Bearer ${this.apiKey}`;
    }

    const init: RequestInit = {
      method,
      headers,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    };

    if (body !== undefined) {
      init.body = JSON.stringify(body);
    }

    let response: Awaited<ReturnType<typeof fetch>>;
    try {
      response = await fetch(url, init);
    } catch (err) {
      if (attempt < MAX_RETRIES) {
        const delay = BASE_DELAY_MS * Math.pow(2, attempt - 1);
        await sleep(delay);
        return this.request<T>(method, path, body, attempt + 1);
      }
      throw networkError(err);
    }

    const text = await response.text();

    if (!response.ok) {
      // Parse API error envelope if possible
      let code = `HTTP_${response.status}`;
      let message = `Request failed: ${response.status} ${response.statusText}`;
      let requestId = "unknown";

      try {
        const errorBody = JSON.parse(text) as {
          error?: { code?: string; message?: string; request_id?: string };
        };
        code = errorBody.error?.code ?? code;
        message = errorBody.error?.message ?? message;
        requestId = errorBody.error?.request_id ?? requestId;
      } catch {
        // Response was not JSON
      }

      // Retry on 429 or 5xx
      const isRetryable =
        response.status === 429 || (response.status >= 500 && response.status < 600);
      if (isRetryable && attempt < MAX_RETRIES) {
        const retryAfter = response.headers.get("Retry-After");
        const delay = retryAfter
          ? parseInt(retryAfter, 10) * 1000
          : BASE_DELAY_MS * Math.pow(2, attempt - 1);
        await sleep(delay);
        return this.request<T>(method, path, body, attempt + 1);
      }

      const err = new Error(message) as ApiClientError;
      err.status = response.status;
      err.code = code;
      err.requestId = requestId;
      throw err;
    }

    return JSON.parse(text) as T;
  }

  // ─── Public Methods ────────────────────────────────────────────────────────

  async submitIncident(data: IncidentSubmission): Promise<Incident> {
    const result = await this.request<ApiResponse<Incident>>(
      "POST",
      "/v1/incidents",
      data
    );
    return result.data;
  }

  async searchIncidents(params: SearchParams): Promise<SearchResult> {
    const qs = buildQueryString(params as unknown as Record<string, unknown>);
    const result = await this.request<ApiResponse<Incident[]>>(
      "GET",
      `/v1/incidents${qs ? `?${qs}` : ""}`
    );
    return {
      incidents: result.data,
      pagination: result.meta.pagination ?? {
        cursor: null,
        has_more: false,
        count: result.data.length,
      },
    };
  }

  async getIncident(mirId: string): Promise<Incident> {
    const result = await this.request<ApiResponse<Incident>>(
      "GET",
      `/v1/incidents/${encodeURIComponent(mirId)}`
    );
    return result.data;
  }

  async getModels(): Promise<Model[]> {
    const result = await this.request<ApiResponse<Model[]>>("GET", "/v1/models");
    return result.data;
  }

  async getTaxonomy(): Promise<TaxonomyCategory[]> {
    const result = await this.request<ApiResponse<TaxonomyCategory[]>>(
      "GET",
      "/v1/taxonomy"
    );
    return result.data;
  }

  async healthCheck(): Promise<boolean> {
    try {
      await this.request<{ status: string }>("GET", "/health");
      return true;
    } catch {
      return false;
    }
  }

  async getAuthStatus(): Promise<{ authenticated: boolean; user_id?: string; scopes?: string[] }> {
    try {
      const result = await this.request<{
        data: { authenticated: boolean; user_id?: string; scopes?: string[] };
      }>("GET", "/v1/auth/me");
      return result.data;
    } catch {
      return { authenticated: false };
    }
  }
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function networkError(err: unknown): Error {
  const message =
    err instanceof Error ? err.message : "Network error: unknown failure";
  return new Error(`Network error: ${message}`);
}

function buildQueryString(params: Record<string, unknown>): string {
  const parts: string[] = [];
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
  }
  return parts.join("&");
}

// ─── Default Export ───────────────────────────────────────────────────────────

export function createClient(): MirApiClient {
  return new MirApiClient();
}
