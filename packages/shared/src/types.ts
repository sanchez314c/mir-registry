import { z } from "zod";
import type { AgentPlatform, BehaviorCategorySlug, IncidentStatus, ProviderSlug } from "./constants.js";
import {
  apiKeyCreateSchema,
  confirmationSchema,
  incidentQuerySchema,
  incidentSubmissionSchema,
  incidentUpdateSchema,
  searchQuerySchema,
} from "./schemas.js";

// ─── Inferred Schema Types ────────────────────────────────────────────────────

export type IncidentSubmission = z.infer<typeof incidentSubmissionSchema>;
export type IncidentUpdate = z.infer<typeof incidentUpdateSchema>;
export type IncidentQuery = z.infer<typeof incidentQuerySchema>;
export type Confirmation = z.infer<typeof confirmationSchema>;
export type ApiKeyCreate = z.infer<typeof apiKeyCreateSchema>;
export type SearchQuery = z.infer<typeof searchQuerySchema>;

// ─── Full Record Types ────────────────────────────────────────────────────────

export interface Incident {
  id: string;
  mir_id: string;
  title: string;
  description: string | null;
  reproduction_steps: string | null;
  code_context: {
    prompt_snippet: string;
    response_snippet: string;
  } | null;
  model_id: string;
  model_identifier: string;
  provider: ProviderSlug;
  agent: AgentPlatform;
  agent_version: string | null;
  os_platform: string | null;
  category: BehaviorCategorySlug;
  severity: number;
  status: IncidentStatus;
  anonymous: boolean;
  submitter_id: string | null;
  confirmation_count: number;
  dispute_count: number;
  cannot_reproduce_count: number;
  confirmed_severity: number | null;
  created_at: string;
  updated_at: string;
  resolved_at: string | null;
}

export interface Model {
  id: string;
  identifier: string;
  display_name: string;
  provider_id: string;
  provider_slug: ProviderSlug;
  release_date: string | null;
  deprecated_at: string | null;
  context_window: number | null;
  parameter_count: string | null;
  metadata: Record<string, unknown> | null;
  incident_count: number;
  confirmed_incident_count: number;
  health_score: number | null;
  created_at: string;
  updated_at: string;
}

export interface Provider {
  id: string;
  slug: ProviderSlug;
  display_name: string;
  website_url: string | null;
  api_docs_url: string | null;
  model_count: number;
  incident_count: number;
  created_at: string;
  updated_at: string;
}

export interface HealthScore {
  model_id: string;
  model_identifier: string;
  snapshot_date: string;
  total_incidents: number;
  confirmed_incidents: number;
  open_incidents: number;
  severity_distribution: Record<string, number>;
  category_distribution: Record<BehaviorCategorySlug, number>;
  health_score: number;
  trend_7d: number | null;
  trend_30d: number | null;
  computed_at: string;
}

// ─── API Response Envelope ────────────────────────────────────────────────────

export interface PaginationMeta {
  cursor: string | null;
  has_more: boolean;
  count: number;
}

export interface ApiResponse<T> {
  data: T;
  meta: {
    request_id: string;
    timestamp: string;
    pagination?: PaginationMeta;
  };
}

export interface ApiError {
  error: {
    code: string;
    message: string;
    status: number;
    request_id: string;
  };
}

// ─── Re-export constant-derived types for convenience ─────────────────────────

export type { AgentPlatform, BehaviorCategorySlug, IncidentStatus, ProviderSlug };
