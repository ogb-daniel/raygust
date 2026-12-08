"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { exchangeOAuthCodeAction } from "@/lib/auth/actions";
import { useAuthStore } from "@/lib/stores/auth";

function OAuthCallbackInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [error, setError] = useState<string | null>(null);
  const hasExchangedRef = useRef(false);

  useEffect(() => {
    const code = searchParams.get("oauth_code") ?? searchParams.get("code");
    const oauthError =
      searchParams.get("oauth_error") ?? searchParams.get("error");

    if (oauthError) {
      setError(oauthError);
      return;
    }

    if (!code) {
      setError("Missing OAuth authorization code.");
      return;
    }

    if (hasExchangedRef.current) return;
    hasExchangedRef.current = true;

    exchangeOAuthCodeAction({ code })
      .then(({ user }) => {
        setAuth(user);
        router.replace("/dashboard");
      })
      .catch((err: unknown) => {
        setError(
          err instanceof Error ? err.message : "OAuth sign-in failed.",
        );
      });
  }, [searchParams, router, setAuth]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F3F4F6] p-6">
        <div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-xs space-y-4">
          <h1 className="text-lg font-semibold text-zinc-900">
            Authentication failed
          </h1>
          <p className="text-sm text-zinc-500">{error}</p>
          <a
            href="/login"
            className="inline-block w-full rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
          >
            Back to Sign in
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F3F4F6] p-6">
      <div className="flex flex-col items-center gap-3 text-zinc-600">
        <Loader2 className="h-6 w-6 animate-spin text-accent" />
        <p className="text-sm font-medium">Completing sign-in...</p>
      </div>
    </div>
  );
}

export default function OAuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F3F4F6]">
          <Loader2 className="h-6 w-6 animate-spin text-accent" />
        </div>
      }
    >
      <OAuthCallbackInner />
    </Suspense>
  );
}
