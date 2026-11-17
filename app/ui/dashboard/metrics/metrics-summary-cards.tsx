"use client";

import { Card } from "@heroui/react";

export interface MetricsSummaryData {
  totalCalls?: number | null;
  totalTokens?: number | null;
  estimatedCost?: number | null;
  fallbackRate?: number | null;
  // Support snake_case keys if returned directly from the API
  total_calls?: number | null;
  total_tokens?: number | null;
  estimated_cost?: number | null;
  fallback_rate?: number | null;
}

interface MetricsSummaryCardsProps {
  data?: MetricsSummaryData | null;
  isLoading?: boolean;
}

export default function MetricsSummaryCards({
  data,
  isLoading = false,
}: MetricsSummaryCardsProps) {
  // Number formatter: compact for thousands/millions, or 0 / -
  const formatCompact = (num: number | undefined | null): string => {
    if (num === undefined || num === null) return "-";
    if (num === 0) return "0";
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(2)}M`;
    if (num >= 1_000) return `${(num / 1_000).toFixed(1)}k`;
    return num.toLocaleString();
  };

  const formatCurrency = (val: number | undefined | null): string => {
    if (val === undefined || val === null) return "-";
    return `$${val.toFixed(2)}`;
  };

  const formatPercent = (val: number | undefined | null): string => {
    if (val === undefined || val === null) return "-";
    return `${val.toFixed(1)}%`;
  };

  // Read actual values from API (or null/undefined)
  const totalCalls = data?.totalCalls ?? data?.total_calls;
  const totalTokens = data?.totalTokens ?? data?.total_tokens;
  const estimatedCost = data?.estimatedCost ?? data?.estimated_cost;
  const fallbackRate = data?.fallbackRate ?? data?.fallback_rate;

  const cards = [
    {
      id: "total-calls",
      title: "Total LLM Calls",
      value:
        totalCalls !== undefined && totalCalls !== null
          ? totalCalls.toLocaleString()
          : "-",
    },
    {
      id: "total-tokens",
      title: "Tokens Consumed",
      value: formatCompact(totalTokens),
    },
    {
      id: "estimated-cost",
      title: "Estimated Cost",
      value: formatCurrency(estimatedCost),
    },
    {
      id: "fallback-rate",
      title: "Fallback Rate",
      value: formatPercent(fallbackRate),
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card
          key={card.id}
          className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md"
        >
          <div className="space-y-1">
            <p className="text-xs font-medium text-zinc-500">{card.title}</p>
            <div className="text-2xl font-bold tracking-tight text-zinc-900 tabular-nums">
              {isLoading ? (
                <div className="h-7 w-24 animate-pulse rounded-md bg-zinc-100" />
              ) : (
                card.value
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
