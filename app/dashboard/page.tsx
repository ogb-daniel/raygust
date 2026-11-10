import StatsCards, { type DashboardStats } from "@/app/ui/dashboard/stats-cards";
import RecentDocuments from "@/app/ui/dashboard/recent-documents";
import RecentConversations from "@/app/ui/dashboard/recent-conversations";
import {
  apiFetch,
  type DocumentResponse,
  type DocumentListResponse,
  type ConversationItem,
} from "@/lib/api/client";
import { BarChart3, ChevronRight } from "lucide-react";

export default async function DashboardPage() {
  let stats: DashboardStats = {
    totalDocuments: 0,
    totalConversations: 0,
    activeApiKeys: 0,
    tokensUsed: 0,
  };

  let documents: DocumentResponse[] = [];
  let conversations: ConversationItem[] = [];

  try {
    const [statsData, docsData, convsData] = await Promise.allSettled([
      apiFetch<Record<string, any>>("/api/v1/dashboard/stats"),
      apiFetch<DocumentListResponse | DocumentResponse[]>("/api/v1/documents/"),
      apiFetch<any[]>("/api/v1/conversations/"),
    ]);

    if (statsData.status === "fulfilled" && statsData.value) {
      const data = statsData.value;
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

    if (docsData.status === "fulfilled" && docsData.value) {
      const val = docsData.value;
      if (Array.isArray(val)) {
        documents = val;
      } else if (val && Array.isArray((val as DocumentListResponse).documents)) {
        documents = (val as DocumentListResponse).documents;
      }
    }

    if (convsData.status === "fulfilled" && convsData.value) {
      const rawList = Array.isArray(convsData.value)
        ? convsData.value
        : (convsData.value as any)?.conversations ?? [];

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
    console.error("Error loading dashboard data:", error);
  }

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb Navigation matching design */}
      <div className="flex items-center gap-2 text-xs text-zinc-400 select-none">
        <BarChart3 className="h-3.5 w-3.5 text-zinc-500" />
        <ChevronRight className="h-3 w-3 text-zinc-300" />
        <span className="text-zinc-500">Dashboard</span>
        <ChevronRight className="h-3 w-3 text-zinc-300" />
        <span className="rounded-md bg-zinc-100/90 px-2 py-0.5 font-medium text-zinc-800">
          Overview
        </span>
      </div>

      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
          Overview
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Review and manage your platform documents, conversations, and usage.
        </p>
      </div>

      {/* Step 2: Stats Cards Grid */}
      <StatsCards stats={stats} />

      {/* Step 3 & 4: Recent Documents (60% width) and Recent Conversations (40% width) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 pt-2">
        <div className="lg:col-span-3">
          <RecentDocuments documents={documents} />
        </div>
        <div className="lg:col-span-2">
          <RecentConversations conversations={conversations} />
        </div>
      </div>
    </div>
  );
}
