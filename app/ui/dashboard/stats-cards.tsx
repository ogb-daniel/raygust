"use client";

import { Card } from "@heroui/react";
import { Files, MessageSquare, Key, Zap, Activity } from "lucide-react";

export interface DashboardStats {
  totalDocuments?: number;
  totalConversations?: number;
  activeApiKeys?: number;
  tokensUsed?: number | string;
}

interface StatsCardsProps {
  stats?: DashboardStats;
}

export default function StatsCards({ stats }: StatsCardsProps) {
  // Format token counts cleanly without fabricated values (default 0)
  const formatTokens = (tokens: number | string | undefined): string => {
    if (tokens === undefined || tokens === null) return "0";
    if (typeof tokens === "string") return tokens;
    if (tokens >= 1_000_000) {
      return `${(tokens / 1_000_000).toFixed(1)}M`;
    }
    if (tokens >= 1_000) {
      return `${(tokens / 1_000).toFixed(1)}k`;
    }
    return tokens.toString();
  };

  const cards = [
    {
      id: "documents",
      title: "Total Documents",
      value: stats?.totalDocuments ?? 0,
      caption: "Indexed & queryable files",
      badge: "Documents",
      badgeType: "standard",
      icon: Files,
    },
    {
      id: "conversations",
      title: "Total Conversations",
      value: stats?.totalConversations ?? 0,
      caption: "RAG chat sessions",
      badge: "Conversations",
      badgeType: "standard",
      icon: MessageSquare,
    },
    {
      id: "api-keys",
      title: "Active API Keys",
      value: stats?.activeApiKeys ?? 0,
      caption: "Production & developer keys",
      badge: "Active",
      badgeType: "status",
      icon: Key,
    },
    {
      id: "tokens",
      title: "Tokens Used This Month",
      value: formatTokens(stats?.tokensUsed),
      caption: "Monthly token consumption",
      badge: "Realtime",
      badgeType: "meter",
      icon: Zap,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <Card
            key={card.id}
            className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md"
          >
            {/* Top row: Icon container and Badge */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100/90 text-zinc-700 transition-all duration-200 group-hover:bg-accent/8 group-hover:text-accent">
                <Icon className="h-5 w-5 transition-transform duration-200 group-hover:scale-105" />
              </div>
              {/* 
              {card.badgeType === "standard" && (
                <span className="inline-flex items-center rounded-full border border-zinc-200/70 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600">
                  {card.badge}
                </span>
              )}

              {card.badgeType === "status" && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/70 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {card.badge}
                </span>
              )}

              {card.badgeType === "meter" && (
                <span className="inline-flex items-center gap-1 rounded-full border border-accent/20 bg-accent/8 px-2.5 py-0.5 text-[11px] font-medium text-accent">
                  <Activity className="h-3 w-3" />
                  {card.badge}
                </span>
              )} */}
            </div>

            {/* Metric Value */}
            <div className="mt-4">
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 tabular-nums">
                {card.value}
              </div>
              <p className="mt-1 text-sm font-medium text-zinc-500">
                {card.title}
              </p>
            </div>

            {/* Footer / Context Caption */}
            {/* <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-2.5 text-xs text-zinc-400">
              <span>{card.caption}</span>
            </div> */}
          </Card>
        );
      })}
    </div>
  );
}
