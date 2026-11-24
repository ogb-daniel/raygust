import SettingsView from "@/app/ui/dashboard/settings/settings-view";
import type { SettingsTab } from "@/app/ui/dashboard/settings/settings-header";

interface SettingsPageProps {
  searchParams?: Promise<{ tab?: string }>;
}

export default async function SettingsPage({ searchParams }: SettingsPageProps) {
  const params = await searchParams;
  const initialTab = (params?.tab as SettingsTab) || "general";

  return <SettingsView initialTab={initialTab} />;
}
