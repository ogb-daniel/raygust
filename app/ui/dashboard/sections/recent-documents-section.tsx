import RecentDocuments from "@/app/ui/dashboard/recent-documents";
import {
  apiFetch,
  type DocumentResponse,
  type DocumentListResponse,
} from "@/lib/api/client";
import { Skeleton } from "@heroui/react";

export function RecentDocumentsSkeleton() {
  return (
    <div className="flex flex-col rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs">
      {/* Header Row Skeleton */}
      <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
        <div className="flex items-center gap-2.5">
          <Skeleton className="h-8 w-8 rounded-lg bg-zinc-100" />
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-32 rounded bg-zinc-100" />
            <Skeleton className="h-3 w-20 rounded bg-zinc-100" />
          </div>
        </div>
        <Skeleton className="h-4 w-16 rounded bg-zinc-100" />
      </div>

      {/* Row Skeletons */}
      <div className="divide-y divide-zinc-100 mt-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center justify-between py-3">
            <div className="flex items-center gap-2.5">
              <Skeleton className="h-5 w-8 rounded bg-zinc-100 shrink-0" />
              <div className="space-y-1">
                <Skeleton className="h-4 w-40 rounded bg-zinc-100" />
                <Skeleton className="h-3 w-24 rounded bg-zinc-100" />
              </div>
            </div>
            <Skeleton className="h-5 w-20 rounded-full bg-zinc-100" />
            <Skeleton className="h-4 w-14 rounded bg-zinc-100" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function RecentDocumentsSection() {
  let documents: DocumentResponse[] = [];

  try {
    const data = await apiFetch<DocumentListResponse | DocumentResponse[]>(
      "/api/v1/documents/",
    );

    if (Array.isArray(data)) {
      documents = data;
    } else if (data && Array.isArray((data as DocumentListResponse).documents)) {
      documents = (data as DocumentListResponse).documents;
    }
  } catch (error) {
    console.error("Error streaming recent documents:", error);
  }

  return <RecentDocuments documents={documents} />;
}

