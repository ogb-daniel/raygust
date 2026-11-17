"use server";

import { apiFetch } from "@/lib/api/client";
import type { operations } from "@/lib/api-types";

export type MetricsSummaryResponse =
  operations["get_metrics_summary_api_v1_metrics_summary_get"]["responses"][200]["content"]["application/json"];

/**
 * Fetches platform usage and performance metrics summary for the selected period.
 */
export async function getMetricsSummaryAction(
  period: string = "7d",
): Promise<MetricsSummaryResponse> {
  try {
    return await apiFetch<MetricsSummaryResponse>(
      `/api/v1/metrics/summary?period=${encodeURIComponent(period)}`,
      {
        method: "GET",
      },
    );
  } catch (error) {
    console.error("Failed to fetch metrics summary:", error);
    return {};
  }
}
