"use server";
import {
  apiFetch,
  ApiError,
  type UserCreate,
  type UserResponse,
  type TokenResponse,
  type VerifyEmailRequest,
  type VerifyEmailResponse,
  type ResendVerificationRequest,
  type ForgotPasswordRequest,
  type ResetPasswordRequest,
  type OAuthExchangeRequest,
  type WorkspaceInviteRequest,
  type WorkspaceInviteResponse,
  type StatusMessageResponse,
} from "@/lib/api/client";
import { setTokenCookie, removeTokenCookie } from "@/lib/auth/cookies";
import { redirect } from "next/navigation";
import { loginSchema, registerSchema } from "../validation/auth";

type ActionResult = {
  success: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  user?: UserResponse;
};

export async function registerAction(
  _prevState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const raw = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
    confirmPassword: formData.get("confirmPassword") as string,
  };
  const parsed = registerSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0]?.toString() ?? "unknown";
      if (!fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    return { success: false, fieldErrors };
  }
  const { email, password } = parsed.data;
  try {
    const user = await apiFetch<UserResponse>("/api/v1/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password } satisfies UserCreate),
    });

    const tokenRes = await apiFetch<TokenResponse>("/api/v1/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    await setTokenCookie(tokenRes.access_token);

    return { success: true, user };
  } catch (err) {
    if (err instanceof ApiError) {
      if (Array.isArray(err.detail)) {
        const fieldErrors: Record<string, string> = {};
        for (const e of err.detail) {
          const field = e.loc[e.loc.length - 1]?.toString() ?? "unknown";
          fieldErrors[field] = e.msg;
        }
        return { success: false, fieldErrors };
      }
      return { success: false, error: err.message };
    }
    return { success: false, error: "Something went wrong. Please try again." };
  }
}

export async function loginAction(
  _prevState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const raw = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };
  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0]?.toString() ?? "unknown";
      if (!fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    return { success: false, fieldErrors };
  }
  const { email, password } = parsed.data;
  try {
    const tokenRes = await apiFetch<TokenResponse>("/api/v1/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    await setTokenCookie(tokenRes.access_token);
    const user = await apiFetch<UserResponse>("/api/v1/users/me", {
      method: "GET",
    });
    return { success: true, user };
  } catch (err) {
    if (err instanceof ApiError) {
      return { success: false, error: err.message };
    }
    return { success: false, error: "Something went wrong. Please try again." };
  }
}

export async function logoutAction(): Promise<void> {
  try {
    await apiFetch<StatusMessageResponse>("/api/v1/auth/logout", {
      method: "POST",
    });
  } catch {
    // Ignore errors when revoking expired/invalid tokens
  }
  await removeTokenCookie();
  redirect("/login");
}

export async function verifyEmailAction(
  payload: VerifyEmailRequest,
): Promise<VerifyEmailResponse> {
  return apiFetch<VerifyEmailResponse>("/api/v1/auth/verify-email", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function resendVerificationAction(
  payload: ResendVerificationRequest,
): Promise<StatusMessageResponse> {
  return apiFetch<StatusMessageResponse>("/api/v1/auth/resend-verification", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function sendWorkspaceInvitesAction(
  payload: WorkspaceInviteRequest,
): Promise<WorkspaceInviteResponse> {
  return apiFetch<WorkspaceInviteResponse>("/api/v1/workspaces/invites", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function forgotPasswordAction(
  payload: ForgotPasswordRequest,
): Promise<StatusMessageResponse> {
  return apiFetch<StatusMessageResponse>("/api/v1/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function resetPasswordAction(
  payload: ResetPasswordRequest,
): Promise<StatusMessageResponse> {
  return apiFetch<StatusMessageResponse>("/api/v1/auth/reset-password", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function exchangeOAuthCodeAction(
  payload: OAuthExchangeRequest,
): Promise<{ user: UserResponse }> {
  const tokenRes = await apiFetch<TokenResponse>("/api/v1/auth/oauth/exchange", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  await setTokenCookie(tokenRes.access_token);
  const user = await apiFetch<UserResponse>("/api/v1/users/me", {
    method: "GET",
  });
  return { user };
}
