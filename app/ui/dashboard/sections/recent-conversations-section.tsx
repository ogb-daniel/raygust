import RecentConversations from "@/app/ui/dashboard/recent-conversations";
import { apiFetch, type ConversationItem } from "@/lib/api/client";
import { Skeleton } from "@heroui/react";

export function RecentConversationsSkeleton() {
  return (
    <div className="flex flex-col h-full rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs">
      {/* Header Row Skeleton */}
      <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
        <div className="flex items-center gap-2.5">
          <Skeleton className="h-8 w-8 rounded-lg bg-zinc-100" />
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-36 rounded bg-zinc-100" />
            <Skeleton className="h-3 w-20 rounded bg-zinc-100" />
          </div>
        </div>
        <Skeleton className="h-4 w-16 rounded bg-zinc-100" />
      </div>

      {/* Item Skeletons */}
      <div className="flex flex-col gap-2 mt-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-3 rounded-xl border border-zinc-100/80 bg-zinc-50/40 p-3"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <Skeleton className="h-8 w-8 rounded-lg bg-zinc-100 shrink-0" />
              <div className="space-y-1.5 flex-1 min-w-0">
                <Skeleton className="h-4 w-3/4 rounded bg-zinc-100" />
                <Skeleton className="h-3 w-1/3 rounded bg-zinc-100" />
              </div>
            </div>
            <Skeleton className="h-4 w-4 rounded bg-zinc-100 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function RecentConversationsSection() {
  let conversations: ConversationItem[] = [];

  try {
    const data = await apiFetch<any[]>("/api/v1/conversations/");
    if (data) {
      const rawList = Array.isArray(data)
        ? data
        : (data as any)?.conversations ?? [];

      conversations = rawList.map((item: any) => ({
        id: item.id ?? item.conversation_id ?? String(Math.random()),
        title: item.title ?? item.name ?? "Untitled Conversation",
        created_at: item.created_at ?? item.updated_at ?? new Date().toISOString(),
        message_count:
          item.message_count ??
          (Array.isArray(item.messages) ? item.messages.length : undefined),
      }));
    }
  } catch (error) {
    console.error("Error streaming recent conversations:", error);
  }

  return <RecentConversations conversations={conversations} />;
}

