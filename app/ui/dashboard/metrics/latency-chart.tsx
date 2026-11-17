"use client";

import { useState, useRef } from "react";
import { Card } from "@heroui/react";

export interface LatencyDataPoint {
  time?: string;
  date?: string;
  latency?: number;
  seconds?: number;
  value?: number;
}

interface LatencyChartProps {
  data?: LatencyDataPoint[];
  isLoading?: boolean;
}

export default function LatencyChart({
  data,
  isLoading = false,
}: LatencyChartProps) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const rawPoints = data ?? [];
  const points = rawPoints.map((p) => {
    const rawVal = p.seconds ?? p.latency ?? p.value ?? 0;
    // Normalize milliseconds to seconds if value is unexpectedly large (> 100)
    const val = rawVal > 100 ? rawVal / 1000 : rawVal;
    const label = p.time ?? p.date ?? "";
    return { label, val };
  });

  const hasData = points.length > 0;

  // ViewBox dimensions (matching sibling charts)
  const vbWidth = 500;
  const vbHeight = 220;
  const padLeft = 40;
  const padRight = 15;
  const padTop = 20;
  const padBottom = 30;

  const chartW = vbWidth - padLeft - padRight;
  const chartH = vbHeight - padTop - padBottom;

  // Ensure 3.0s target line is always accommodated with headroom
  const maxVal = Math.max(...points.map((p) => p.val), 3.5);

  // Y-axis ticks
  const yTicks = [0, 1.5, 3.0, Number(maxVal.toFixed(1))];
  const uniqueYTicks = Array.from(new Set(yTicks)).sort((a, b) => a - b);

  // Target line Y coordinate (at 3.0s)
  const yTarget = padTop + chartH - (3.0 / maxVal) * chartH;

  // Generate coordinates
  const coords = points.map((p, i) => {
    const x =
      points.length === 1
        ? padLeft + chartW / 2
        : padLeft + (i / (points.length - 1)) * chartW;
    const y = padTop + chartH - (p.val / maxVal) * chartH;
    return { x, y, ...p };
  });

  const linePath =
    coords.length > 0
      ? coords.reduce(
          (acc, pt, i) => (i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`),
          "",
        )
      : "";

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current || points.length === 0) return;
    const rect = svgRef.current.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const relativeX = (clientX / rect.width) * vbWidth;

    let closestIdx = 0;
    let minDiff = Infinity;
    coords.forEach((c, idx) => {
      const diff = Math.abs(c.x - relativeX);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    setHoverIndex(closestIdx);
  };

  const activePoint = hoverIndex !== null ? coords[hoverIndex] : null;

  return (
    <Card className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-zinc-100">
        <div>
          <h2 className="text-sm font-semibold text-zinc-900">
            Average Response Latency
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            End-to-end response time with 3.0s target threshold
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs select-none">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            <span className="text-zinc-600 font-medium">Latency</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-0.5 w-3 border-t-2 border-dashed border-rose-500" />
            <span className="text-rose-600 font-medium">3.0s Goal</span>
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
              No latency data available for this time range.
            </p>
            <p className="text-[11px] text-zinc-400 mt-1">
              Recorded response times from API calls will appear here.
            </p>
          </div>
        ) : (
          <div className="relative w-full">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${vbWidth} ${vbHeight}`}
              className="w-full h-56 overflow-visible select-none"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setHoverIndex(null)}
            >
              {/* Horizontal grid lines and Y-axis labels */}
              {uniqueYTicks.map((val) => {
                const y = padTop + chartH - (val / maxVal) * chartH;
                return (
                  <g key={val}>
                    <line
                      x1={padLeft}
                      y1={y}
                      x2={vbWidth - padRight}
                      y2={y}
                      stroke="#f4f4f5"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={padLeft - 8}
                      y={y + 3}
                      textAnchor="end"
                      className="fill-zinc-400 text-[10px] font-mono select-none"
                    >
                      {val.toFixed(1)}s
                    </text>
                  </g>
                );
              })}

              {/* 3.0s Goal Line (Dashed Red) */}
              <line
                x1={padLeft}
                y1={yTarget}
                x2={vbWidth - padRight}
                y2={yTarget}
                stroke="#ef4444"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <text
                x={vbWidth - padRight}
                y={yTarget - 4}
                textAnchor="end"
                className="fill-rose-500 text-[9px] font-semibold select-none"
              >
                3.0s Target
              </text>

              {/* X-axis labels */}
              {coords.map((pt, i) => {
                const step = Math.ceil(coords.length / 6);
                if (i % step !== 0 && i !== coords.length - 1) return null;

                return (
                  <text
                    key={i}
                    x={pt.x}
                    y={vbHeight - 6}
                    textAnchor="middle"
                    className="fill-zinc-400 text-[10px] font-mono select-none"
                  >
                    {pt.label}
                  </text>
                );
              })}

              {/* Latency Curve (Emerald) */}
              <path
                d={linePath}
                fill="none"
                stroke="#059669"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Active Hover Guide and Point */}
              {activePoint && (
                <g>
                  {/* Vertical dashed line */}
                  <line
                    x1={activePoint.x}
                    y1={padTop}
                    x2={activePoint.x}
                    y2={padTop + chartH}
                    stroke="#a1a1aa"
                    strokeDasharray="2 2"
                  />

                  {/* Dot */}
                  <circle
                    cx={activePoint.x}
                    cy={activePoint.y}
                    r="4"
                    fill="#059669"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                </g>
              )}
            </svg>

            {/* Hover Tooltip Box */}
            {activePoint && (
              <div
                className="pointer-events-none absolute -top-2 rounded-xl border border-zinc-200/90 bg-white/95 px-3 py-2 text-xs shadow-md backdrop-blur-xs transition-all z-10"
                style={{
                  left: `${(activePoint.x / vbWidth) * 100}%`,
                  transform:
                    activePoint.x > vbWidth * 0.7
                      ? "translateX(-100%)"
                      : "translateX(8px)",
                }}
              >
                <p className="font-semibold text-zinc-900 border-b border-zinc-100 pb-1 mb-1.5">
                  {activePoint.label}
                </p>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-zinc-600">Latency:</span>
                  <span className="font-mono font-bold text-zinc-900">
                    {activePoint.val.toFixed(2)}s
                  </span>
                </div>
                <div className="mt-1 pt-1 border-t border-zinc-100/80 text-[11px]">
                  {activePoint.val <= 3.0 ? (
                    <span className="text-emerald-600 font-medium">
                      ✓ Within 3.0s target
                    </span>
                  ) : (
                    <span className="text-rose-600 font-medium">
                      ✕ Exceeds 3.0s target
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
