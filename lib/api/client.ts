import type { components, operations } from "@/lib/api-types";
import { getTokenCookie } from "@/lib/auth/cookies";

export type UserResponse = components["schemas"]["UserResponse"];
export type UserCreate = components["schemas"]["UserCreate"];
export type UserLogin = components["schemas"]["UserLogin"];
export type UserProfileUpdate = components["schemas"]["UserProfileUpdate"];
export type TokenResponse = components["schemas"]["TokenResponse"];
export type StatusMessageResponse =
  components["schemas"]["StatusMessageResponse"];
export type ChangePasswordRequest =
  components["schemas"]["ChangePasswordRequest"];
export type ChangePasswordResponse =
  components["schemas"]["ChangePasswordResponse"];
export type VerifyEmailRequest = components["schemas"]["VerifyEmailRequest"];
export type VerifyEmailResponse = components["schemas"]["VerifyEmailResponse"];
export type ResendVerificationRequest =
  components["schemas"]["ResendVerificationRequest"];
export type ForgotPasswordRequest =
  components["schemas"]["ForgotPasswordRequest"];
export type ResetPasswordRequest =
  components["schemas"]["ResetPasswordRequest"];
export type OAuthExchangeRequest =
  components["schemas"]["OAuthExchangeRequest"];
export type WorkspaceSettingsResponse =
  components["schemas"]["WorkspaceSettingsResponse"];
export type WorkspaceSettingsUpdate =
  components["schemas"]["WorkspaceSettingsUpdate"];
export type WorkspaceInviteRequest =
  components["schemas"]["WorkspaceInviteRequest"];
export type WorkspaceInviteResponse =
  components["schemas"]["WorkspaceInviteResponse"];
export type PurgeVectorsResponse =
  components["schemas"]["PurgeVectorsResponse"];
export type DocumentResponse = components["schemas"]["DocumentResponse"];
export type DocumentListResponse =
  components["schemas"]["DocumentListResponse"];
export type DocumentStatus = components["schemas"]["DocumentStatus"];
export type ChatRequest = components["schemas"]["ChatRequest"];
export type ChatEndpointResponse =
  components["schemas"]["ChatEndpointResponse"];
export type APIKeyCreateRequest = components["schemas"]["APIKeyCreateRequest"];
export type APIKeyResponse = components["schemas"]["APIKeyResponse"];
export type ConversationListResponse =
  operations["list_conversations_api_v1_conversations__get"]["responses"][200]["content"]["application/json"];
export type ConversationDetailResponse =
  operations["get_conversation_api_v1_conversations__conversation_id__get"]["responses"][200]["content"]["application/json"];
export type ConversationRenameRequest =
  components["schemas"]["ConversationRenameRequest"];
export type ConversationSummaryResponse =
  components["schemas"]["ConversationSummaryResponse"];
export type GlobalSearchResponse =
  components["schemas"]["GlobalSearchResponse"];
export type MetricsSummaryResponse =
  components["schemas"]["MetricsSummaryResponse"];
export type NewsletterSubscribeRequest =
  components["schemas"]["NewsletterSubscribeRequest"];
export type NewsletterSubscribeResponse =
  components["schemas"]["NewsletterSubscribeResponse"];
export type ValidationError = components["schemas"]["ValidationError"];
export type HTTPValidationError = components["schemas"]["HTTPValidationError"];

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export class ApiError extends Error {
  status: number;
  detail: string | ValidationError[];

  constructor(status: number, detail: string | ValidationError[]) {
    const message = typeof detail === "string" ? detail : "Validation error";
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.detail = detail;
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = await getTokenCookie();
  const isFormData =
    typeof FormData !== "undefined" && options.body instanceof FormData;

  const headers: Record<string, string> = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...((options.headers as Record<string, string>) ?? {}),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let detail: string | ValidationError[] = "An error occurred";
    try {
      const errorData = await response.json();
      detail = errorData.detail ?? errorData.message ?? JSON.stringify(errorData);
    } catch {
      detail = response.statusText;
    }
    throw new ApiError(response.status, detail);
  }

  if (response.status === 204) {
    return undefined as unknown as T;
  }

  return response.json();
}
