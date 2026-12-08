"use server";

import { apiFetch, type GlobalSearchResponse } from "@/lib/api/client";

export async function globalSearchAction(
  query: string,
  limit = 6,
): Promise<GlobalSearchResponse> {
  const trimmed = query.trim();
  if (!trimmed) {
    return { query: "", documents: [], conversations: [], api_keys: [] };
  }

  return apiFetch<GlobalSearchResponse>(
    `/api/v1/search?q=${encodeURIComponent(trimmed)}&limit=${limit}`,
    {
      method: "GET",
    },
  );
}
