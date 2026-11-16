"use server";

import {
  apiFetch,
  type APIKeyResponse,
  type APIKeyCreateRequest,
} from "@/lib/api/client";

/**
 * Fetches all API keys for the authenticated user.
 */
export async function listApiKeysAction(): Promise<APIKeyResponse[]> {
  return apiFetch<APIKeyResponse[]>("/api/v1/api-keys/", {
    method: "GET",
  });
}

/**
 * Generates a new API key for the authenticated user.
 * The returned object contains `raw_key` which is only provided once at creation time.
 */
export async function createApiKeyAction(
  request: APIKeyCreateRequest,
): Promise<APIKeyResponse> {
  const trimmedName = request.name?.trim();
  if (!trimmedName) {
    throw new Error("Key name is required.");
  }

  return apiFetch<APIKeyResponse>("/api/v1/api-keys/", {
    method: "POST",
    body: JSON.stringify({ name: trimmedName }),
  });
}

/**
 * Revokes and deletes an API key.
 */
export async function revokeApiKeyAction(keyId: string): Promise<void> {
  if (!keyId) {
    throw new Error("Key ID is required.");
  }

  await apiFetch<void>(`/api/v1/api-keys/${keyId}`, {
    method: "DELETE",
  });
}
