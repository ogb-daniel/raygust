import type { Metadata } from "next";
import MetricsHeader, {
  type MetricTimeRange,
} from "@/app/ui/dashboard/metrics/metrics-header";
import MetricsSummaryCards from "@/app/ui/dashboard/metrics/metrics-summary-cards";
import LLMRequestsChart from "@/app/ui/dashboard/metrics/llm-requests-chart";
import TokenUsageChart from "@/app/ui/dashboard/metrics/token-usage-chart";
import LatencyChart from "@/app/ui/dashboard/metrics/latency-chart";
import CacheRatioChart, {
  type CacheRatioData,
} from "@/app/ui/dashboard/metrics/cache-ratio-chart";
import { getMetricsSummaryAction } from "@/lib/metrics/actions";

export const metadata: Metadata = {
  title: "Metrics & Observability",
  description:
    "Real-time observability: monitor LLM request volume, input/output token usage, latency percentiles, and vector cache hit ratios.",
  openGraph: {
    title: "Metrics & Observability | Raygust Dashboard",
    description:
      "Real-time observability: monitor LLM request volume, input/output token usage, latency percentiles, and vector cache hit ratios.",
  },
};

interface MetricsPageProps {
  searchParams?: Promise<{ period?: string }>;
}

export default async function MetricsPage({ searchParams }: MetricsPageProps) {
  const params = await searchParams;
  const period = (params?.period as MetricTimeRange) ?? "7d";

  const metricsData = await getMetricsSummaryAction(period);

  const llmRequests =
    (metricsData as Record<string, unknown>)?.llm_requests ??
    (metricsData as Record<string, unknown>)?.llmRequests;

  const tokenUsage =
    (metricsData as Record<string, unknown>)?.token_usage ??
    (metricsData as Record<string, unknown>)?.tokenUsage;

  const latency =
    (metricsData as Record<string, unknown>)?.latency ??
    (metricsData as Record<string, unknown>)?.average_latency;

  const cacheRatio =
    (metricsData as Record<string, unknown>)?.cache_ratio ??
    (metricsData as Record<string, unknown>)?.cacheRatio;

  return (
    <div className="space-y-6">
      {/* Component 1: Metrics Header & Time Range Filter */}
      <MetricsHeader selectedRange={period} />

      {/* Component 2: Summary KPI Stats Cards */}
      <MetricsSummaryCards data={metricsData} />

      {/* 2x2 Charts Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <LLMRequestsChart
          data={Array.isArray(llmRequests) ? llmRequests : undefined}
        />
        <TokenUsageChart
          data={Array.isArray(tokenUsage) ? tokenUsage : undefined}
        />
        <LatencyChart
          data={Array.isArray(latency) ? latency : undefined}
        />
        <CacheRatioChart
          data={
            cacheRatio && typeof cacheRatio === "object"
              ? (cacheRatio as CacheRatioData)
              : undefined
          }
        />
      </div>
    </div>
  );
}
