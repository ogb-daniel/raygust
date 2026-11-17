import MetricsHeader, {
  type MetricTimeRange,
} from "@/app/ui/dashboard/metrics/metrics-header";
import MetricsSummaryCards from "@/app/ui/dashboard/metrics/metrics-summary-cards";
import { getMetricsSummaryAction } from "@/lib/metrics/actions";

interface MetricsPageProps {
  searchParams?: Promise<{ period?: string }>;
}

export default async function MetricsPage({ searchParams }: MetricsPageProps) {
  const params = await searchParams;
  const period = (params?.period as MetricTimeRange) ?? "7d";

  const metricsData = await getMetricsSummaryAction(period);

  return (
    <div className="space-y-6">
      {/* Component 1: Metrics Header & Time Range Filter */}
      <MetricsHeader selectedRange={period} />

      {/* Component 2: Summary KPI Stats Cards */}
      <MetricsSummaryCards data={metricsData} />
    </div>
  );
}
