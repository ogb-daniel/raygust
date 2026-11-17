"use client";

import { useState } from "react";
import { Card } from "@heroui/react";

export interface CacheRatioData {
  hits?: number;
  misses?: number;
  ratio?: number;
  percentage?: number;
  total?: number;
  hit_count?: number;
  miss_count?: number;
}

interface CacheRatioChartProps {
  data?: CacheRatioData | null;
  isLoading?: boolean;
}

export default function CacheRatioChart({
  data,
  isLoading = false,
}: CacheRatioChartProps) {
  const [hoveredSegment, setHoveredSegment] = useState<"hits" | "misses" | null>(
    null,
  );

  const hits = data?.hits ?? data?.hit_count ?? 0;
  const misses = data?.misses ?? data?.miss_count ?? 0;
  const total = data?.total ?? hits + misses;

  const hasData =
    total > 0 || data?.percentage !== undefined || data?.ratio !== undefined;

  let hitRatio = 0;
  if (data?.percentage !== undefined) {
    hitRatio = data.percentage;
  } else if (data?.ratio !== undefined) {
    hitRatio = data.ratio > 1 ? data.ratio : data.ratio * 100;
  } else if (total > 0) {
    hitRatio = (hits / total) * 100;
  }

  const missRatio = Math.max(0, 100 - hitRatio);

  // SVG Donut geometry
  const size = 200;
  const strokeWidth = 18;
  const center = size / 2;
  const radius = center - strokeWidth;
  const circumference = 2 * Math.PI * radius;

  const hitStrokeLength = (hitRatio / 100) * circumference;

  return (
    <Card className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-zinc-100">
        <div>
          <h2 className="text-sm font-semibold text-zinc-900">
            Cache Hit Ratio
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Semantic vector & response cache efficiency
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs select-none">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-zinc-600 font-medium">Hits</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-zinc-300" />
            <span className="text-zinc-600 font-medium">Misses</span>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="relative pt-4">
        {isLoading ? (
          <div className="flex h-56 w-full items-center justify-center">
            <div className="h-44 w-full animate-pulse rounded-xl bg-zinc-100/80" />
          </div>
        ) : !hasData ? (
          <div className="flex h-56 w-full flex-col items-center justify-center text-center">
            <p className="text-xs font-medium text-zinc-500">
              No cache query data available for this time range.
            </p>
            <p className="text-[11px] text-zinc-400 mt-1">
              Cached responses and vector lookups will appear here.
            </p>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 h-56">
            {/* Donut Chart */}
            <div className="relative flex items-center justify-center shrink-0">
              <svg
                width={size}
                height={size}
                className="transform -rotate-90 select-none"
              >
                {/* Background Track (Misses / Gray) */}
                <circle
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="none"
                  stroke="#e4e4e7"
                  strokeWidth={strokeWidth}
                  className={`transition-opacity cursor-pointer ${
                    hoveredSegment === "misses" ? "opacity-100" : "opacity-85"
                  }`}
                  onMouseEnter={() => setHoveredSegment("misses")}
                  onMouseLeave={() => setHoveredSegment(null)}
                />

                {/* Hits Segment (Emerald) */}
                {hitRatio > 0 && (
                  <circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${hitStrokeLength} ${circumference}`}
                    strokeDashoffset={0}
                    strokeLinecap="round"
                    className={`transition-all duration-300 cursor-pointer ${
                      hoveredSegment === "hits" ? "opacity-100" : "opacity-90"
                    }`}
                    onMouseEnter={() => setHoveredSegment("hits")}
                    onMouseLeave={() => setHoveredSegment(null)}
                  />
                )}
              </svg>

              {/* Center Metrics Readout */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center select-none pointer-events-none">
                <span className="text-3xl font-bold tracking-tight text-zinc-900 tabular-nums">
                  {hoveredSegment === "misses"
                    ? `${missRatio.toFixed(1)}%`
                    : `${hitRatio.toFixed(1)}%`}
                </span>
                <span className="text-xs text-zinc-500 font-medium mt-0.5">
                  {hoveredSegment === "misses" ? "Miss Ratio" : "Hit Ratio"}
                </span>
              </div>
            </div>

            {/* Breakdown Legend Cards */}
            <div className="w-full sm:max-w-xs space-y-3">
              {/* Hits Row */}
              <div
                className={`flex items-center justify-between rounded-xl border p-3 transition-colors ${
                  hoveredSegment === "hits"
                    ? "border-emerald-300 bg-emerald-50/50"
                    : "border-zinc-100 bg-zinc-50/50"
                }`}
                onMouseEnter={() => setHoveredSegment("hits")}
                onMouseLeave={() => setHoveredSegment(null)}
              >
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-zinc-900">
                      Cache Hits
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Served instantly from cache
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs font-bold text-zinc-900 tabular-nums">
                    {hits > 0 ? hits.toLocaleString() : `${hitRatio.toFixed(1)}%`}
                  </p>
                  <p className="text-[11px] text-emerald-600 font-medium tabular-nums">
                    {hitRatio.toFixed(1)}%
                  </p>
                </div>
              </div>

              {/* Misses Row */}
              <div
                className={`flex items-center justify-between rounded-xl border p-3 transition-colors ${
                  hoveredSegment === "misses"
                    ? "border-zinc-300 bg-zinc-100/60"
                    : "border-zinc-100 bg-zinc-50/50"
                }`}
                onMouseEnter={() => setHoveredSegment("misses")}
                onMouseLeave={() => setHoveredSegment(null)}
              >
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-zinc-900">
                      Cache Misses
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Routed to LLM provider
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs font-bold text-zinc-900 tabular-nums">
                    {misses > 0
                      ? misses.toLocaleString()
                      : `${missRatio.toFixed(1)}%`}
                  </p>
                  <p className="text-[11px] text-zinc-500 font-medium tabular-nums">
                    {missRatio.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
