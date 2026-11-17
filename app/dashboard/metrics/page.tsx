import MetricsHeader, {
  type MetricTimeRange,
} from "@/app/ui/dashboard/metrics/metrics-header";
import MetricsSummaryCards from "@/app/ui/dashboard/metrics/metrics-summary-cards";
import LLMRequestsChart from "@/app/ui/dashboard/metrics/llm-requests-chart";
import { getMetricsSummaryAction } from "@/lib/metrics/actions";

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

  return (
    <div className="space-y-6">
      {/* Component 1: Metrics Header & Time Range Filter */}
      <MetricsHeader selectedRange={period} />

      {/* Component 2: Summary KPI Stats Cards */}
      <MetricsSummaryCards data={metricsData} />

      {/* 2x2 Charts Section - Component 3 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <LLMRequestsChart
          data={Array.isArray(llmRequests) ? llmRequests : undefined}
        />
      </div>
    </div>
  );
}
