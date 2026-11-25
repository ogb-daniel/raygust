import { Suspense } from "react";
import type { Metadata } from "next";
import ApiKeysHeader from "@/app/ui/dashboard/api-keys/api-keys-header";

export const metadata: Metadata = {
  title: "API Keys",
  description:
    "Create, inspect, and revoke programmatic secret API keys for backend servers, CLI tools, and SDK integrations.",
  openGraph: {
    title: "API Keys | Raygust Dashboard",
    description:
      "Create, inspect, and revoke programmatic secret API keys for backend servers, CLI tools, and SDK integrations.",
  },
};
import ApiKeysTableSection from "@/app/ui/dashboard/sections/api-keys-table-section";
import ApiKeysTableSkeleton from "@/app/ui/dashboard/api-keys/api-keys-table-skeleton";

export default function ApiKeysPage() {
  return (
    <div className="space-y-6">
      {/* Component 1: Header & Create Key Modal */}
      <ApiKeysHeader />

      {/* Component 2 & 3: Streamed API Keys Table */}
      <Suspense fallback={<ApiKeysTableSkeleton />}>
        <ApiKeysTableSection />
      </Suspense>
    </div>
  );
}
