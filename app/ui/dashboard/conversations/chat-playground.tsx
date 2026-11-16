"use client";

import { useState, useEffect } from "react";
import {
  useConversationsStore,
  type ConversationSession,
  type ChatMessage,
} from "@/lib/stores/conversations";
import { sendChatMessageAction } from "@/lib/chat/actions";
import MessageThread from "@/app/ui/dashboard/conversations/message-thread";
import ChatInputBar from "@/app/ui/dashboard/conversations/chat-input-bar";
import ConversationDetailsModal from "@/app/ui/dashboard/conversations/conversation-details-modal";
import { Info } from "lucide-react";
import { toast } from "sonner";

interface ChatPlaygroundProps {
  initialConversationId?: string;
}

export default function ChatPlayground({
  initialConversationId,
}: ChatPlaygroundProps) {
  const {
    conversations,
    activeConversationId,
    setActiveConversationId,
    createConversationWithServerId,
    fetchServerConversations,
    addMessage,
    isLoadingMessages,
  } = useConversationsStore();

  const [mounted, setMounted] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | undefined>(
    undefined,
  );
  const [pendingDraftQuery, setPendingDraftQuery] = useState<string | null>(
    null,
  );
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (initialConversationId) {
      setActiveConversationId(initialConversationId);
    }
  }, [initialConversationId, setActiveConversationId]);

  // Find active conversation if activeConversationId is set
  const activeConversation: ConversationSession | null =
    mounted && activeConversationId
      ? (conversations.find((c) => c.id === activeConversationId) ?? null)
      : null;

  const handleSendMessage = async (query: string) => {
    if (isGenerating || !query.trim()) return;

    // Case 1: First message in a new chat (no conversation exists yet on server)
    if (!activeConversation) {
      setPendingDraftQuery(query);
      setIsGenerating(true);

      try {
        // Send request WITHOUT conversation_id so server creates the conversation
        const response = await sendChatMessageAction({
          query: query.trim(),
          use_rag: true,
        });

        // Server created the conversation and returned its server-assigned conversation_id
        createConversationWithServerId({
          id: response.conversation_id,
          query: query.trim(),
          answer: response.answer,
          modelUsed: response.model_used,
          contextInjected: response.context_injected,
        });

        setPendingDraftQuery(null);

        // Sync with server conversations list in the background
        fetchServerConversations();
      } catch (err: unknown) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : "Failed to start conversation. Please try again.";
        toast.error(errorMessage);
        setPendingDraftQuery(null);
      } finally {
        setIsGenerating(false);
      }
      return;
    }

    // Case 2: Sending a message to an existing conversation
    const convId = activeConversation.id;

    // 1. Immediately append user message locally
    addMessage(convId, {
      role: "user",
      content: query.trim(),
    });

    setIsGenerating(true);

    try {
      // 2. Send query WITH existing conversation_id
      const response = await sendChatMessageAction({
        query: query.trim(),
        use_rag: true,
        conversation_id: convId,
      });

      // 3. Append assistant message with server-provided answer
      addMessage(convId, {
        role: "assistant",
        content: response.answer,
        modelUsed: response.model_used,
        contextInjected: response.context_injected,
      });
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Failed to generate answer. Please try again.";

      toast.error(errorMessage);
      addMessage(convId, {
        role: "assistant",
        content: `⚠️ ${errorMessage}`,
      });
    } finally {
      setIsGenerating(false);
    }
  };

  if (!mounted) {
    return (
      <div className="flex-1 flex flex-col space-y-3 min-w-0">
        <div className="h-10 w-64 bg-zinc-100 rounded-xl animate-pulse" />
        <div className="flex-1 rounded-3xl border border-zinc-200/80 bg-white h-[600px] animate-pulse" />
      </div>
    );
  }

  // Active messages or draft message in new chat
  const displayedMessages: ChatMessage[] = activeConversation
    ? activeConversation.messages
    : pendingDraftQuery
      ? [
          {
            id: "draft-temp",
            role: "user",
            content: pendingDraftQuery,
            createdAt: new Date().toISOString(),
          },
        ]
      : [];

  const title = activeConversation ? activeConversation.title : "New Chat";
  const subtitle = activeConversation
    ? activeConversation.messages.length > 0
      ? `${activeConversation.messages.length} ${
          activeConversation.messages.length === 1 ? "message" : "messages"
        } • Ask questions and explore your files`
      : "Ask questions and get answers from your files."
    : "Ask questions and get answers from your files.";

  return (
    <div className="flex-1 flex flex-col space-y-3 min-w-0">
      {/* Top Title Bar matching design inspiration */}
      <div className="flex items-start sm:items-center justify-between gap-4 pb-1">
        <div className="min-w-0 flex-1">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 truncate">
            {title}
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-zinc-500 truncate">
            {subtitle}
          </p>
        </div>

        {/* Details Pill Button (only active if an existing conversation is open) */}
        {activeConversation && (
          <button
            type="button"
            onClick={() => setIsDetailsOpen(true)}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 hover:border-zinc-300 shadow-2xs transition-colors shrink-0"
          >
            <Info className="h-3.5 w-3.5 text-zinc-500" />
            <span>Details</span>
          </button>
        )}
      </div>

      {/* Main Chat Container */}
      <div className="flex-1 flex flex-col rounded-3xl border border-zinc-200/80 bg-white shadow-xs overflow-hidden h-[600px]">
        {/* Component 2: Message Thread Display */}
        <MessageThread
          messages={displayedMessages}
          isGenerating={isGenerating}
          isLoading={isLoadingMessages}
          onSelectPrompt={(prompt) => setPendingPrompt(prompt)}
        />

        {/* Component 3: Chat Input Bar */}
        <ChatInputBar
          onSendMessage={handleSendMessage}
          isGenerating={isGenerating}
          externalQuery={pendingPrompt}
          onClearExternalQuery={() => setPendingPrompt(undefined)}
        />
      </div>

      {/* Details Modal */}
      {activeConversation && (
        <ConversationDetailsModal
          isOpen={isDetailsOpen}
          onOpenChange={setIsDetailsOpen}
          conversation={activeConversation}
        />
      )}
    </div>
  );
}
