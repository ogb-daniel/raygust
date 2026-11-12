"use client";

import Link from "next/link";
import { Table, Button } from "@heroui/react";
import {
  FileText,
  ArrowRight,
  Check,
  AlertCircle,
  Loader2,
  Clock,
  Upload,
} from "lucide-react";
import type { DocumentResponse, DocumentStatus } from "@/lib/api/client";

interface RecentDocumentsProps {
  documents?: DocumentResponse[];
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

function StatusBadge({ status }: { status: DocumentStatus }) {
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
      <span className="inline-flex items-center gap-1 rounded-full border border-rose-200/70 bg-rose-50/80 px-2.5 py-0.5 text-xs font-medium text-rose-700">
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

export default function RecentDocuments({
  documents = [],
}: RecentDocumentsProps) {
  // Only display the last 5 documents
  const recentDocs = documents.slice(0, 5);
  const isSingle = recentDocs.length <= 1;

  return (
    <div className="flex flex-col rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs transition-all duration-150">
      {/* Header Row */}
      <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100/90 text-zinc-700">
            <FileText className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-semibold tracking-tight text-zinc-900">
              Recent Documents
            </h2>
            <p className="text-xs text-zinc-400">Last 5 uploaded files</p>
          </div>
        </div>

        <Link
          href="/dashboard/documents"
          className="group inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-accent/80 transition-colors"
        >
          <span>View All</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Table Content or Empty State */}
      {recentDocs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100/80 text-zinc-400 mb-3">
            <FileText className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold text-zinc-800">
            No documents yet
          </p>
          <p className="text-xs text-zinc-400 max-w-xs mt-1 mb-4">
            Upload PDFs, Markdown, or text files to begin queries.
          </p>
          <Link href="/dashboard/documents">
            <Button
              variant="outline"
              size="sm"
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs hover:bg-zinc-50 hover:border-zinc-300"
            >
              <Upload className="h-3.5 w-3.5" />
              Upload Document
            </Button>
          </Link>
        </div>
      ) : (
        <Table
          className={`w-full mt-2 bg-transparent! p-0! rounded-none! [&_td]:rounded-none! [&_th]:rounded-none! ${
            isSingle ? "[&_td]:border-b-0!" : ""
          }`}
        >
          <Table.ScrollContainer className="bg-transparent!">
            <Table.Content
              aria-label="Recent uploaded documents"
              className="bg-transparent!"
            >
              <Table.Header className="bg-transparent! border-b! border-zinc-100!">
                <Table.Column
                  isRowHeader
                  className="py-2.5 text-left text-xs font-semibold text-zinc-400 bg-transparent! after:hidden"
                >
                  Filename
                </Table.Column>
                <Table.Column className="py-2.5 text-left text-xs font-semibold text-zinc-400 bg-transparent! after:hidden">
                  Status
                </Table.Column>
                <Table.Column className="py-2.5 text-right text-xs font-semibold text-zinc-400 bg-transparent! after:hidden">
                  Uploaded
                </Table.Column>
              </Table.Header>
              <Table.Body>
                {recentDocs.map((doc) => {
                  const badge = getFileBadge(doc.filename);

                  return (
                    <Table.Row
                      key={doc.id}
                      className={`group ${
                        isSingle ? "border-b-0" : "border-b border-zinc-100"
                      } transition-colors hover:bg-zinc-50/70 !bg-transparent`}
                    >
                      {/* Filename cell */}
                      <Table.Cell
                        className={`py-3 pr-4 !bg-transparent ${
                          isSingle
                            ? "!border-b-0"
                            : "border-b border-zinc-100/80"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`inline-flex items-center justify-center rounded-md border px-1.5 py-0.5 text-[10px] font-bold shrink-0 ${badge.className}`}
                          >
                            {badge.label}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-zinc-800 group-hover:text-zinc-950">
                              {doc.filename}
                            </p>
                          </div>
                        </div>
                      </Table.Cell>

                      {/* Status cell */}
                      <Table.Cell
                        className={`py-3 px-2 !bg-transparent ${
                          isSingle
                            ? "!border-b-0"
                            : "border-b border-zinc-100/80"
                        }`}
                      >
                        <StatusBadge status={doc.status} />
                      </Table.Cell>

                      {/* Uploaded time cell */}
                      <Table.Cell
                        className={`py-3 pl-4 text-right text-xs text-zinc-400 tabular-nums !bg-transparent ${
                          isSingle
                            ? "!border-b-0"
                            : "border-b border-zinc-100/80"
                        }`}
                      >
                        {formatRelativeTime(doc.created_at)}
                      </Table.Cell>
                    </Table.Row>
                  );
                })}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      )}
    </div>
  );
}
