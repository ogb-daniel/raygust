"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { updateWorkspaceSettingsAction } from "@/lib/settings/actions";

interface GeneralSettingsCardProps {
  initialWorkspaceName?: string;
  initialProvider?: "openai" | "anthropic";
  initialTemperature?: number;
  initialTopK?: number;
}

export default function GeneralSettingsCard({
  initialWorkspaceName = "Raygust Workspace",
  initialProvider = "openai",
  initialTemperature = 0.2,
  initialTopK = 5,
}: GeneralSettingsCardProps) {
  const [workspaceName, setWorkspaceName] = useState(initialWorkspaceName);
  const [provider, setProvider] = useState<"openai" | "anthropic">(initialProvider);
  const [temperature, setTemperature] = useState(initialTemperature);
  const [topK, setTopK] = useState(initialTopK);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const updated = await updateWorkspaceSettingsAction({
        workspace_name: workspaceName.trim() || "Raygust Workspace",
        primary_provider: provider,
        temperature,
        top_k: topK,
      });
      setWorkspaceName(updated.workspace_name);
      setProvider(updated.primary_provider);
      setTemperature(updated.temperature);
      setTopK(updated.top_k);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to save settings.";
      toast.error(msg);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs space-y-6"
    >
      {/* Section Header */}
      <div className="border-b border-zinc-100 pb-4">
        <h2 className="text-base font-semibold text-zinc-900">
          Workspace & Model Preferences
        </h2>
        <p className="text-xs text-zinc-500 mt-0.5">
          Configure default AI routing, inference temperature, and document retrieval chunk parameters.
        </p>
      </div>

      <div className="space-y-4 text-xs">
        {/* Workspace Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="workspace-name"
            className="block text-xs font-semibold text-zinc-800"
          >
            Workspace Name
          </label>
          <input
            id="workspace-name"
            type="text"
            value={workspaceName}
            onChange={(e) => setWorkspaceName(e.target.value)}
            className="w-full max-w-md rounded-xl border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-hidden transition-all shadow-2xs"
          />
        </div>

        {/* Primary LLM Router */}
        <div className="space-y-1.5">
          <label
            htmlFor="llm-provider"
            className="block text-xs font-semibold text-zinc-800"
          >
            Primary Model Provider
          </label>
          <select
            id="llm-provider"
            value={provider}
            onChange={(e) =>
              setProvider(e.target.value as "openai" | "anthropic")
            }
            className="w-full max-w-md rounded-xl border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-xs text-zinc-900 focus:border-zinc-400 focus:bg-white focus:outline-hidden transition-all shadow-2xs"
          >
            <option value="openai">OpenAI (GPT-4o / GPT-4o-mini with Anthropic fallback)</option>
            <option value="anthropic">Anthropic (Claude 3.5 Sonnet with OpenAI fallback)</option>
          </select>
          <p className="text-[11px] text-zinc-400">
            If the primary provider experiences rate limits or downtime, queries automatically route to the fallback model.
          </p>
        </div>

        {/* Temperature */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between max-w-md">
            <label
              htmlFor="temperature"
              className="block text-xs font-semibold text-zinc-800"
            >
              Default Temperature
            </label>
            <span className="font-mono text-xs font-semibold text-zinc-700">
              {temperature}
            </span>
          </div>
          <input
            id="temperature"
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={temperature}
            onChange={(e) => setTemperature(parseFloat(e.target.value))}
            className="w-full max-w-md accent-zinc-900 cursor-pointer"
          />
          <p className="text-[11px] text-zinc-400 max-w-md">
            Lower values (0.0 - 0.3) deliver precise, strictly grounded answers based on your documents.
          </p>
        </div>

        {/* Retrieval Top K */}
        <div className="space-y-1.5">
          <label
            htmlFor="top-k"
            className="block text-xs font-semibold text-zinc-800"
          >
            Context Retrieval Chunks (`top_k`)
          </label>
          <select
            id="top-k"
            value={topK}
            onChange={(e) => setTopK(parseInt(e.target.value, 10))}
            className="w-full max-w-md rounded-xl border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-xs text-zinc-900 focus:border-zinc-400 focus:bg-white focus:outline-hidden transition-all shadow-2xs"
          >
            <option value={3}>3 chunks (Faster, concise context)</option>
            <option value={5}>5 chunks (Recommended balance)</option>
            <option value={8}>8 chunks (Comprehensive deep retrieval)</option>
          </select>
        </div>
      </div>

      {/* Save Button */}
      <div className="border-t border-zinc-100 pt-4 flex justify-end">
        <Button
          type="submit"
          isDisabled={isSaving}
          className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-5 py-2 text-xs font-semibold text-white hover:bg-zinc-800 transition-all shadow-xs disabled:opacity-40"
        >
          {isSaving ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <span>Save Preferences</span>
          )}
        </Button>
      </div>
    </form>
  );
}
