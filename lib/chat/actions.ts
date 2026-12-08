"use server";

import {
  apiFetch,
  type ChatRequest,
  type ChatEndpointResponse,
  type ConversationListResponse,
  type ConversationDetailResponse,
  type ConversationRenameRequest,
  type ConversationSummaryResponse,
} from "@/lib/api/client";

/**
 * Sends a chat query to the backend.
 * If conversation_id is omitted, the server creates a new conversation.
 */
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

/**
 * Fetches all conversations for the user from the backend.
 */
export async function listConversationsAction(): Promise<ConversationListResponse> {
  return apiFetch<ConversationListResponse>("/api/v1/conversations/", {
    method: "GET",
  });
}

/**
 * Fetches a single conversation with its message history from the backend.
 */
export async function getConversationAction(
  conversationId: string,
): Promise<ConversationDetailResponse> {
  return apiFetch<ConversationDetailResponse>(
    `/api/v1/conversations/${conversationId}`,
    {
      method: "GET",
    },
  );
}

/**
 * Deletes a conversation from the backend server.
 */
export async function deleteConversationAction(
  conversationId: string,
): Promise<void> {
  await apiFetch<void>(`/api/v1/conversations/${conversationId}`, {
    method: "DELETE",
  });
}

/**
 * Renames a conversation thread on the backend server.
 */
export async function renameConversationAction(
  conversationId: string,
  title: string,
): Promise<ConversationSummaryResponse> {
  return apiFetch<ConversationSummaryResponse>(
    `/api/v1/conversations/${conversationId}`,
    {
      method: "PATCH",
      body: JSON.stringify({ title } satisfies ConversationRenameRequest),
    },
  );
}
