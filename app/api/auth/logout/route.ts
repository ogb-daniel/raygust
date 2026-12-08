import { NextResponse } from "next/server";
import { TOKEN_KEY } from "@/lib/auth/constants";
import { getTokenCookie } from "@/lib/auth/cookies";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function GET(request: Request) {
  const token = await getTokenCookie();

  if (token) {
    try {
      await fetch(`${API_BASE}/api/v1/auth/logout`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch {
      // Proceed with local cookie cleanup even if backend logout fails
    }
  }

  const url = new URL("/login", request.url);
  url.searchParams.set("session_expired", "true");
  url.searchParams.set("callbackUrl", "/dashboard");

  const response = NextResponse.redirect(url);
  response.cookies.delete(TOKEN_KEY);

  return response;
}
