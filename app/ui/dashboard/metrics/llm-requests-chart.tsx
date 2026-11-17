"use client";

import { useState, useRef } from "react";
import { Card } from "@heroui/react";

export interface LLMRequestDataPoint {
  time: string;
  openai?: number;
  anthropic?: number;
}

interface LLMRequestsChartProps {
  data?: LLMRequestDataPoint[];
  isLoading?: boolean;
}

export default function LLMRequestsChart({
  data,
  isLoading = false,
}: LLMRequestsChartProps) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const points = data ?? [];
  const hasData = points.length > 0;

  // ViewBox dimensions
  const vbWidth = 500;
  const vbHeight = 220;
  const padLeft = 40;
  const padRight = 15;
  const padTop = 20;
  const padBottom = 30;

  const chartW = vbWidth - padLeft - padRight;
  const chartH = vbHeight - padTop - padBottom;

  // Compute maximum value for scaling
  const maxVal = Math.max(
    ...points.map((p) => Math.max(p.openai ?? 0, p.anthropic ?? 0)),
    10,
  );

  // Generate coordinates for each point
  const coords = points.map((p, i) => {
    const x =
      points.length === 1
        ? padLeft + chartW / 2
        : padLeft + (i / (points.length - 1)) * chartW;
    const yOpenai = padTop + chartH - ((p.openai ?? 0) / maxVal) * chartH;
    const yAnthropic = padTop + chartH - ((p.anthropic ?? 0) / maxVal) * chartH;
    return { x, yOpenai, yAnthropic, ...p };
  });

  const pathOpenai =
    coords.length > 0
      ? coords.reduce(
          (acc, pt, i) => (i === 0 ? `M ${pt.x} ${pt.yOpenai}` : `${acc} L ${pt.x} ${pt.yOpenai}`),
          "",
        )
      : "";

  const pathAnthropic =
    coords.length > 0
      ? coords.reduce(
          (acc, pt, i) =>
            i === 0 ? `M ${pt.x} ${pt.yAnthropic}` : `${acc} L ${pt.x} ${pt.yAnthropic}`,
          "",
        )
      : "";

  // Y-axis ticks
  const yTicks = [0, Math.round(maxVal / 2), maxVal];

  // Mouse move handler for interactive tooltip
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
            LLM Requests Over Time
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Request volume by provider (OpenAI vs. Anthropic)
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs select-none">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            <span className="text-zinc-600 font-medium">OpenAI</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-purple-600" />
            <span className="text-zinc-600 font-medium">Anthropic</span>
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
              No request data available for this time range.
            </p>
            <p className="text-[11px] text-zinc-400 mt-1">
              Requests made through the chat playground or API will be recorded here.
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
              {yTicks.map((val) => {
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
                      {val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val}
                    </text>
                  </g>
                );
              })}

              {/* X-axis labels */}
              {coords.map((pt, i) => {
                // Show at most 6 evenly spaced labels along the x-axis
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
                    {pt.time}
                  </text>
                );
              })}

              {/* Anthropic Path (Purple) */}
              <path
                d={pathAnthropic}
                fill="none"
                stroke="#9333ea"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* OpenAI Path (Blue) */}
              <path
                d={pathOpenai}
                fill="none"
                stroke="#2563eb"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Active Hover Guide and Points */}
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

                  {/* OpenAI Dot */}
                  <circle
                    cx={activePoint.x}
                    cy={activePoint.yOpenai}
                    r="4"
                    fill="#2563eb"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />

                  {/* Anthropic Dot */}
                  <circle
                    cx={activePoint.x}
                    cy={activePoint.yAnthropic}
                    r="4"
                    fill="#9333ea"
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
                  {activePoint.time}
                </p>
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-1.5 text-zinc-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                      OpenAI
                    </span>
                    <span className="font-mono font-medium text-zinc-900">
                      {(activePoint.openai ?? 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-1.5 text-zinc-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-purple-600" />
                      Anthropic
                    </span>
                    <span className="font-mono font-medium text-zinc-900">
                      {(activePoint.anthropic ?? 0).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
