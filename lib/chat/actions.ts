"use server";

import {
  apiFetch,
  type ChatRequest,
  type ChatEndpointResponse,
} from "@/lib/api/client";

export async function sendChatMessageAction(
  request: ChatRequest,
): Promise<ChatEndpointResponse> {
  if (!request.query || request.query.trim().length === 0) {
    throw new Error("Query cannot be empty.");
  }

  const payload: ChatRequest = {
    query: request.query.trim(),
    use_rag: request.use_rag ?? true,
    ...(request.conversation_id
      ? { conversation_id: request.conversation_id }
      : {}),
  };

  return apiFetch<ChatEndpointResponse>("/api/v1/chat/", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
