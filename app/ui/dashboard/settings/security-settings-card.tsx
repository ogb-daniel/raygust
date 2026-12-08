"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { changePasswordAction } from "@/lib/settings/actions";

export default function SecuritySettingsCard() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentPassword) {
      toast.error("Please enter your current password.");
      return;
    }
    if (newPassword.length < 8) {
      toast.error("New password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }

    setIsUpdating(true);
    try {
      await changePasswordAction({
        current_password: currentPassword,
        new_password: newPassword,
      });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to update password.";
      toast.error(msg);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <form
      onSubmit={handlePasswordUpdate}
      className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs space-y-6"
    >
      {/* Section Header */}
      <div className="border-b border-zinc-100 pb-4">
        <h2 className="text-base font-semibold text-zinc-900">
          Password & Authentication
        </h2>
        <p className="text-xs text-zinc-500 mt-0.5">
          Ensure your account is protected with a secure password.
        </p>
      </div>

      <div className="space-y-4 text-xs max-w-md">
        <div className="space-y-1.5">
          <label
            htmlFor="current-password"
            className="block text-xs font-medium text-zinc-700"
          >
            Current Password
          </label>
          <input
            id="current-password"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-xs text-zinc-900 focus:border-zinc-400 focus:bg-white focus:outline-hidden transition-all shadow-2xs"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="new-password"
            className="block text-xs font-medium text-zinc-700"
          >
            New Password
          </label>
          <input
            id="new-password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="At least 8 characters"
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-xs text-zinc-900 focus:border-zinc-400 focus:bg-white focus:outline-hidden transition-all shadow-2xs"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="confirm-password"
            className="block text-xs font-medium text-zinc-700"
          >
            Confirm New Password
          </label>
          <input
            id="confirm-password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Repeat new password"
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-3 py-2 text-xs text-zinc-900 focus:border-zinc-400 focus:bg-white focus:outline-hidden transition-all shadow-2xs"
          />
        </div>
      </div>

      <div className="border-t border-zinc-100 pt-4 flex justify-end">
        <Button
          type="submit"
          isDisabled={isUpdating || !currentPassword || !newPassword}
          className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-5 py-2 text-xs font-semibold text-white hover:bg-zinc-800 transition-all shadow-xs disabled:opacity-40"
        >
          {isUpdating ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Updating...</span>
            </>
          ) : (
            <span>Update Password</span>
          )}
        </Button>
      </div>
    </form>
  );
}
