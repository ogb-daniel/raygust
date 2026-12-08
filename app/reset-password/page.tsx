"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import AuthLayout from "@/app/ui/auth/auth-layout";
import AuthInput from "@/app/ui/auth/auth-input";
import { resetPasswordAction } from "@/lib/auth/actions";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token) {
      toast.error("Missing or invalid password reset token.");
      return;
    }
    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    try {
      await resetPasswordAction({ token, new_password: newPassword });
      router.replace("/login");
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Failed to reset password. Your link may have expired.";
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout altAction={{ label: "Sign in", href: "/login" }}>
      <div>
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-foreground">
            Choose a new password
          </h1>
          <p className="text-sm text-muted mt-2">
            Enter a new password for your Raygust account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <AuthInput
            label="New Password"
            name="newPassword"
            type="password"
            placeholder="At least 8 characters"
            required
            autoComplete="new-password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <AuthInput
            label="Confirm New Password"
            name="confirmPassword"
            type="password"
            placeholder="Repeat new password"
            required
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 rounded-(--radius-small)
              bg-accent text-accent-foreground font-medium text-sm
              hover:opacity-90 transition-opacity
              disabled:opacity-50 disabled:cursor-not-allowed
              cursor-pointer"
          >
            {isSubmitting ? "Resetting password..." : "Reset password"}
          </button>
        </form>
      </div>
    </AuthLayout>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordForm />
    </Suspense>
  );
}
