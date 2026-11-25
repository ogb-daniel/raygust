import { Suspense } from "react";
import type { Metadata } from "next";
import { BarChart3, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Overview",
  description:
    "Monitor total documents indexed, active conversations, multi-LLM requests, and recent workspace activity.",
  openGraph: {
    title: "Overview | Raygust Dashboard",
    description:
      "Monitor total documents indexed, active conversations, multi-LLM requests, and recent workspace activity.",
  },
};
import StatsCardsSection, {
  StatsCardsSkeleton,
} from "@/app/ui/dashboard/sections/stats-cards-section";
import RecentDocumentsSection, {
  RecentDocumentsSkeleton,
} from "@/app/ui/dashboard/sections/recent-documents-section";
import RecentConversationsSection, {
  RecentConversationsSkeleton,
} from "@/app/ui/dashboard/sections/recent-conversations-section";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Top Breadcrumb Navigation */}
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

      {/* Suspended Stats Cards (Streams independently) */}
      <Suspense fallback={<StatsCardsSkeleton />}>
        <StatsCardsSection />
      </Suspense>

      {/* Suspended Lower Row (Streams independently) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 pt-2">
        <div className="lg:col-span-3">
          <Suspense fallback={<RecentDocumentsSkeleton />}>
            <RecentDocumentsSection />
          </Suspense>
        </div>
        <div className="lg:col-span-2">
          <Suspense fallback={<RecentConversationsSkeleton />}>
            <RecentConversationsSection />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
