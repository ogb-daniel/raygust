import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { apiFetch, type UserResponse } from "@/lib/api/client";
import VerifyEmailGate from "@/app/ui/auth/verify-email-gate";

export const metadata: Metadata = {
  title: "Verify Email | Raygust",
  description: "Verify your email address to access your Raygust workspace.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function VerifyEmailPage() {
  let user: UserResponse;

  try {
    user = await apiFetch<UserResponse>("/api/v1/users/me", {
      method: "GET",
    });
  } catch {
    redirect("/login");
  }

  if (user.is_email_verified) {
    redirect("/dashboard");
  }

  return <VerifyEmailGate email={user.email} />;
}
