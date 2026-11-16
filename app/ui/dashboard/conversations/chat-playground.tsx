"use client";

import { useState, useEffect } from "react";
import {
  useConversationsStore,
  type ConversationSession,
} from "@/lib/stores/conversations";
import { sendChatMessageAction } from "@/lib/chat/actions";
import MessageThread from "@/app/ui/dashboard/conversations/message-thread";
import ChatInputBar from "@/app/ui/dashboard/conversations/chat-input-bar";
import ConversationDetailsModal from "@/app/ui/dashboard/conversations/conversation-details-modal";
import { MessageSquare, Plus, Info } from "lucide-react";
import { Button } from "@heroui/react";

export default function ChatPlayground() {
  const {
    conversations,
    activeConversationId,
    setActiveConversationId,
    createConversation,
    addMessage,
  } = useConversationsStore();

  const [mounted, setMounted] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | undefined>(
    undefined,
  );
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Find active conversation
  const activeConversation: ConversationSession | null = mounted
    ? conversations.find((c) => c.id === activeConversationId) ??
      conversations[0] ??
      null
    : null;

  // Auto-select first conversation if mounted, has conversations, but no activeConversationId
  useEffect(() => {
    if (mounted && conversations.length > 0 && !activeConversationId) {
      setActiveConversationId(conversations[0].id);
    }
  }, [mounted, conversations, activeConversationId, setActiveConversationId]);

  const handleSendMessage = async (query: string) => {
    if (isGenerating) return;

    let targetConv = activeConversation;
    // Auto-create conversation if none exists
    if (!targetConv) {
      const newId = createConversation(
        query.length > 36 ? `${query.slice(0, 36).trim()}...` : query,
      );
      targetConv = {
        id: newId,
        title: query,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        messages: [],
        useRag: true,
      };
    }

    const convId = targetConv.id;

    // 1. Add user message
    addMessage(convId, {
      role: "user",
      content: query,
    });

    setIsGenerating(true);

    try {
      // 2. Send query to backend action
      const response = await sendChatMessageAction({
        query,
        use_rag: true,
        conversation_id: convId,
      });

      // 3. Add assistant message with returned metadata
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

  // If no conversation exists at all, render welcome / new chat invitation
  if (!activeConversation) {
    return (
      <div className="flex-1 flex flex-col space-y-4 min-w-0">
        {/* Top Title Bar matching design inspiration */}
        <div className="flex items-center justify-between pb-1">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900">
              New Chat
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm text-zinc-500">
              Ask questions and get answers from your files.
            </p>
          </div>
        </div>

        {/* Empty Box */}
        <div className="flex-1 flex flex-col rounded-3xl border border-zinc-200/80 bg-white shadow-xs overflow-hidden h-[600px] items-center justify-center p-8 text-center select-none">
          <div className="max-w-md space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 border border-zinc-200/80 shadow-2xs">
              <MessageSquare className="h-7 w-7 text-zinc-700" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-lg font-bold tracking-tight text-zinc-900">
                No conversation selected
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
                Start a new chat to ask questions and explore your files.
              </p>
            </div>
            <div className="pt-2">
              <Button
                onPress={() => createConversation()}
                className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 transition-all shadow-xs"
              >
                <Plus className="h-4 w-4" />
                <span>Start New Chat</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col space-y-3 min-w-0">
      {/* Top Title Bar matching design inspiration */}
      <div className="flex items-start sm:items-center justify-between gap-4 pb-1">
        <div className="min-w-0 flex-1">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 truncate">
            {activeConversation.title}
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-zinc-500 truncate">
            {activeConversation.messages.length > 0
              ? `${activeConversation.messages.length} ${
                  activeConversation.messages.length === 1
                    ? "message"
                    : "messages"
                } • Ask questions and explore your files`
              : "Ask questions and get answers from your files."}
          </p>
        </div>

        {/* Details Pill Button matching inspiration */}
        <button
          type="button"
          onClick={() => setIsDetailsOpen(true)}
          className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 hover:border-zinc-300 shadow-2xs transition-colors shrink-0"
        >
          <Info className="h-3.5 w-3.5 text-zinc-500" />
          <span>Details</span>
        </button>
      </div>

      {/* Main Chat Container */}
      <div className="flex-1 flex flex-col rounded-3xl border border-zinc-200/80 bg-white shadow-xs overflow-hidden h-[600px]">
        {/* Component 2: Message Thread Display */}
        <MessageThread
          messages={activeConversation.messages}
          isGenerating={isGenerating}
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
      <ConversationDetailsModal
        isOpen={isDetailsOpen}
        onOpenChange={setIsDetailsOpen}
        conversation={activeConversation}
      />
    </div>
  );
}
