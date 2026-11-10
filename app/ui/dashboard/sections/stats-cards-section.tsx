import StatsCards, {
  type DashboardStats,
} from "@/app/ui/dashboard/stats-cards";
import { apiFetch } from "@/lib/api/client";
import { Skeleton } from "@heroui/react";

export function StatsCardsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs"
        >
          {/* Top Row */}
          <div className="flex items-center justify-between">
            <Skeleton className="h-10 w-10 rounded-xl bg-zinc-100" />
            <Skeleton className="h-5 w-16 rounded-full bg-zinc-100" />
          </div>

          {/* Metric Value */}
          <div className="mt-4 space-y-2">
            <Skeleton className="h-8 w-20 rounded-lg bg-zinc-100" />
            <Skeleton className="h-4 w-32 rounded bg-zinc-100" />
          </div>

          {/* Footer Caption */}
          <div className="mt-3 border-t border-zinc-100 pt-2.5">
            <Skeleton className="h-3 w-28 rounded bg-zinc-100" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default async function StatsCardsSection() {
  let stats: DashboardStats = {
    totalDocuments: 0,
    totalConversations: 0,
    activeApiKeys: 0,
    tokensUsed: 0,
  };

  try {
    const data = await apiFetch<Record<string, any>>("/api/v1/dashboard/stats");
    if (data) {
      stats = {
        totalDocuments:
          data.total_documents ??
          data.totalDocuments ??
          data.documents_count ??
          0,
        totalConversations:
          data.total_conversations ??
          data.totalConversations ??
          data.conversations_count ??
          0,
        activeApiKeys:
          data.active_api_keys ??
          data.activeApiKeys ??
          data.api_keys_count ??
          0,
        tokensUsed:
          data.tokens_used ??
          data.tokens_used_this_month ??
          data.tokensUsed ??
          0,
      };
    }
  } catch (error) {
    console.error("Error streaming dashboard stats:", error);
  }

  return <StatsCards stats={stats} />;
}
