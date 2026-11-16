"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { MessageSquare, ArrowRight, ChevronRight, Plus } from "lucide-react";
import type { ConversationListResponse } from "@/lib/api/client";

interface RecentConversationsProps {
  conversations?: ConversationListResponse;
}

function formatRelativeTime(dateString: string): string {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "Just now";
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  } catch {
    return dateString;
  }
}

export default function RecentConversations({
  conversations = [],
}: RecentConversationsProps) {
  const router = useRouter();
  const recentList = conversations.slice(0, 5);

  return (
    <div className="flex flex-col h-full rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs transition-all duration-150">
      {/* Header Row */}
      <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100/90 text-zinc-700">
            <MessageSquare className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-semibold tracking-tight text-zinc-900">
              Recent Conversations
            </h2>
            <p className="text-xs text-zinc-400">Last 5 active chats</p>
          </div>
        </div>

        <Link
          href="/dashboard/conversations"
          className="group inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-accent/80 transition-colors"
        >
          <span>View All</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Content Area */}
      {recentList.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100/80 text-zinc-400 mb-3">
            <MessageSquare className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold text-zinc-800">
            No conversations yet
          </p>
          <p className="text-xs text-zinc-400 max-w-xs mt-1 mb-4">
            Start a new conversation to test queries against your documents.
          </p>
          <Link href="/dashboard/conversations">
            <Button
              variant="outline"
              size="sm"
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs hover:bg-zinc-50 hover:border-zinc-300"
            >
              <Plus className="h-3.5 w-3.5" />
              Start Conversation
            </Button>
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-2 mt-3">
          {recentList.map((convRaw: any, idx: number) => {
            const id = String(convRaw.id ?? convRaw.conversation_id ?? idx);
            const title =
              String(convRaw.title ?? convRaw.name ?? "").trim() ||
              "Untitled Conversation";
            const createdAt = String(
              convRaw.created_at ?? convRaw.updated_at ?? "",
            );
            const messageCount =
              typeof convRaw.message_count === "number"
                ? convRaw.message_count
                : Array.isArray(convRaw.messages)
                  ? convRaw.messages.length
                  : undefined;

            return (
              <Button
                key={id}
                variant="ghost"
                onPress={() =>
                  router.push(`/dashboard/conversations?id=${id}`)
                }
                className="cursor-pointer group flex w-full h-auto items-center justify-between gap-3 rounded-xl border border-zinc-100/80 bg-zinc-50/40 p-3 text-left transition-all duration-150 hover:bg-zinc-50 hover:border-zinc-200 hover:shadow-2xs active:scale-[0.99]"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-500 transition-colors duration-150 group-hover:bg-accent/8 group-hover:text-accent">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-zinc-800 group-hover:text-zinc-950 leading-tight">
                      {title}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-zinc-400 leading-none">
                      <span className="tabular-nums">
                        {formatRelativeTime(createdAt)}
                      </span>
                      {typeof messageCount === "number" && messageCount > 0 && (
                        <>
                          <span className="h-1 w-1 rounded-full bg-zinc-300" />
                          <span>{messageCount} messages</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <ChevronRight className="h-4 w-4 shrink-0 text-zinc-300 transition-all duration-150 group-hover:text-zinc-600 group-hover:translate-x-0.5" />
              </Button>
            );
          })}
        </div>
      )}
    </div>
  );
}
