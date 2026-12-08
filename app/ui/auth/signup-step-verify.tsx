"use client";
import { useState } from "react";
import { toast } from "sonner";
import OtpInput from "./otp-input";
import {
  verifyEmailAction,
  resendVerificationAction,
} from "@/lib/auth/actions";

interface SignupStepVerifyProps {
  email: string;
  onNext: () => void;
}

export default function SignupStepVerify({
  email,
  onNext,
}: SignupStepVerifyProps) {
  const [code, setCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resentMessage, setResentMessage] = useState<string | null>(null);

  const handleResend = async () => {
    if (!email || isResending) return;
    setIsResending(true);
    setResentMessage(null);
    try {
      const res = await resendVerificationAction({ email });
      setResentMessage(res.message || "A new verification code has been sent.");
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to resend verification code.";
      toast.error(msg);
    } finally {
      setIsResending(false);
    }
  };

  const handleVerify = async () => {
    if (!code || code.trim().length < 6) {
      toast.error("Please enter the 6-digit verification code sent to your email.");
      return;
    }
    setIsVerifying(true);
    try {
      const res = await verifyEmailAction({ email, code: code.trim() });
      if (res.verified) {
        onNext();
      } else {
        toast.error(res.message || "Verification failed. Please check your code.");
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Invalid or expired verification code.";
      toast.error(msg);
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-foreground">
          Verify your email
        </h1>
        <p className="text-sm text-muted mt-2">
          We sent a code to{" "}
          <span className="font-medium text-foreground">
            {email || "your email"}
          </span>
        </p>
      </div>
      <div className="mb-6">
        <OtpInput length={6} onChange={setCode} onComplete={setCode} />
      </div>
      {resentMessage && (
        <p className="text-xs text-center text-emerald-600 mb-3">
          {resentMessage}
        </p>
      )}
      <p className="text-sm text-center text-muted mb-6">
        Didn&apos;t get a code?{" "}
        <button
          type="button"
          onClick={handleResend}
          disabled={isResending}
          className="font-medium text-accent underline underline-offset-2 cursor-pointer bg-transparent border-none disabled:opacity-50"
        >
          {isResending ? "Resending..." : "Click to resend"}
        </button>
      </p>
      <button
        type="button"
        onClick={handleVerify}
        disabled={isVerifying}
        className="w-full py-2.5 px-4 rounded-(--radius-small)
          bg-accent text-accent-foreground font-medium text-sm
          hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
      >
        {isVerifying ? "Verifying..." : "Continue"}
      </button>
    </div>
  );
}
