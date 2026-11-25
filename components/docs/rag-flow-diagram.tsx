import React from "react";
import {
  MessageSquare,
  Search,
  Layers,
  Cpu,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export function RagFlowDiagram() {
  return (
    <div className="my-6 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mb-4 flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800/80">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            RAG Query & Intelligent Routing Flow
          </span>
        </div>
        <span className="text-xs text-zinc-400">End-to-End Pipeline</span>
      </div>

      {/* Desktop Horizontal Flow */}
      <div className="hidden lg:flex items-center justify-between gap-2.5 py-2">
        {/* Step 1: User Query */}
        <div className="flex flex-col items-center text-center w-36">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <MessageSquare className="h-5 w-5" />
          </div>
          <span className="mt-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
            1. User Query
          </span>
          <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
            Natural language
          </span>
        </div>

        <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-600" />

        {/* Step 2: Vector Search */}
        <div className="flex flex-col items-center text-center w-40">
          <div className="flex flex-col items-center rounded-xl border border-blue-200/80 bg-blue-50/60 p-2.5 shadow-xs dark:border-blue-900/40 dark:bg-blue-950/20 w-full">
            <Search className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span className="mt-1 text-xs font-semibold text-blue-900 dark:text-blue-200">
              Vector Search
            </span>
          </div>
          <span className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
            Top-K Qdrant chunks
          </span>
        </div>

        <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-600" />

        {/* Step 3: Context Injection */}
        <div className="flex flex-col items-center text-center w-44">
          <div className="flex flex-col items-center rounded-xl border border-purple-200/80 bg-purple-50/60 p-2.5 shadow-xs dark:border-purple-900/40 dark:bg-purple-950/20 w-full">
            <Layers className="h-4 w-4 text-purple-600 dark:text-purple-400" />
            <span className="mt-1 text-xs font-semibold text-purple-900 dark:text-purple-200">
              Augmented Prompt
            </span>
          </div>
          <span className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
            Grounded context
          </span>
        </div>

        <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-600" />

        {/* Step 4: Router */}
        <div className="flex flex-col items-center text-center w-44">
          <div className="flex flex-col items-center rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 w-full">
            <Cpu className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />
            <span className="mt-1 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              Model Router
            </span>
          </div>
          <span className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
            GPT-4o ↔ Claude 3.5
          </span>
        </div>

        <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-600" />

        {/* Step 5: Verified Response */}
        <div className="flex flex-col items-center text-center w-40">
          <div className="flex flex-col items-center rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-2.5 shadow-xs dark:border-emerald-900/40 dark:bg-emerald-950/20 w-full">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span className="mt-1 text-xs font-semibold text-emerald-900 dark:text-emerald-200">
              Grounded Answer
            </span>
          </div>
          <span className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
            Provenance tracked
          </span>
        </div>
      </div>

      {/* Mobile Stacked Flow */}
      <div className="flex flex-col gap-2.5 lg:hidden">
        <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-900/40">
          <MessageSquare className="h-5 w-5 text-zinc-700 dark:text-zinc-300 shrink-0" />
          <div>
            <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">1. User Query Received</div>
            <div className="text-[11px] text-zinc-500">Incoming prompt sent via REST API or Playground.</div>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-blue-200/80 bg-blue-50/60 p-3 dark:border-blue-900/40 dark:bg-blue-950/20">
          <Search className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0" />
          <div>
            <div className="text-xs font-semibold text-blue-900 dark:text-blue-200">2. Vector Search (use_rag=true)</div>
            <div className="text-[11px] text-zinc-600 dark:text-zinc-400">Retrieves highest-similarity chunks from Qdrant vector store.</div>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-purple-200/80 bg-purple-50/60 p-3 dark:border-purple-900/40 dark:bg-purple-950/20">
          <Layers className="h-5 w-5 text-purple-600 dark:text-purple-400 shrink-0" />
          <div>
            <div className="text-xs font-semibold text-purple-900 dark:text-purple-200">3. Context Injected Prompt</div>
            <div className="text-[11px] text-zinc-600 dark:text-zinc-400">Query is merged with retrieved excerpts into a structured system prompt.</div>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900">
          <Cpu className="h-5 w-5 text-zinc-700 dark:text-zinc-300 shrink-0" />
          <div>
            <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">4. Intelligent Model Router</div>
            <div className="text-[11px] text-zinc-500">Dispatches to OpenAI (GPT-4o) or Anthropic (Claude 3.5 Sonnet) with automatic failover.</div>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-3 dark:border-emerald-900/40 dark:bg-emerald-950/20">
          <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div>
            <div className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">5. Grounded Response</div>
            <div className="text-[11px] text-zinc-600 dark:text-zinc-400">Returns factual answer with <code className="text-[10px]">model_used</code> and <code className="text-[10px]">context_injected</code> metadata.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
