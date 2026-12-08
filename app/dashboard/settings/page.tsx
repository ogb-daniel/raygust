import type { Metadata } from "next";
import SettingsView from "@/app/ui/dashboard/settings/settings-view";
import type { SettingsTab } from "@/app/ui/dashboard/settings/settings-header";
import { getWorkspaceSettingsAction } from "@/lib/settings/actions";

export const metadata: Metadata = {
  title: "Settings",
  description:
    "Manage workspace preferences, default model configuration, temperature, vector index purge, and account credentials.",
  openGraph: {
    title: "Settings | Raygust Dashboard",
    description:
      "Manage workspace preferences, default model configuration, temperature, vector index purge, and account credentials.",
  },
};

interface SettingsPageProps {
  searchParams?: Promise<{ tab?: string }>;
}

export default async function SettingsPage({ searchParams }: SettingsPageProps) {
  const [params, initialSettings] = await Promise.all([
    searchParams,
    getWorkspaceSettingsAction(),
  ]);
  const initialTab = (params?.tab as SettingsTab) || "general";

  return (
    <SettingsView initialTab={initialTab} initialSettings={initialSettings} />
  );
}
