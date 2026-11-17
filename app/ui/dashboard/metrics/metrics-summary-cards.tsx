"use client";

import { Card } from "@heroui/react";
import {
  Bot,
  Zap,
  DollarSign,
  ArrowRightLeft,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

export interface MetricsSummaryData {
  totalCalls?: number;
  totalTokens?: number;
  inputTokens?: number;
  outputTokens?: number;
  estimatedCost?: number;
  fallbackRate?: number;
}

interface MetricsSummaryCardsProps {
  data?: MetricsSummaryData;
  isLoading?: boolean;
}

export default function MetricsSummaryCards({
  data,
  isLoading = false,
}: MetricsSummaryCardsProps) {
  // Format large numbers (e.g. 2,450,000 -> 2.45M, 18,420 -> 18.4k)
  const formatCompact = (num: number | undefined): string => {
    if (num === undefined || num === null) return "0";
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(2)}M`;
    if (num >= 1_000) return `${(num / 1_000).toFixed(1)}k`;
    return num.toLocaleString();
  };

  const formatCurrency = (val: number | undefined): string => {
    if (val === undefined || val === null) return "$0.00";
    return `$${val.toFixed(2)}`;
  };

  // Baseline metric values if not yet loaded from backend
  const totalCalls = data?.totalCalls ?? 18420;
  const totalTokens = data?.totalTokens ?? 2450000;
  const inputTokens = data?.inputTokens ?? 1600000;
  const outputTokens = data?.outputTokens ?? 850000;
  const estimatedCost = data?.estimatedCost ?? 14.85;
  const fallbackRate = data?.fallbackRate ?? 3.2;

  const cards = [
    {
      id: "total-calls",
      title: "Total LLM Calls",
      value: totalCalls.toLocaleString(),
      caption: "Inference queries processed",
      badge: "+12.4% vs prev",
      badgeClass: "text-emerald-700 bg-emerald-50 border-emerald-200/70",
      badgeIcon: TrendingUp,
      icon: Bot,
      iconClass: "bg-zinc-100 text-zinc-700 border-zinc-200/80",
    },
    {
      id: "total-tokens",
      title: "Tokens Consumed",
      value: formatCompact(totalTokens),
      caption: `${formatCompact(inputTokens)} in · ${formatCompact(outputTokens)} out`,
      badge: "Prompt & Gen",
      badgeClass: "text-amber-700 bg-amber-50 border-amber-200/70",
      badgeIcon: Zap,
      icon: Zap,
      iconClass: "bg-amber-50 text-amber-600 border-amber-200/60",
    },
    {
      id: "estimated-cost",
      title: "Estimated Cost",
      value: formatCurrency(estimatedCost),
      caption: `~$${(estimatedCost / totalCalls || 0.0008).toFixed(4)} / request`,
      badge: "Blended Rate",
      badgeClass: "text-zinc-700 bg-zinc-100 border-zinc-200/80",
      badgeIcon: DollarSign,
      icon: DollarSign,
      iconClass: "bg-emerald-50 text-emerald-600 border-emerald-200/60",
    },
    {
      id: "fallback-rate",
      title: "Fallback Rate",
      value: `${fallbackRate.toFixed(1)}%`,
      caption: "Routed to Anthropic fallback",
      badge: "96.8% Primary",
      badgeClass: "text-emerald-700 bg-emerald-50 border-emerald-200/70",
      badgeIcon: CheckCircle2,
      icon: ArrowRightLeft,
      iconClass: "bg-blue-50 text-blue-600 border-blue-200/60",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        const BadgeIcon = card.badgeIcon;

        return (
          <Card
            key={card.id}
            className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md"
          >
            {/* Top row: Icon container and Badge */}

            {/* Middle: Metric Value and Title */}
            <div className=" space-y-1">
              <p className="text-xs font-medium text-zinc-500">{card.title}</p>
              <div className="text-2xl font-bold tracking-tight text-zinc-900 tabular-nums">
                {isLoading ? (
                  <div className="h-7 w-24 animate-pulse rounded-md bg-zinc-100" />
                ) : (
                  card.value
                )}
              </div>
            </div>

            {/* Bottom Caption */}
            {/* <div className="mt-3 flex items-center justify-between border-t border-zinc-100/80 pt-2.5 text-xs text-zinc-400">
              <span className="truncate">{card.caption}</span>
            </div> */}
          </Card>
        );
      })}
    </div>
  );
}
