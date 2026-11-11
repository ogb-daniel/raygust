"use server";

import { apiFetch, ApiError, type DocumentResponse } from "@/lib/api/client";
import { revalidatePath } from "next/cache";

export interface UploadActionResult {
  success: boolean;
  document?: DocumentResponse;
  error?: string;
}

export async function uploadDocumentAction(
  formData: FormData,
): Promise<UploadActionResult> {
  const file = formData.get("file") as File | null;

  if (!file || file.size === 0) {
    return { success: false, error: "Please select a valid file to upload." };
  }

  // 10MB maximum limit
  if (file.size > 10 * 1024 * 1024) {
    return { success: false, error: "File exceeds the 10MB size limit." };
  }

  // Supported formats
  const ext = file.name.split(".").pop()?.toLowerCase();
  const allowed = ["pdf", "txt", "md", "markdown"];
  if (!ext || !allowed.includes(ext)) {
    return {
      success: false,
      error:
        "Unsupported file format. Please upload a PDF, TXT, or Markdown file.",
    };
  }

  try {
    const document = await apiFetch<DocumentResponse>(
      "/api/v1/documents/upload",
      {
        method: "POST",
        body: formData,
      },
    );

    revalidatePath("/dashboard/documents");
    revalidatePath("/dashboard");

    return { success: true, document };
  } catch (err: any) {
    if (err instanceof ApiError) {
      const message =
        typeof err.detail === "string" ? err.detail : err.message;
      return { success: false, error: message };
    }
    return {
      success: false,
      error: err?.message || "Failed to upload document. Please try again.",
    };
  }
}

