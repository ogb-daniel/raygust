"use client";

import { Settings, ChevronRight } from "lucide-react";

export type SettingsTab = "general" | "account" | "security";

interface SettingsHeaderProps {
  activeTab?: SettingsTab;
  onTabChange?: (tab: SettingsTab) => void;
}

const TABS: { id: SettingsTab; label: string }[] = [
  { id: "general", label: "General" },
  { id: "account", label: "Account" },
  { id: "security", label: "Security" },
];

export default function SettingsHeader({
  activeTab = "general",
  onTabChange,
}: SettingsHeaderProps) {
  return (
    <div className="space-y-4">
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs text-zinc-400 select-none">
        <Settings className="h-3.5 w-3.5 text-zinc-500" />
        <ChevronRight className="h-3 w-3 text-zinc-300" />
        <span className="text-zinc-500">Dashboard</span>
        <ChevronRight className="h-3 w-3 text-zinc-300" />
        <span className="rounded-md bg-zinc-100/90 px-2 py-0.5 font-medium text-zinc-800">
          Settings
        </span>
      </div>

      {/* Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
            Settings
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Manage your workspace preferences, default model configuration, and account details.
          </p>
        </div>

        {/* Section Tabs */}
        <div className="inline-flex items-center gap-1 self-start sm:self-auto rounded-xl border border-zinc-200/80 bg-zinc-100/70 p-1 text-xs shadow-2xs select-none">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange?.(tab.id)}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 font-medium transition-all ${
                  isActive
                    ? "bg-white text-zinc-900 shadow-2xs font-semibold"
                    : "text-zinc-500 hover:text-zinc-800 hover:bg-zinc-200/50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
