"use client";

import { useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import SettingsHeader, { type SettingsTab } from "./settings-header";
import GeneralSettingsCard from "./general-settings-card";
import AccountSettingsCard from "./account-settings-card";
import SecuritySettingsCard from "./security-settings-card";
import DangerZoneCard from "./danger-zone-card";
import type { WorkspaceSettingsResponse } from "@/lib/api/client";

interface SettingsViewProps {
  initialTab?: SettingsTab;
  initialSettings?: WorkspaceSettingsResponse | null;
}

export default function SettingsView({
  initialTab = "general",
  initialSettings,
}: SettingsViewProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentTabFromUrl = searchParams?.get("tab") as SettingsTab | null;
  const [activeTab, setActiveTab] = useState<SettingsTab>(
    currentTabFromUrl || initialTab,
  );

  const handleTabChange = (tab: SettingsTab) => {
    setActiveTab(tab);
    const params = new URLSearchParams(searchParams?.toString() ?? "");
    params.set("tab", tab);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="space-y-6">
      {/* Header with pill tabs */}
      <SettingsHeader activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Conditionally rendered active section */}
      {activeTab === "general" && (
        <GeneralSettingsCard
          initialWorkspaceName={initialSettings?.workspace_name}
          initialProvider={initialSettings?.primary_provider}
          initialTemperature={initialSettings?.temperature}
          initialTopK={initialSettings?.top_k}
        />
      )}

      {activeTab === "account" && <AccountSettingsCard />}

      {activeTab === "security" && (
        <div className="space-y-6">
          <SecuritySettingsCard />
          <DangerZoneCard />
        </div>
      )}
    </div>
  );
}
