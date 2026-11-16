import { Suspense } from "react";
import ApiKeysHeader from "@/app/ui/dashboard/api-keys/api-keys-header";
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
