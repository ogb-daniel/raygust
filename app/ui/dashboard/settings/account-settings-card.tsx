"use client";

import { useState, useEffect } from "react";
import { Button } from "@heroui/react";
import { Loader2 } from "lucide-react";
import { useAuthStore } from "@/lib/stores/auth";
import { toast } from "sonner";
import { updateUserProfileAction } from "@/lib/settings/actions";

export default function AccountSettingsCard() {
  const user = useAuthStore((state) => state.user);
  const setAuth = useAuthStore((state) => state.setAuth);

  const fallbackName = user?.email
    ? user.email
        .split("@")[0]
        .replace(/[\._-]/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase())
    : "";

  const [displayName, setDisplayName] = useState(
    user?.display_name ?? fallbackName,
  );
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user?.display_name) {
      setDisplayName(user.display_name);
    }
  }, [user?.display_name]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = displayName.trim();
    if (!trimmed) {
      toast.error("Display name cannot be empty.");
      return;
    }
    setIsSaving(true);
    try {
      const updated = await updateUserProfileAction({ display_name: trimmed });
      setAuth(updated);
      setDisplayName(updated.display_name ?? trimmed);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to update profile.";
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
          Account Profile
        </h2>
        <p className="text-xs text-zinc-500 mt-0.5">
          Personal profile information and account details.
        </p>
      </div>

      <div className="space-y-4 text-xs">
        {/* Display Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="display-name"
            className="block text-xs font-semibold text-zinc-800"
          >
            Display Name
          </label>
          <input
            id="display-name"
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Your name"
            className="w-full max-w-md rounded-xl border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-xs text-zinc-900 focus:border-zinc-400 focus:bg-white focus:outline-hidden transition-all shadow-2xs"
          />
        </div>

        {/* Email Address */}
        <div className="space-y-1.5">
          <label
            htmlFor="account-email"
            className="block text-xs font-semibold text-zinc-800"
          >
            Email Address
          </label>
          <input
            id="account-email"
            type="email"
            value={user?.email ?? ""}
            disabled
            className="w-full max-w-md rounded-xl border border-zinc-200 bg-zinc-100/70 px-3 py-2 text-xs text-zinc-600 cursor-not-allowed select-all"
          />
          <p className="text-[11px] text-zinc-400">
            Your login email is managed by your account administrator.
          </p>
        </div>

        {/* User ID / Role */}
        <div className="space-y-1.5">
          <span className="block text-xs font-semibold text-zinc-800">
            Account Role
          </span>
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/70 bg-zinc-50 px-2.5 py-1 text-xs text-zinc-700 font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>{user?.role ?? "Workspace Owner"}</span>
          </div>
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
            <span>Save Profile</span>
          )}
        </Button>
      </div>
    </form>
  );
}
