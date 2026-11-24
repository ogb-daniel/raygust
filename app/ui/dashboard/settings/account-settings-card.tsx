"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Loader2 } from "lucide-react";
import { useAuthStore } from "@/lib/stores/auth";
import { toast } from "sonner";

export default function AccountSettingsCard() {
  const user = useAuthStore((state) => state.user);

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
      // Simulate password update
      await new Promise((resolve) => setTimeout(resolve, 600));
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
    <div className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs space-y-6">
      {/* Section Header */}
      <div className="border-b border-zinc-100 pb-4">
        <h2 className="text-base font-semibold text-zinc-900">
          Account & Security
        </h2>
        <p className="text-xs text-zinc-500 mt-0.5">
          Manage your account email address and update your password.
        </p>
      </div>

      <div className="space-y-6 text-xs">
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

        {/* Change Password Sub-form */}
        <form onSubmit={handlePasswordUpdate} className="space-y-4 pt-2 border-t border-zinc-100">
          <div>
            <h3 className="text-xs font-semibold text-zinc-800">
              Change Password
            </h3>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Ensure your account uses a secure password of at least 8 characters.
            </p>
          </div>

          <div className="space-y-3 max-w-md">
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

          <div className="pt-2">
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
      </div>
    </div>
  );
}
