import type { Metadata } from "next";
import { ChevronRight, User } from "lucide-react";
import AccountSettingsCard from "@/app/ui/dashboard/settings/account-settings-card";

export const metadata: Metadata = {
  title: "Profile",
  description:
    "View and manage your personal Raygust account profile, display name, and workspace role.",
  openGraph: {
    title: "Profile | Raygust Dashboard",
    description:
      "View and manage your personal Raygust account profile, display name, and workspace role.",
  },
};

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs text-zinc-400 select-none">
        <User className="h-3.5 w-3.5 text-zinc-500" />
        <ChevronRight className="h-3 w-3 text-zinc-300" />
        <span className="text-zinc-500">Dashboard</span>
        <ChevronRight className="h-3 w-3 text-zinc-300" />
        <span className="rounded-md bg-zinc-100/90 px-2 py-0.5 font-medium text-zinc-800">
          Profile
        </span>
      </div>

      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
          Profile
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          View and manage your personal account details and display name.
        </p>
      </div>

      {/* Shared Account Profile Card */}
      <AccountSettingsCard />
    </div>
  );
}
