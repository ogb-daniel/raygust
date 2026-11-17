"use client";

import { useTransition } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { LineChart, ChevronRight, Calendar } from "lucide-react";

export type MetricTimeRange = "24h" | "7d" | "30d";

interface MetricsHeaderProps {
  selectedRange?: MetricTimeRange;
  onRangeChange?: (range: MetricTimeRange) => void;
}

const RANGES: { id: MetricTimeRange; label: string }[] = [
  { id: "24h", label: "Last 24h" },
  { id: "7d", label: "Last 7 days" },
  { id: "30d", label: "Last 30 days" },
];

export default function MetricsHeader({
  selectedRange,
  onRangeChange,
}: MetricsHeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const currentRange: MetricTimeRange =
    selectedRange ??
    ((searchParams?.get("period") as MetricTimeRange) || "7d");

  const handleSelect = (range: MetricTimeRange) => {
    onRangeChange?.(range);
    const params = new URLSearchParams(searchParams?.toString() ?? "");
    params.set("period", range);
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  };

  return (
    <div className="space-y-4">
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs text-zinc-400 select-none">
        <LineChart className="h-3.5 w-3.5 text-zinc-500" />
        <ChevronRight className="h-3 w-3 text-zinc-300" />
        <span className="text-zinc-500">Dashboard</span>
        <ChevronRight className="h-3 w-3 text-zinc-300" />
        <span className="rounded-md bg-zinc-100/90 px-2 py-0.5 font-medium text-zinc-800">
          Metrics
        </span>
      </div>

      {/* Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
            Metrics
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Monitor AI response latency, token consumption, and platform performance.
          </p>
        </div>

        {/* Time Range Selector */}
        <div className="inline-flex items-center gap-1 self-start sm:self-auto rounded-xl border border-zinc-200/80 bg-zinc-100/70 p-1 text-xs shadow-2xs">
          <Calendar className="h-3.5 w-3.5 text-zinc-400 ml-1.5 mr-0.5" />
          {RANGES.map((r) => {
            const isActive = currentRange === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => handleSelect(r.id)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 font-medium transition-all ${
                  isActive
                    ? "bg-white text-zinc-900 shadow-2xs font-semibold"
                    : "text-zinc-500 hover:text-zinc-800 hover:bg-zinc-200/50"
                }`}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
