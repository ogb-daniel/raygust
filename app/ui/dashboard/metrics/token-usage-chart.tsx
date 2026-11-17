"use client";

import { useState } from "react";
import { Card } from "@heroui/react";

export interface TokenUsageDataPoint {
  date?: string;
  time?: string;
  input_tokens?: number;
  output_tokens?: number;
  inputTokens?: number;
  outputTokens?: number;
}

interface TokenUsageChartProps {
  data?: TokenUsageDataPoint[];
  isLoading?: boolean;
}

export default function TokenUsageChart({
  data,
  isLoading = false,
}: TokenUsageChartProps) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const rawPoints = data ?? [];
  const points = rawPoints.map((p) => {
    const label = p.date ?? p.time ?? "";
    const input = p.input_tokens ?? p.inputTokens ?? 0;
    const output = p.output_tokens ?? p.outputTokens ?? 0;
    const total = input + output;
    return { label, input, output, total };
  });

  const hasData = points.length > 0;

  // ViewBox dimensions (matching LLMRequestsChart)
  const vbWidth = 500;
  const vbHeight = 220;
  const padLeft = 45;
  const padRight = 15;
  const padTop = 20;
  const padBottom = 30;

  const chartW = vbWidth - padLeft - padRight;
  const chartH = vbHeight - padTop - padBottom;

  const maxTotal = Math.max(...points.map((p) => p.total), 100);

  // Y-axis ticks
  const yTicks = [0, Math.round(maxTotal / 2), maxTotal];

  const formatCompact = (num: number): string => {
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
    if (num >= 1_000) return `${(num / 1_000).toFixed(0)}k`;
    return num.toString();
  };

  const slotW = points.length > 0 ? chartW / points.length : chartW;
  const barW = Math.min(Math.max(slotW * 0.55, 8), 24);

  const activePoint = hoverIndex !== null ? points[hoverIndex] : null;

  return (
    <Card className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-zinc-100">
        <div>
          <h2 className="text-sm font-semibold text-zinc-900">
            Token Usage
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Input vs. output tokens consumed
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs select-none">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-zinc-300 border border-zinc-400/40" />
            <span className="text-zinc-600 font-medium">Input Tokens</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-zinc-900" />
            <span className="text-zinc-600 font-medium">Output Tokens</span>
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
              No token usage data available for this time range.
            </p>
            <p className="text-[11px] text-zinc-400 mt-1">
              Token consumption from chat queries will be charted here.
            </p>
          </div>
        ) : (
          <div className="relative w-full">
            <svg
              viewBox={`0 0 ${vbWidth} ${vbHeight}`}
              className="w-full h-56 overflow-visible select-none"
              onMouseLeave={() => setHoverIndex(null)}
            >
              {/* Horizontal grid lines and Y-axis labels */}
              {yTicks.map((val) => {
                const y = padTop + chartH - (val / maxTotal) * chartH;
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
                      {formatCompact(val)}
                    </text>
                  </g>
                );
              })}

              {/* Stacked Bars */}
              {points.map((p, i) => {
                const x = padLeft + i * slotW + (slotW - barW) / 2;
                const hInput = (p.input / maxTotal) * chartH;
                const hOutput = (p.output / maxTotal) * chartH;

                const yInput = padTop + chartH - hInput;
                const yOutput = yInput - hOutput;

                const isHovered = hoverIndex === i;

                return (
                  <g
                    key={i}
                    onMouseEnter={() => setHoverIndex(i)}
                    className="cursor-pointer"
                  >
                    {/* Invisible full-height hit area for easy hover */}
                    <rect
                      x={padLeft + i * slotW}
                      y={padTop}
                      width={slotW}
                      height={chartH}
                      fill="transparent"
                    />

                    {/* Input Tokens Bar (Bottom, light zinc) */}
                    {hInput > 0 && (
                      <rect
                        x={x}
                        y={yInput}
                        width={barW}
                        height={hInput}
                        className={`transition-opacity ${
                          isHovered ? "opacity-100" : "opacity-90"
                        }`}
                        fill="#d4d4d8"
                        rx={hOutput > 0 ? 0 : 3}
                      />
                    )}

                    {/* Output Tokens Bar (Top, dark zinc) */}
                    {hOutput > 0 && (
                      <rect
                        x={x}
                        y={yOutput}
                        width={barW}
                        height={hOutput}
                        className={`transition-opacity ${
                          isHovered ? "opacity-100" : "opacity-90"
                        }`}
                        fill="#18181b"
                        rx={3}
                      />
                    )}

                    {/* X-axis label */}
                    {(points.length <= 8 || i % Math.ceil(points.length / 6) === 0) && (
                      <text
                        x={x + barW / 2}
                        y={vbHeight - 6}
                        textAnchor="middle"
                        className="fill-zinc-400 text-[10px] font-mono select-none"
                      >
                        {p.label}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Hover Tooltip Box */}
            {activePoint && hoverIndex !== null && (
              <div
                className="pointer-events-none absolute -top-2 rounded-xl border border-zinc-200/90 bg-white/95 px-3 py-2 text-xs shadow-md backdrop-blur-xs transition-all z-10"
                style={{
                  left: `${((padLeft + hoverIndex * slotW + slotW / 2) / vbWidth) * 100}%`,
                  transform:
                    hoverIndex > points.length * 0.7
                      ? "translateX(-100%)"
                      : "translateX(8px)",
                }}
              >
                <p className="font-semibold text-zinc-900 border-b border-zinc-100 pb-1 mb-1.5">
                  {activePoint.label}
                </p>
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-1.5 text-zinc-600">
                      <span className="h-1.5 w-1.5 rounded-xs bg-zinc-300" />
                      Input
                    </span>
                    <span className="font-mono font-medium text-zinc-900">
                      {activePoint.input.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-1.5 text-zinc-600">
                      <span className="h-1.5 w-1.5 rounded-xs bg-zinc-900" />
                      Output
                    </span>
                    <span className="font-mono font-medium text-zinc-900">
                      {activePoint.output.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-zinc-100 pt-1 font-semibold">
                    <span className="text-zinc-700">Total</span>
                    <span className="font-mono text-zinc-900">
                      {activePoint.total.toLocaleString()}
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
