"use client";

import { useState, useEffect, useMemo } from "react";
import { Table, Button, Modal } from "@heroui/react";
import {
  FileText,
  Search,
  X,
  Check,
  AlertCircle,
  Loader2,
  Clock,
  Trash2,
  Upload,
  RefreshCw,
} from "lucide-react";
import type { DocumentResponse, DocumentStatus } from "@/lib/api/client";
import {
  deleteDocumentAction,
  getDocumentsAction,
} from "@/lib/documents/actions";
import UploadDocumentModal from "./upload-document-modal";
import { useRouter } from "next/navigation";

interface DocumentsTableProps {
  initialDocuments: DocumentResponse[];
}

function formatRelativeTime(dateString: string): string {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "Just now";
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
    });
  } catch {
    return dateString;
  }
}

function formatFullDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return dateString;
  }
}

function getFileBadge(filename: string) {
  const ext = filename.split(".").pop()?.toLowerCase();
  if (ext === "pdf") {
    return {
      label: "PDF",
      className: "bg-red-50/80 text-red-600 border-red-200/60",
    };
  }
  if (ext === "md" || ext === "markdown") {
    return {
      label: "MD",
      className: "bg-blue-50/80 text-blue-600 border-blue-200/60",
    };
  }
  return {
    label: ext?.toUpperCase() || "TXT",
    className: "bg-zinc-100 text-zinc-600 border-zinc-200",
  };
}

function StatusBadge({
  status,
  errorMessage,
}: {
  status: DocumentStatus;
  errorMessage?: string | null;
}) {
  if (status === "indexed") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/70 bg-emerald-50/80 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
        <Check className="h-3 w-3 stroke-[2.5]" />
        Indexed
      </span>
    );
  }

  if (status === "processing") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/70 bg-blue-50/80 px-2.5 py-0.5 text-xs font-medium text-blue-700">
        <Loader2 className="h-3 w-3 animate-spin" />
        Processing
      </span>
    );
  }

  if (status === "failed") {
    return (
      <span
        title={errorMessage || "Processing failed"}
        className="inline-flex items-center gap-1 rounded-full border border-rose-200/70 bg-rose-50/80 px-2.5 py-0.5 text-xs font-medium text-rose-700"
      >
        <AlertCircle className="h-3 w-3" />
        Failed
      </span>
    );
  }

  // Pending
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-amber-200/70 bg-amber-50/80 px-2.5 py-0.5 text-xs font-medium text-amber-700">
      <Clock className="h-3 w-3" />
      Pending
    </span>
  );
}

