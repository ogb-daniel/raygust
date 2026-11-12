"use server";

import {
  apiFetch,
  type DocumentResponse,
  type DocumentListResponse,
} from "@/lib/api/client";
import { revalidatePath } from "next/cache";

export async function uploadDocumentAction(
  formData: FormData,
): Promise<DocumentResponse> {
  const file = formData.get("file") as File | null;

  if (!file || file.size === 0) {
    throw new Error("Please select a valid file to upload.");
  }

  // 10MB maximum limit
  if (file.size > 10 * 1024 * 1024) {
    throw new Error("File exceeds the 10MB size limit.");
  }

  // Supported formats
  const ext = file.name.split(".").pop()?.toLowerCase();
  const allowed = ["pdf", "txt", "md", "markdown"];
  if (!ext || !allowed.includes(ext)) {
    throw new Error(
      "Unsupported file format. Please upload a PDF, TXT, or Markdown file.",
    );
  }

  const document = await apiFetch<DocumentResponse>(
    "/api/v1/documents/upload",
    {
      method: "POST",
      body: formData,
    },
  );

  revalidatePath("/dashboard/documents");
  revalidatePath("/dashboard");

  return document;
}

export async function deleteDocumentAction(documentId: string): Promise<void> {
  if (!documentId) {
    throw new Error("Document ID is required.");
  }

  await apiFetch<void>(`/api/v1/documents/${documentId}`, {
    method: "DELETE",
  });

  revalidatePath("/dashboard/documents");
  revalidatePath("/dashboard");
}

export async function getDocumentsAction(): Promise<DocumentListResponse> {
  return apiFetch<DocumentListResponse>("/api/v1/documents/");
}
