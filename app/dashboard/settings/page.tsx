import SettingsHeader from "@/app/ui/dashboard/settings/settings-header";
import GeneralSettingsCard from "@/app/ui/dashboard/settings/general-settings-card";
import AccountSettingsCard from "@/app/ui/dashboard/settings/account-settings-card";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      {/* Component 1: Settings Header & Tab Navigation */}
      <SettingsHeader />

      {/* Component 2: Workspace & Model Preferences Card */}
      <GeneralSettingsCard />

      {/* Component 3: Account & Security Card */}
      <AccountSettingsCard />
    </div>
  );
}
