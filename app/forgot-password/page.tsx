"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import AuthLayout from "@/app/ui/auth/auth-layout";
import AuthInput from "@/app/ui/auth/auth-input";
import { forgotPasswordAction } from "@/lib/auth/actions";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      toast.error("Please enter your email address.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await forgotPasswordAction({ email: trimmed });
      setSubmittedMessage(
        res.message ||
          "If an account exists for that email, we've sent password reset instructions.",
      );
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Unable to process password reset request.";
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
            Reset your password
          </h1>
          <p className="text-sm text-muted mt-2">
            Enter your account email and we&apos;ll send you a reset link.
          </p>
        </div>

        {submittedMessage ? (
          <div className="space-y-5 text-center">
            <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/80 px-4 py-3 text-sm text-emerald-800">
              {submittedMessage}
            </div>
            <Link
              href="/login"
              className="inline-block w-full py-2.5 px-4 rounded-(--radius-small) bg-accent text-accent-foreground font-medium text-sm hover:opacity-90 transition-opacity"
            >
              Return to Sign in
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <AuthInput
              label="Email"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              {isSubmitting ? "Sending reset link..." : "Send reset link"}
            </button>
          </form>
        )}
      </div>
    </AuthLayout>
  );
}