export default function DocumentsTable({
  initialDocuments = [],
}: DocumentsTableProps) {
  const router = useRouter();
  const [documents, setDocuments] =
    useState<DocumentResponse[]>(initialDocuments);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | DocumentStatus>(
    "all",
  );
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Delete modal state
  const [docToDelete, setDocToDelete] = useState<DocumentResponse | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  // Upload modal state (for empty state trigger)
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  // Sync state if initialDocuments changes from server
  useEffect(() => {
    setDocuments(initialDocuments);
  }, [initialDocuments]);

  // Live polling: if any document is pending or processing, poll every 3.5s
  const hasPendingOrProcessing = useMemo(() => {
    return documents.some(
      (doc) => doc.status === "pending" || doc.status === "processing",
    );
  }, [documents]);

  useEffect(() => {
    if (!hasPendingOrProcessing) return;

    const interval = setInterval(async () => {
      try {
        const res = await getDocumentsAction();
        if (res && Array.isArray(res.documents)) {
          setDocuments(res.documents);
        }
      } catch (err) {
        console.error("Polling error:", err);
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [hasPendingOrProcessing]);

  // Manual refresh
  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    try {
      const res = await getDocumentsAction();
      if (res && Array.isArray(res.documents)) {
        setDocuments(res.documents);
      }
    } catch (err) {
      console.error("Refresh error:", err);
    }
    setIsRefreshing(false);
  };

  // Status counts
  const counts = useMemo(() => {
    return {
      all: documents.length,
      indexed: documents.filter((d) => d.status === "indexed").length,
      processing: documents.filter((d) => d.status === "processing").length,
      pending: documents.filter((d) => d.status === "pending").length,
      failed: documents.filter((d) => d.status === "failed").length,
    };
  }, [documents]);

  // Filtered documents
  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const matchesSearch =
        searchQuery.trim() === "" ||
        doc.filename.toLowerCase().includes(searchQuery.toLowerCase().trim());
      const matchesStatus =
        statusFilter === "all" || doc.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [documents, searchQuery, statusFilter]);

  const isSingle = filteredDocuments.length <= 1;

  // Handle Delete
  const handleDeleteConfirm = async () => {
    if (!docToDelete) return;

    setIsDeleting(true);
    setDeleteError(null);

    try {
      await deleteDocumentAction(docToDelete.id);
      setDocuments((prev) => prev.filter((d) => d.id !== docToDelete.id));
      setIsDeleting(false);
      setDocToDelete(null);
      router.refresh();
    } catch (err: any) {
      setIsDeleting(false);
      setDeleteError(err?.message || "Failed to delete document.");
    }
  };

  return (
    <div className="flex flex-col rounded-2xl border border-zinc-200/80 bg-white shadow-xs overflow-hidden">
      {/* Top Search & Filter Bar */}
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-100">
        {/* Search Input */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documents by name..."
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 pl-9 pr-8 py-1.5 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-hidden transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 cursor-pointer p-0.5"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Filter Pills & Refresh */}
        <div className="flex items-center justify-between sm:justify-end gap-2 overflow-x-auto pb-1 sm:pb-0">
          <div className="flex items-center gap-1 rounded-xl bg-zinc-100/70 p-1 text-xs">
            <button
              onClick={() => setStatusFilter("all")}
              className={`cursor-pointer inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-medium transition-all ${
                statusFilter === "all"
                  ? "bg-white text-zinc-900 shadow-2xs font-semibold"
                  : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              <span>All</span>
              <span className="rounded-md bg-zinc-200/60 px-1.5 py-0.2 text-[10px] tabular-nums">
                {counts.all}
              </span>
            </button>

            <button
              onClick={() => setStatusFilter("indexed")}
              className={`cursor-pointer inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-medium transition-all ${
                statusFilter === "indexed"
                  ? "bg-white text-emerald-800 shadow-2xs font-semibold"
                  : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              <span>Indexed</span>
              <span className="rounded-md bg-zinc-200/60 px-1.5 py-0.2 text-[10px] tabular-nums">
                {counts.indexed}
              </span>
            </button>

            {counts.processing > 0 && (
              <button
                onClick={() => setStatusFilter("processing")}
                className={`cursor-pointer inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-medium transition-all ${
                  statusFilter === "processing"
                    ? "bg-white text-blue-800 shadow-2xs font-semibold"
                    : "text-zinc-500 hover:text-zinc-800"
                }`}
              >
                <span>Processing</span>
                <span className="rounded-md bg-blue-100/80 px-1.5 py-0.2 text-[10px] text-blue-700 tabular-nums">
                  {counts.processing}
                </span>
              </button>
            )}

            {counts.failed > 0 && (
              <button
                onClick={() => setStatusFilter("failed")}
                className={`cursor-pointer inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-medium transition-all ${
                  statusFilter === "failed"
                    ? "bg-white text-rose-800 shadow-2xs font-semibold"
                    : "text-zinc-500 hover:text-zinc-800"
                }`}
              >
                <span>Failed</span>
                <span className="rounded-md bg-rose-100/80 px-1.5 py-0.2 text-[10px] text-rose-700 tabular-nums">
                  {counts.failed}
                </span>
              </button>
            )}
          </div>

          <Button
            isIconOnly
            variant="ghost"
            size="sm"
            onPress={handleManualRefresh}
            isDisabled={isRefreshing}
            className="cursor-pointer h-8 w-8 text-zinc-500 hover:text-zinc-800 rounded-lg hover:bg-zinc-100"
            aria-label="Refresh documents list"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`}
            />
          </Button>
        </div>
      </div>

      {/* Main Table or Empty State */}
      {documents.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100/90 text-zinc-400 mb-3 shadow-2xs">
            <FileText className="h-7 w-7" />
          </div>
          <h3 className="text-base font-semibold text-zinc-900">
            No documents uploaded yet
          </h3>
          <p className="text-xs text-zinc-400 max-w-sm mt-1 mb-5 leading-relaxed">
            Upload PDFs, Markdown, or text files to process vector embeddings
            and enable high-accuracy context retrieval.
          </p>
          <Button
            variant="outline"
            onPress={() => setIsUploadOpen(true)}
            className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-zinc-900 bg-zinc-900 px-4 py-2 text-xs font-medium text-white shadow-xs hover:bg-zinc-800"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Upload First Document</span>
          </Button>
        </div>
      ) : filteredDocuments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-400 mb-2">
            <Search className="h-5 w-5" />
          </div>
          <p className="text-sm font-semibold text-zinc-800">
            No matching documents
          </p>
          <p className="text-xs text-zinc-400 mt-0.5 mb-3">
            No documents match &ldquo;{searchQuery}&rdquo; with the current
            filter.
          </p>
          <Button
            variant="ghost"
            size="sm"
            onPress={() => {
              setSearchQuery("");
              setStatusFilter("all");
            }}
            className="cursor-pointer text-xs font-medium text-accent hover:underline border-0"
          >
            Clear search & filters
          </Button>
        </div>
      ) : (
        <Table
          className={`w-full bg-transparent! p-0! rounded-none! [&_td]:rounded-none! [&_th]:rounded-none! ${
            isSingle ? "[&_td]:border-b-0!" : ""
          }`}
        >
          <Table.ScrollContainer className="bg-transparent!">
            <Table.Content
              aria-label="Documents repository"
              className="bg-transparent!"
            >
              <Table.Header className="bg-transparent! border-b! border-zinc-100!">
                <Table.Column
                  isRowHeader
                  className="py-3 px-4 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider bg-transparent! after:hidden"
                >
                  Document
                </Table.Column>
                <Table.Column className="py-3 px-4 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider bg-transparent! after:hidden">
                  Status
                </Table.Column>
                <Table.Column className="py-3 px-4 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider bg-transparent! after:hidden">
                  Uploaded
                </Table.Column>
                <Table.Column className="py-3 px-4 text-right text-xs font-semibold text-zinc-400 uppercase tracking-wider bg-transparent! after:hidden">
                  Actions
                </Table.Column>
              </Table.Header>
              <Table.Body>
                {filteredDocuments.map((doc) => {
                  const badge = getFileBadge(doc.filename);

                  return (
                    <Table.Row
                      key={doc.id}
                      className={`group ${
                        isSingle ? "border-b-0" : "border-b border-zinc-100"
                      } transition-colors hover:bg-zinc-50/70 bg-transparent!`}
                    >
                      {/* Document Name Cell */}
                      <Table.Cell
                        className={`py-3.5 px-4 bg-transparent! ${
                          isSingle
                            ? "border-b-0!"
                            : "border-b border-zinc-100/80"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`inline-flex items-center justify-center rounded-md border px-1.5 py-0.5 text-[10px] font-bold shrink-0 ${badge.className}`}
                          >
                            {badge.label}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-zinc-900 group-hover:text-zinc-950">
                              {doc.filename}
                            </p>
                            {doc.error_message ? (
                              <p className="truncate text-xs text-rose-500 mt-0.5">
                                {doc.error_message}
                              </p>
                            ) : (
                              <p className="text-[11px] text-zinc-400 mt-0.5">
                                {doc.content_type || "text/plain"}
                              </p>
                            )}
                          </div>
                        </div>
                      </Table.Cell>

                      {/* Status Cell */}
                      <Table.Cell
                        className={`py-3.5 px-4 whitespace-nowrap bg-transparent! ${
                          isSingle
                            ? "border-b-0!"
                            : "border-b border-zinc-100/80"
                        }`}
                      >
                        <StatusBadge
                          status={doc.status}
                          errorMessage={doc.error_message}
                        />
                      </Table.Cell>

                      {/* Uploaded Date Cell */}
                      <Table.Cell
                        className={`py-3.5 px-4 whitespace-nowrap text-xs text-zinc-400 tabular-nums bg-transparent! ${
                          isSingle
                            ? "border-b-0!"
                            : "border-b border-zinc-100/80"
                        }`}
                      >
                        <span title={formatFullDate(doc.created_at)}>
                          {formatRelativeTime(doc.created_at)}
                        </span>
                      </Table.Cell>

                      {/* Actions Cell */}
                      <Table.Cell
                        className={`py-3.5 px-4 text-right whitespace-nowrap bg-transparent! ${
                          isSingle
                            ? "border-b-0!"
                            : "border-b border-zinc-100/80"
                        }`}
                      >
                        <Button
                          isIconOnly
                          size="sm"
                          variant="ghost"
                          onPress={() => {
                            setDeleteError(null);
                            setDocToDelete(doc);
                          }}
                          className="cursor-pointer h-8 w-8 text-zinc-400 hover:text-rose-600 hover:bg-rose-50/80 rounded-lg transition-colors"
                          aria-label={`Delete ${doc.filename}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </Table.Cell>
                    </Table.Row>
                  );
                })}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      )}

      {/* Delete Confirmation Modal */}
      {docToDelete && (
        <Modal.Root
          isOpen={!!docToDelete}
          onOpenChange={(open) => !open && !isDeleting && setDocToDelete(null)}
        >
          <Modal.Backdrop isDismissable={!isDeleting}>
            <Modal.Container size="sm">
              <Modal.Dialog className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-2xl">
                {/* Header */}
                <Modal.Header className="flex items-center justify-between pb-3 border-b border-zinc-100">
                  <div className="flex items-center gap-2 text-rose-600">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-50">
                      <Trash2 className="h-4 w-4" />
                    </div>
                    <Modal.Heading className="text-base font-semibold tracking-tight text-zinc-900">
                      Delete Document
                    </Modal.Heading>
                  </div>
                  <Modal.CloseTrigger />
                </Modal.Header>

                {/* Body */}
                <Modal.Body className="py-4 space-y-3">
                  {deleteError && (
                    <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{deleteError}</span>
                    </div>
                  )}

                  <p className="text-xs text-zinc-500 leading-relaxed">
                    Are you sure you want to delete{" "}
                    <span className="font-semibold text-zinc-900">
                      {docToDelete.filename}
                    </span>
                    ?
                  </p>

                  <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/60 p-3 text-xs text-zinc-600 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Status:</span>
                      <span className="capitalize font-medium text-zinc-800">
                        {docToDelete.status}
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-zinc-400">
                    This will permanently delete the file and remove all vector
                    embeddings from context search.
                  </p>
                </Modal.Body>

                {/* Footer */}
                <Modal.Footer className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-100">
                  <Button
                    variant="ghost"
                    onPress={() => setDocToDelete(null)}
                    isDisabled={isDeleting}
                    className="cursor-pointer rounded-xl px-4 py-2 text-xs text-zinc-600 hover:bg-zinc-100 border-0"
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="outline"
                    onPress={handleDeleteConfirm}
                    isDisabled={isDeleting}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-rose-600 bg-rose-600 px-4 py-2 text-xs font-medium text-white shadow-xs hover:bg-rose-700 disabled:opacity-50"
                  >
                    {isDeleting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Deleting...</span>
                      </>
                    ) : (
                      <>
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete Document</span>
                      </>
                    )}
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal.Root>
      )}

      {/* Upload Document Modal (for Empty State trigger) */}
      <UploadDocumentModal
        isOpen={isUploadOpen}
        onOpenChange={setIsUploadOpen}
        onSuccess={(newDoc) => {
          setDocuments((prev) => [newDoc, ...prev]);
          router.refresh();
        }}
      />
    </div>
  );
}
