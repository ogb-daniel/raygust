import { Skeleton } from "@heroui/react";

export default function ApiKeysTableSkeleton() {
  return (
    <div className="flex flex-col rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs space-y-4">
      {/* Top Search Bar Skeleton */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-zinc-100">
        <Skeleton className="h-9 w-full sm:w-72 rounded-xl bg-zinc-100" />
        <Skeleton className="h-4 w-20 rounded bg-zinc-100" />
      </div>

      {/* Table Header Skeleton */}
      <div className="hidden sm:grid grid-cols-12 gap-4 px-3 py-2 text-xs text-zinc-400">
        <div className="col-span-5">
          <Skeleton className="h-3 w-20 rounded bg-zinc-100" />
        </div>
        <div className="col-span-4">
          <Skeleton className="h-3 w-24 rounded bg-zinc-100" />
        </div>
        <div className="col-span-2">
          <Skeleton className="h-3 w-14 rounded bg-zinc-100" />
        </div>
        <div className="col-span-1 text-right">
          <Skeleton className="h-3 w-12 ml-auto rounded bg-zinc-100" />
        </div>
      </div>

      {/* Row Skeletons */}
      <div className="divide-y divide-zinc-100">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="flex flex-col sm:grid sm:grid-cols-12 items-start sm:items-center gap-3 py-3.5 px-3"
          >
            <div className="col-span-5 flex items-center gap-3 w-full">
              <Skeleton className="h-8 w-8 rounded-lg bg-zinc-100 shrink-0" />
              <div className="space-y-1 w-full max-w-44">
                <Skeleton className="h-4 w-full rounded bg-zinc-100" />
              </div>
            </div>
            <div className="col-span-4">
              <Skeleton className="h-6 w-36 rounded-md bg-zinc-100" />
            </div>
            <div className="col-span-2">
              <Skeleton className="h-5 w-16 rounded-full bg-zinc-100" />
            </div>
            <div className="col-span-1 sm:text-right w-full sm:w-auto">
              <Skeleton className="h-8 w-8 rounded-lg bg-zinc-100 sm:ml-auto" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
