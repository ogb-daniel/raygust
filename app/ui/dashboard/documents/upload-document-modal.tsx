"use client";

import { useState, useRef } from "react";
import { Modal, Button, ProgressBar } from "@heroui/react";
import {
  UploadCloud,
  FileText,
  X,
  AlertCircle,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { uploadDocumentAction } from "@/lib/documents/actions";
import type { DocumentResponse } from "@/lib/api/client";

interface UploadDocumentModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSuccess?: (document: DocumentResponse) => void;
}

export default function UploadDocumentModal({
  isOpen,
  onOpenChange,
  onSuccess,
}: UploadDocumentModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const resetState = () => {
    setFile(null);
    setIsDragging(false);
    setIsUploading(false);
    setProgress(0);
    setError(null);
    setSuccess(false);
  };

  const handleClose = () => {
    if (!isUploading) {
      resetState();
      onOpenChange(false);
    }
  };

  const handleFileSelect = (selectedFile: File) => {
    setError(null);
    setSuccess(false);

    // Validation
    const ext = selectedFile.name.split(".").pop()?.toLowerCase();
    const allowed = ["pdf", "txt", "md", "markdown"];
    if (!ext || !allowed.includes(ext)) {
      setError("Please select a PDF, TXT, or Markdown (.md) file.");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("File exceeds the maximum size limit of 10MB.");
      return;
    }

    setFile(selectedFile);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles && droppedFiles.length > 0) {
      handleFileSelect(droppedFiles[0]);
    }
  };

  const handleUpload = async () => {
    if (!file || isUploading) return;

    setIsUploading(true);
    setError(null);
    setProgress(15);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 50) return prev + 12;
        if (prev < 75) return prev + 6;
        if (prev < 90) return prev + 2;
        return prev;
      });
    }, 250);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const result = await uploadDocumentAction(formData);

      clearInterval(progressInterval);

      if (result.success && result.document) {
        setProgress(100);
        setSuccess(true);
        if (onSuccess) {
          onSuccess(result.document);
        }
        setTimeout(() => {
          handleClose();
        }, 800);
      } else {
        setIsUploading(false);
        setProgress(0);
        setError(result.error || "Failed to upload document");
      }
    } catch (err: any) {
      clearInterval(progressInterval);
      setIsUploading(false);
      setProgress(0);
      setError(err?.message || "An unexpected error occurred during upload.");
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes >= 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    }
    return `${Math.round(bytes / 1024)} KB`;
  };

  return (
    <Modal.Root isOpen={isOpen} onOpenChange={onOpenChange}>
      <Modal.Backdrop isDismissable={!isUploading}>
        <Modal.Container size="md">
          <Modal.Dialog className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-2xl">
            {/* Header */}
            <Modal.Header className="flex items-center justify-between pb-4 border-b border-zinc-100">
              <div>
                <Modal.Heading className="text-lg font-semibold tracking-tight text-zinc-900">
                  Upload Document
                </Modal.Heading>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Index and process files for natural language Q&A.
                </p>
              </div>
              <Modal.CloseTrigger />
            </Modal.Header>

            {/* Body */}
            <Modal.Body className="py-5 space-y-4">
              {/* Error Alert */}
              {error && (
                <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50/80 p-3 text-xs text-rose-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span className="flex-1">{error}</span>
                </div>
              )}

              {/* Success Notification */}
              {success && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 p-3 text-xs text-emerald-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                </div>
              )}

              {/* Drag and Drop Zone */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => !file && fileInputRef.current?.click()}
                className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-all ${
                  isDragging
                    ? "border-accent bg-accent/5 ring-4 ring-accent/10"
                    : file
                      ? "border-zinc-200 bg-zinc-50/50"
                      : "border-zinc-200/90 bg-zinc-50/30 hover:border-zinc-300 hover:bg-zinc-50/70 cursor-pointer"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.txt,.md,.markdown"
                  onChange={(e) => {
                    const files = e.target.files;
                    if (files && files.length > 0) {
                      handleFileSelect(files[0]);
                    }
                  }}
                  className="hidden"
                />

                {!file ? (
                  <>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-500 mb-3 shadow-2xs">
                      <UploadCloud className="h-6 w-6" />
                    </div>
                    <p className="text-sm font-semibold text-zinc-800">
                      Drag & drop your file here, or{" "}
                      <span className="text-accent hover:underline">
                        browse
                      </span>
                    </p>
                    <p className="text-xs text-zinc-400 mt-1">
                      Supports PDF, Markdown (.md), and TXT up to 10MB
                    </p>
                  </>
                ) : (
                  <div className="flex w-full items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent font-semibold text-xs">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 text-left">
                        <p className="truncate text-sm font-medium text-zinc-900">
                          {file.name}
                        </p>
                        <p className="text-xs text-zinc-400">
                          {formatFileSize(file.size)}
                        </p>
                      </div>
                    </div>

                    {!isUploading && !success && (
                      <Button
                        isIconOnly
                        size="sm"
                        variant="ghost"
                        onPress={() => setFile(null)}
                        className="cursor-pointer h-7 w-7 text-zinc-400 hover:text-zinc-600 rounded-lg"
                        aria-label="Remove selected file"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                )}
              </div>

              {/* Upload Progress Bar */}
              {isUploading && (
                <ProgressBar
                  aria-label="Upload progress"
                  value={progress}
                  className="flex flex-col w-full gap-1.5 pt-1"
                >
                  <div className="flex justify-between text-xs text-zinc-500">
                    <span className="font-medium text-zinc-700">
                      Uploading file...
                    </span>
                    <span className="tabular-nums font-semibold text-zinc-900">
                      {progress}%
                    </span>
                  </div>
                  <ProgressBar.Track className="relative h-2 w-full overflow-hidden rounded-full bg-zinc-100">
                    <ProgressBar.Fill className="!bg-zinc-900 h-full rounded-full transition-all duration-300 ease-out" />
                  </ProgressBar.Track>
                </ProgressBar>
              )}
            </Modal.Body>

            {/* Footer */}
            <Modal.Footer className="flex items-center justify-end gap-2.5 pt-4 border-t border-zinc-100">
              <Button
                variant="ghost"
                onPress={handleClose}
                isDisabled={isUploading}
                className="cursor-pointer rounded-xl px-4 py-2 text-sm text-zinc-600 hover:bg-zinc-100 border-0"
              >
                Cancel
              </Button>
              <Button
                variant="outline"
                onPress={handleUpload}
                isDisabled={!file || isUploading || success}
                className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-zinc-900 bg-zinc-900 px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-zinc-800 disabled:opacity-50"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  "Upload File"
                )}
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal.Root>
  );
}
