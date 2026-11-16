"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Key, ChevronRight, Plus } from "lucide-react";
import CreateApiKeyModal from "./create-api-key-modal";
import type { APIKeyResponse } from "@/lib/api/client";

interface ApiKeysHeaderProps {
  totalCount?: number;
  onKeyCreated?: (key: APIKeyResponse) => void;
}

export default function ApiKeysHeader({
  totalCount,
  onKeyCreated,
}: ApiKeysHeaderProps) {
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  return (
    <div className="space-y-4">
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs text-zinc-400 select-none">
        <Key className="h-3.5 w-3.5 text-zinc-500" />
        <ChevronRight className="h-3 w-3 text-zinc-300" />
        <span className="text-zinc-500">Dashboard</span>
        <ChevronRight className="h-3 w-3 text-zinc-300" />
        <span className="rounded-md bg-zinc-100/90 px-2 py-0.5 font-medium text-zinc-800">
          API Keys
        </span>
      </div>

      {/* Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
              API Keys
            </h1>
            {typeof totalCount === "number" && (
              <span className="inline-flex items-center rounded-full border border-zinc-200/80 bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold text-zinc-700 tabular-nums">
                {totalCount} {totalCount === 1 ? "key" : "keys"}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-zinc-500">
            Create and manage secret keys to authenticate with the Raygust API and SDK.
          </p>
        </div>

        {/* Create Key Button */}
        <Button
          variant="outline"
          onPress={() => setIsCreateOpen(true)}
          className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-zinc-900 bg-zinc-900 px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-zinc-800 transition-all active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          <span>Create Key</span>
        </Button>
      </div>

      {/* Create API Key Modal */}
      <CreateApiKeyModal
        isOpen={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onSuccess={onKeyCreated}
      />
    </div>
  );
}
