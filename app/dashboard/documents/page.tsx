import { apiFetch, type DocumentListResponse, type DocumentResponse } from "@/lib/api/client";
import DocumentsHeader from "@/app/ui/dashboard/documents/documents-header";

export default async function DocumentsPage() {
  let totalCount = 0;

  try {
    const data = await apiFetch<DocumentListResponse | DocumentResponse[]>(
      "/api/v1/documents/",
    );
    if (data) {
      if (Array.isArray(data)) {
        totalCount = data.length;
      } else if (typeof data.total === "number") {
        totalCount = data.total;
      } else if (Array.isArray(data.documents)) {
        totalCount = data.documents.length;
      }
    }
  } catch (error) {
    console.error("Error fetching document count:", error);
  }

  return (
    <div className="space-y-6">
      {/* Component 1: Documents Header & Upload Modal */}
      <DocumentsHeader totalCount={totalCount} />

      {/* Component 2 Placeholder (Upcoming: Documents Table, Filtering & Delete Confirmation) */}
      <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/50 p-12 text-center">
        <p className="text-sm font-medium text-zinc-500">
          Documents Table & Status Polling (Upcoming — Component 2)
        </p>
        <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto">
          Interactive table with live chunk counts, status badges, deletion modals, and real-time polling.
        </p>
      </div>
    </div>
  );
}
