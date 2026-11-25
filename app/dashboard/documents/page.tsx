import { Suspense } from "react";
import type { Metadata } from "next";
import DocumentsHeader from "@/app/ui/dashboard/documents/documents-header";

export const metadata: Metadata = {
  title: "Documents",
  description:
    "Upload, inspect, and manage knowledge base documents. View chunk counts, vector indexing status, and storage utilization.",
  openGraph: {
    title: "Documents | Raygust Dashboard",
    description:
      "Upload, inspect, and manage knowledge base documents. View chunk counts, vector indexing status, and storage utilization.",
  },
};
import DocumentsTableSection from "@/app/ui/dashboard/sections/documents-table-section";
import DocumentsTableSkeleton from "@/app/ui/dashboard/documents/documents-table-skeleton";

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      {/* Component 1: Documents Header & Upload Modal */}
      <DocumentsHeader />

      {/* Component 2: Streamed Documents Table */}
      <Suspense fallback={<DocumentsTableSkeleton />}>
        <DocumentsTableSection />
      </Suspense>
    </div>
  );
}
