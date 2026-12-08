"use server";

import { apiFetch, type MetricsSummaryResponse } from "@/lib/api/client";

/**
 * Fetches platform usage and performance metrics summary for the selected period.
 */
export async function getMetricsSummaryAction(
  period: "24h" | "7d" | "30d" = "7d",
): Promise<MetricsSummaryResponse | null> {
  try {
    return await apiFetch<MetricsSummaryResponse>(
      `/api/v1/metrics/summary?period=${encodeURIComponent(period)}`,
      {
        method: "GET",
      },
    );
  } catch (error) {
    console.error("Failed to fetch metrics summary:", error);
    return null;
  }
}
