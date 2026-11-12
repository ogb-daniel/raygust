import { Skeleton } from "@heroui/react";

export default function DocumentsTableSkeleton() {
  return (
    <div className="flex flex-col rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs space-y-4">
      {/* Top Search & Filter Bar Skeleton */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-zinc-100">
        <Skeleton className="h-9 w-full sm:w-72 rounded-xl bg-zinc-100" />
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton
              key={i}
              className="h-7 w-16 rounded-lg bg-zinc-100 shrink-0"
            />
          ))}
        </div>
      </div>

      {/* Table Header Skeleton */}
      <div className="hidden sm:grid grid-cols-12 gap-4 px-3 py-2 text-xs text-zinc-400">
        <div className="col-span-6">
          <Skeleton className="h-3 w-20 rounded bg-zinc-100" />
        </div>
        <div className="col-span-3">
          <Skeleton className="h-3 w-14 rounded bg-zinc-100" />
        </div>
        <div className="col-span-2">
          <Skeleton className="h-3 w-16 rounded bg-zinc-100" />
        </div>
        <div className="col-span-1 text-right">
          <Skeleton className="h-3 w-8 ml-auto rounded bg-zinc-100" />
        </div>
      </div>

      {/* Row Skeletons */}
      <div className="divide-y divide-zinc-100">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="flex flex-col sm:grid sm:grid-cols-12 items-start sm:items-center gap-3 py-3.5 px-3"
          >
            <div className="col-span-6 flex items-center gap-2.5 w-full">
              <Skeleton className="h-6 w-9 rounded-md bg-zinc-100 shrink-0" />
              <div className="space-y-1 w-full max-w-[200px]">
                <Skeleton className="h-4 w-full rounded bg-zinc-100" />
                <Skeleton className="h-3 w-24 rounded bg-zinc-100" />
              </div>
            </div>
            <div className="col-span-3">
              <Skeleton className="h-5 w-20 rounded-full bg-zinc-100" />
            </div>
            <div className="col-span-2">
              <Skeleton className="h-4 w-20 rounded bg-zinc-100" />
            </div>
            <div className="col-span-1 sm:text-right w-full sm:w-auto">
              <Skeleton className="h-7 w-7 rounded-lg bg-zinc-100 sm:ml-auto" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
