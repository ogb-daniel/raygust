"use client";

import { useRouter } from "next/navigation";
import AuthLayout from "@/app/ui/auth/auth-layout";
import SignupStepVerify from "@/app/ui/auth/signup-step-verify";

interface VerifyEmailGateProps {
  email: string;
}

export default function VerifyEmailGate({ email }: VerifyEmailGateProps) {
  const router = useRouter();

  return (
    <AuthLayout altAction={{ label: "Sign out", href: "/api/auth/logout" }}>
      <SignupStepVerify
        email={email}
        onNext={() => {
          router.replace("/dashboard");
          router.refresh();
        }}
      />
    </AuthLayout>
  );
}
