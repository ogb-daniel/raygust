import React from "react";
import {
  UploadCloud,
  Clock,
  Cpu,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Database,
} from "lucide-react";

export function DocumentLifecycleDiagram() {
  return (
    <div className="my-6 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mb-4 flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800/80">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Pipeline Architecture & State Transitions
          </span>
        </div>
        <span className="text-xs text-zinc-400">Asynchronous Ingestion</span>
      </div>

      {/* Desktop / Tablet Flow */}
      <div className="hidden lg:flex items-center justify-between gap-3 py-2">
        {/* Step 1: Upload */}
        <div className="flex flex-col items-center text-center w-36">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <UploadCloud className="h-6 w-6" />
          </div>
          <span className="mt-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
            1. Upload
          </span>
          <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
            PDF, TXT, or MD
          </span>
        </div>

        <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-600" />

        {/* Step 2: Pending */}
        <div className="flex flex-col items-center text-center w-40">
          <div className="flex flex-col items-center rounded-xl border border-amber-200/80 bg-amber-50/60 p-3 shadow-xs dark:border-amber-900/40 dark:bg-amber-950/20 w-full">
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/80 bg-amber-100/80 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:border-amber-800/80 dark:bg-amber-900/50 dark:text-amber-300">
              <Clock className="h-3 w-3" />
              pending
            </span>
            <span className="mt-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200">
              Queued & Validated
            </span>
          </div>
          <span className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
            Worker allocated
          </span>
        </div>

        <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-600" />

        {/* Step 3: Processing */}
        <div className="flex flex-col items-center text-center w-44">
          <div className="flex flex-col items-center rounded-xl border border-blue-200/80 bg-blue-50/60 p-3 shadow-xs dark:border-blue-900/40 dark:bg-blue-950/20 w-full">
            <span className="inline-flex items-center gap-1 rounded-full border border-blue-300/80 bg-blue-100/80 px-2 py-0.5 text-[11px] font-medium text-blue-800 dark:border-blue-800/80 dark:bg-blue-900/50 dark:text-blue-300">
              <Cpu className="h-3 w-3" />
              processing
            </span>
            <span className="mt-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200">
              Chunk & Embed
            </span>
          </div>
          <span className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
            Split & vectorize
          </span>
        </div>

        <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-600" />

        {/* Step 4: Outcome Branches */}
        <div className="flex flex-col gap-2 w-52">
          {/* Success: indexed */}
          <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-2.5 shadow-xs dark:border-emerald-900/40 dark:bg-emerald-950/20">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                indexed
              </span>
              <span className="text-[11px] text-zinc-600 dark:text-zinc-400 truncate">
                Saved in Qdrant (Ready)
              </span>
            </div>
          </div>

          {/* Failure: failed */}
          <div className="flex items-center gap-2.5 rounded-xl border border-rose-200/80 bg-rose-50/60 p-2.5 shadow-xs dark:border-rose-900/40 dark:bg-rose-950/20">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300">
              <AlertTriangle className="h-4 w-4" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-800 dark:text-rose-300">
                failed
              </span>
              <span className="text-[11px] text-zinc-600 dark:text-zinc-400 truncate">
                Error log populated
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Vertical Flow */}
      <div className="flex flex-col gap-3 lg:hidden">
        {/* Step 1: Upload */}
        <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-900/40">
          <UploadCloud className="h-5 w-5 text-zinc-600 dark:text-zinc-400" />
          <div>
            <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              1. Upload Received
            </div>
            <div className="text-[11px] text-zinc-500">PDF, TXT, or Markdown (up to 10 MB)</div>
          </div>
        </div>

        {/* Step 2: Pending */}
        <div className="flex items-center gap-3 rounded-xl border border-amber-200/80 bg-amber-50/60 p-3 dark:border-amber-900/40 dark:bg-amber-950/20">
          <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-amber-900 dark:text-amber-200">
                2. Status: pending
              </span>
            </div>
            <div className="text-[11px] text-zinc-600 dark:text-zinc-400">
              File validated and queued for background indexing.
            </div>
          </div>
        </div>

        {/* Step 3: Processing */}
        <div className="flex items-center gap-3 rounded-xl border border-blue-200/80 bg-blue-50/60 p-3 dark:border-blue-900/40 dark:bg-blue-950/20">
          <Cpu className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-blue-900 dark:text-blue-200">
                3. Status: processing
              </span>
            </div>
            <div className="text-[11px] text-zinc-600 dark:text-zinc-400">
              Text parsing, semantic token chunking, and vector embedding.
            </div>
          </div>
        </div>

        {/* Step 4: Outcome Branches */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          <div className="flex items-center gap-3 rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-3 dark:border-emerald-900/40 dark:bg-emerald-950/20">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <div className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                Status: indexed
              </div>
              <div className="text-[11px] text-zinc-600 dark:text-zinc-400">
                Stored in Qdrant; available for RAG queries.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-rose-200/80 bg-rose-50/60 p-3 dark:border-rose-900/40 dark:bg-rose-950/20">
            <AlertTriangle className="h-5 w-5 text-rose-600 dark:text-rose-400 shrink-0" />
            <div>
              <div className="text-xs font-semibold text-rose-900 dark:text-rose-200">
                Status: failed
              </div>
              <div className="text-[11px] text-zinc-600 dark:text-zinc-400">
                Parsing/vector error recorded in <code className="text-[10px]">error_message</code>.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
