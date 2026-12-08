"use server";

import { revalidatePath } from "next/cache";
import {
  apiFetch,
  type WorkspaceSettingsResponse,
  type WorkspaceSettingsUpdate,
  type UserProfileUpdate,
  type UserResponse,
  type ChangePasswordRequest,
  type ChangePasswordResponse,
  type PurgeVectorsResponse,
} from "@/lib/api/client";
import { setTokenCookie, removeTokenCookie } from "@/lib/auth/cookies";

export async function getWorkspaceSettingsAction(): Promise<WorkspaceSettingsResponse | null> {
  try {
    return await apiFetch<WorkspaceSettingsResponse>("/api/v1/settings", {
      method: "GET",
    });
  } catch (error) {
    console.error("Failed to fetch workspace settings:", error);
    return null;
  }
}

export async function updateWorkspaceSettingsAction(
  payload: WorkspaceSettingsUpdate,
): Promise<WorkspaceSettingsResponse> {
  const updated = await apiFetch<WorkspaceSettingsResponse>("/api/v1/settings", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
  revalidatePath("/dashboard/settings");
  return updated;
}

export async function updateUserProfileAction(
  payload: UserProfileUpdate,
): Promise<UserResponse> {
  const updated = await apiFetch<UserResponse>("/api/v1/users/me", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
  revalidatePath("/dashboard", "layout");
  revalidatePath("/dashboard/settings");
  revalidatePath("/dashboard/profile");
  return updated;
}

export async function changePasswordAction(
  payload: ChangePasswordRequest,
): Promise<ChangePasswordResponse> {
  const res = await apiFetch<ChangePasswordResponse>(
    "/api/v1/auth/change-password",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
  if (res.access_token) {
    await setTokenCookie(res.access_token);
  }
  return res;
}

export async function purgeVectorsAction(): Promise<PurgeVectorsResponse> {
  const res = await apiFetch<PurgeVectorsResponse>("/api/v1/documents/vectors", {
    method: "DELETE",
  });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/documents");
  revalidatePath("/dashboard/settings");
  return res;
}

export async function deleteAccountAction(): Promise<void> {
  await apiFetch<void>("/api/v1/users/me", {
    method: "DELETE",
  });
  await removeTokenCookie();
}
