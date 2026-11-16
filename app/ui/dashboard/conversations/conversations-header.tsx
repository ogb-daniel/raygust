"use client";

import { Button } from "@heroui/react";
import {
  MessageSquare,
  ChevronRight,
  Plus,
  Info,
  Sparkles,
} from "lucide-react";
import { useConversationsStore } from "@/lib/stores/conversations";
import { useState, useEffect } from "react";

interface ConversationsHeaderProps {
  onDetailsClick?: () => void;
}

export default function ConversationsHeader({
  onDetailsClick,
}: ConversationsHeaderProps) {
  const { conversations, activeConversationId, createConversation } =
    useConversationsStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeConv = mounted
    ? conversations.find((c) => c.id === activeConversationId)
    : null;

  const title = activeConv ? activeConv.title : "Conversations & Playground";

  return (
    <div className="space-y-4">
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs text-zinc-400 select-none">
        <MessageSquare className="h-3.5 w-3.5 text-zinc-500" />
        <ChevronRight className="h-3 w-3 text-zinc-300" />
        <span className="text-zinc-500">Dashboard</span>
        <ChevronRight className="h-3 w-3 text-zinc-300" />
        <span className="rounded-md bg-zinc-100/90 px-2 py-0.5 font-medium text-zinc-800">
          Conversations
        </span>
      </div>

      {/* Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2.5">
            <h1 className="truncate text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
              {title}
            </h1>
            {activeConv && (
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 shrink-0">
                Active
              </span>
            )}
          </div>
          <p className="mt-1 text-xs sm:text-sm text-zinc-500 truncate">
            {activeConv
              ? `Session ID: ${activeConv.id.slice(0, 8)}... • ${
                  activeConv.messages.length
                } messages`
              : "Test queries interactively against your uploaded documents."}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {onDetailsClick && (
            <Button
              variant="outline"
              size="sm"
              onPress={onDetailsClick}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs hover:bg-zinc-50 hover:border-zinc-300"
            >
              <Info className="h-3.5 w-3.5 text-zinc-500" />
              <span>Details</span>
            </Button>
          )}

          <Button
            variant="outline"
            size="sm"
            onPress={() => createConversation()}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-zinc-900 bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white shadow-xs hover:bg-zinc-800 transition-all active:scale-[0.98]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Chat</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
