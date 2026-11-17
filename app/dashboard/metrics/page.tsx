import MetricsHeader from "@/app/ui/dashboard/metrics/metrics-header";
import MetricsSummaryCards from "@/app/ui/dashboard/metrics/metrics-summary-cards";

export default function MetricsPage() {
  return (
    <div className="space-y-6">
      {/* Component 1: Metrics Header & Time Range Filter */}
      <MetricsHeader />

      {/* Component 2: Summary KPI Stats Cards */}
      <MetricsSummaryCards />
    </div>
  );
}
