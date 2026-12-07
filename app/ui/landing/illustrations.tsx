"use client";

import { useState } from "react";
import {
  UploadCloud,
  Check,
  Sparkles,
  Zap,
  MessageSquare,
  Send,
  SlidersHorizontal,
  History,
  Database,
  Cpu,
} from "lucide-react";
import styles from "./features.module.css";

/* ---- 1. Upload Document Illustration (mirrors /dashboard/documents) ---- */
export function UploadIllustration() {
  return (
    <div className="w-[88%] max-w-[290px] rounded-t-xl border border-b-0 border-zinc-200/90 bg-white shadow-[0_8px_30px_-10px_rgba(0,0,0,0.08)] overflow-hidden self-end">
      {/* Mini Upload Dropzone Header */}
      <div className="flex items-center justify-between gap-2 border-b border-zinc-100 bg-zinc-50/80 px-3 py-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-dashed border-accent/50 bg-accent/8 text-accent">
            <UploadCloud className="h-3.5 w-3.5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold text-zinc-800 leading-tight">
              Drop files to index
            </p>
            <p className="text-[9.5px] text-zinc-400 leading-tight">
              PDF, MD, TXT · up to 10MB
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-md bg-zinc-900 px-2 py-0.5 text-[9.5px] font-medium text-white">
          Upload
        </span>
      </div>

      {/* Document Rows */}
      <div className="divide-y divide-zinc-100 px-3 py-1.5">
        {/* Row 1: Indexed */}
        <div className="flex items-center justify-between gap-2 py-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="shrink-0 rounded border border-red-200/70 bg-red-50/80 px-1.5 py-0.5 text-[9px] font-semibold text-red-600">
              PDF
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-medium text-zinc-800 leading-tight">
                company_handbook.pdf
              </p>
              <p className="text-[9.5px] text-zinc-400">42 chunks</p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-200/70 bg-emerald-50/90 px-2 py-0.5 text-[9.5px] font-medium text-emerald-700">
            <Check className="h-2.5 w-2.5 stroke-[2.5]" />
            Indexed
          </span>
        </div>

        {/* Row 2: Processing */}
        <div className="flex items-center justify-between gap-2 py-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="shrink-0 rounded border border-blue-200/70 bg-blue-50/80 px-1.5 py-0.5 text-[9px] font-semibold text-blue-600">
              MD
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-medium text-zinc-800 leading-tight">
                api_architecture.md
              </p>
              <p className="text-[9.5px] text-zinc-400">Embedding...</p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-blue-200/70 bg-blue-50/90 px-2 py-0.5 text-[9.5px] font-medium text-blue-700">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
            Processing
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---- 2. Grounded Answer Illustration (mirrors RAG response in /dashboard/conversations) ---- */
export function StripeIllustration() {
  return (
    <div className="w-[88%] max-w-[290px] rounded-t-xl border border-b-0 border-zinc-200/90 bg-white shadow-[0_8px_30px_-10px_rgba(0,0,0,0.08)] overflow-hidden self-end">
      {/* User Prompt Bar */}
      <div className="flex items-center justify-between border-b border-zinc-100 bg-zinc-50/80 px-3 py-2">
        <span className="truncate text-[10.5px] font-medium text-zinc-700">
          &ldquo;What is our remote work policy?&rdquo;
        </span>
        <span className="inline-flex shrink-0 items-center gap-0.5 rounded-md border border-zinc-200/80 bg-white px-1.5 py-0.5 text-[9.5px] font-medium text-zinc-600 ml-2">
          <Zap className="h-2.5 w-2.5 text-amber-500" />
          0.7s
        </span>
      </div>

      {/* Assistant Grounded Answer */}
      <div className="p-3 space-y-2.5">
        <p className="text-[11px] leading-relaxed text-zinc-700">
          Full-time team members may work remotely up to{" "}
          <span className="font-semibold text-zinc-900">3 days per week</span>,
          with a $1,000 home office stipend.
        </p>

        {/* Provenance & Model Metadata Badges */}
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200/70 bg-emerald-50/80 px-2 py-0.5 text-[9.5px] font-medium text-emerald-700">
            <Sparkles className="h-2.5 w-2.5" />
            Context Injected
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 text-[9.5px] font-medium text-zinc-600">
            <Cpu className="h-2.5 w-2.5 text-zinc-400" />
            gpt-4o
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---- 3. SDK Code Illustration (Interactive TypeScript / Python switcher) ---- */
export function CodeIllustration() {
  const [lang, setLang] = useState<"ts" | "py">("ts");

  return (
    <div className={`${styles.codeVisual} rounded-b-none! self-end`}>
      <div className="flex items-center justify-between mb-2">
        <div className="inline-flex items-center gap-1 rounded-md bg-white/5 p-0.5 border border-white/10">
          <button
            type="button"
            onClick={() => setLang("ts")}
            className={`px-2 py-0.5 text-[10px] font-medium rounded transition-colors cursor-pointer ${
              lang === "ts"
                ? "bg-white/15 text-white"
                : "text-white/45 hover:text-white/75"
            }`}
          >
            TypeScript
          </button>
          <button
            type="button"
            onClick={() => setLang("py")}
            className={`px-2 py-0.5 text-[10px] font-medium rounded transition-colors cursor-pointer ${
              lang === "py"
                ? "bg-white/15 text-white"
                : "text-white/45 hover:text-white/75"
            }`}
          >
            Python
          </button>
        </div>
        <span className="text-[9.5px] font-mono text-white/35">
          {lang === "ts" ? "index.ts" : "main.py"}
        </span>
      </div>

      {lang === "ts" ? (
        <>
          <div className={styles.codeLine}>
            <span className={styles.codeKeyword}>{"import "}</span>
            <span className={styles.codePunct}>{"{ "}</span>
            <span className={styles.codeType}>{"RaygustClient"}</span>
            <span className={styles.codePunct}>{" } "}</span>
            <span className={styles.codeKeyword}>{"from "}</span>
            <span className={styles.codeString}>{"'@raygust/sdk'"}</span>
            <span className={styles.codePunct}>{";"}</span>
          </div>
          <div className={styles.codeLine}>
            <span className={styles.codeKeyword}>{"const "}</span>
            <span className={styles.codeFn}>{"client"}</span>
            <span className={styles.codePunct}>{" = "}</span>
            <span className={styles.codeKeyword}>{"new "}</span>
            <span className={styles.codeType}>{"RaygustClient"}</span>
            <span className={styles.codePunct}>{"({ "}</span>
            <span className={styles.codeFn}>{"apiKey"}</span>
            <span className={styles.codePunct}>{" });"}</span>
          </div>
          <div className={styles.codeLine}>
            <span className={styles.codeComment}>{"// Grounded RAG query"}</span>
          </div>
          <div className={styles.codeLine}>
            <span className={styles.codeKeyword}>{"const "}</span>
            <span className={styles.codeFn}>{"res"}</span>
            <span className={styles.codePunct}>{" = "}</span>
            <span className={styles.codeKeyword}>{"await "}</span>
            <span className={styles.codeFn}>{"client"}</span>
            <span className={styles.codePunct}>{"."}</span>
            <span className={styles.codeFn}>{"chat"}</span>
            <span className={styles.codePunct}>{"({ "}</span>
            <span className={styles.codeFn}>{"useRag"}</span>
            <span className={styles.codePunct}>{": "}</span>
            <span className={styles.codeNum}>{"true"}</span>
            <span className={styles.codePunct}>{" });"}</span>
          </div>
        </>
      ) : (
        <>
          <div className={styles.codeLine}>
            <span className={styles.codeKeyword}>{"from "}</span>
            <span className={styles.codeFn}>{"raygust "}</span>
            <span className={styles.codeKeyword}>{"import "}</span>
            <span className={styles.codeType}>{"RaygustClient"}</span>
          </div>
          <div className={styles.codeLine}>
            <span className={styles.codeFn}>{"client"}</span>
            <span className={styles.codePunct}>{" = "}</span>
            <span className={styles.codeType}>{"RaygustClient"}</span>
            <span className={styles.codePunct}>{"("}</span>
            <span className={styles.codeString}>{'"rg_live_..."'}</span>
            <span className={styles.codePunct}>{")"}</span>
          </div>
          <div className={styles.codeLine}>
            <span className={styles.codeComment}>{"# Grounded RAG query"}</span>
          </div>
          <div className={styles.codeLine}>
            <span className={styles.codeFn}>{"res"}</span>
            <span className={styles.codePunct}>{" = "}</span>
            <span className={styles.codeFn}>{"client"}</span>
            <span className={styles.codePunct}>{"."}</span>
            <span className={styles.codeFn}>{"chat"}</span>
            <span className={styles.codePunct}>{"("}</span>
            <span className={styles.codeFn}>{"use_rag"}</span>
            <span className={styles.codePunct}>{"="}</span>
            <span className={styles.codeNum}>{"True"}</span>
            <span className={styles.codePunct}>{")"}</span>
          </div>
        </>
      )}
    </div>
  );
}

/* ---- 4. Chat Playground Illustration (mirrors /dashboard/conversations) ---- */
export function ModelsIllustration() {
  return (
    <div className="w-[92%] max-w-[460px] rounded-t-xl border border-b-0 border-zinc-200/90 bg-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)] overflow-hidden self-end">
      <div className="grid grid-cols-1 sm:grid-cols-[135px_1fr] h-[168px]">
        {/* Mini Conversations Sidebar */}
        <div className="hidden sm:flex flex-col border-r border-zinc-100 bg-zinc-50/70 p-2.5 gap-1.5">
          <div className="flex items-center justify-between px-1 pb-1">
            <span className="text-[9.5px] font-semibold uppercase tracking-wider text-zinc-400">
              Recent Chats
            </span>
            <span className="h-4 w-4 rounded-md bg-zinc-900 text-white text-[10px] flex items-center justify-center leading-none">
              +
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-lg border border-accent/25 bg-accent/8 px-2 py-1.5 text-[10px] font-medium text-accent">
            <MessageSquare className="h-3 w-3 shrink-0" />
            <span className="truncate">Q3 Revenue Summary</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-[10px] text-zinc-500">
            <MessageSquare className="h-3 w-3 shrink-0 text-zinc-400" />
            <span className="truncate">HR Benefits Policy</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-[10px] text-zinc-500">
            <MessageSquare className="h-3 w-3 shrink-0 text-zinc-400" />
            <span className="truncate">Onboarding Guide</span>
          </div>
        </div>

        {/* Mini Chat Thread & Input */}
        <div className="flex flex-col justify-between p-3 bg-white">
          <div className="space-y-2">
            {/* User Bubble */}
            <div className="flex justify-end">
              <div className="rounded-xl rounded-tr-xs bg-zinc-900 px-2.5 py-1.5 text-[10.5px] text-white max-w-[85%]">
                Summarize Q3 enterprise revenue growth
              </div>
            </div>

            {/* Assistant Bubble */}
            <div className="flex justify-start">
              <div className="rounded-xl rounded-tl-xs border border-zinc-200/80 bg-zinc-50/80 px-2.5 py-2 max-w-[92%] space-y-1.5">
                <p className="text-[10.5px] leading-snug text-zinc-700">
                  Enterprise ARR rose <span className="font-semibold text-zinc-900">34% YoY</span>,
                  driven by API tier upgrades in Q3.
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 border border-emerald-200/60 px-1.5 py-0.5 text-[8.5px] font-medium text-emerald-700">
                    <Sparkles className="h-2 w-2" />
                    RAG Context
                  </span>
                  <span className="text-[8.5px] font-medium text-zinc-400">
                    gpt-4o
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Mini Composer */}
          <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-zinc-200/90 bg-zinc-50/60 px-2.5 py-1.5">
            <span className="text-[10px] text-zinc-400 truncate">
              Ask a follow-up question...
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="inline-flex items-center gap-1 rounded-md border border-accent/25 bg-accent/10 px-1.5 py-0.5 text-[9px] font-semibold text-accent">
                RAG On
              </span>
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-zinc-900 text-white">
                <Send className="h-2.5 w-2.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- 5. Context Memory & Preferences Illustration (mirrors /dashboard/settings + threads) ---- */
export function SearchIllustration() {
  return (
    <div className="w-[92%] max-w-[460px] rounded-t-xl border border-b-0 border-zinc-200/90 bg-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)] overflow-hidden self-end">
      {/* Workspace Preferences Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 bg-zinc-50/80 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <SlidersHorizontal className="h-3 w-3 text-accent" />
          <span className="text-[10px] font-semibold text-zinc-700">
            Workspace Memory
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200/80 bg-white px-1.5 py-0.5 text-[9px] font-medium text-zinc-600">
            <Database className="h-2.5 w-2.5 text-zinc-400" />
            Top-K: 5
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200/80 bg-white px-1.5 py-0.5 text-[9px] font-medium text-zinc-600">
            Temp: 0.2
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200/70 bg-emerald-50/80 px-1.5 py-0.5 text-[9px] font-medium text-emerald-700">
            Auto-Fallback
          </span>
        </div>
      </div>

      {/* Multi-turn Context Continuity */}
      <div className="p-3 space-y-2">
        <div className="flex items-center justify-between rounded-lg border border-zinc-100 bg-zinc-50/60 px-2.5 py-1.5">
          <div className="flex items-center gap-2 min-w-0">
            <History className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
            <span className="truncate text-[10.5px] text-zinc-600">
              Turn 1: &ldquo;Compare our Standard PPO and HDHP plans&rdquo;
            </span>
          </div>
          <span className="shrink-0 text-[9px] font-medium text-zinc-400 ml-2">
            3 chunks cached
          </span>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-accent/20 bg-accent/5 px-2.5 py-2">
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-accent" />
            <div className="min-w-0">
              <p className="truncate text-[10.5px] font-medium text-zinc-800">
                Turn 2: &ldquo;Which one covers out-of-state dental?&rdquo;
              </p>
              <p className="text-[9.5px] text-zinc-500">
                Reusing prior thread context &amp; workspace preferences
              </p>
            </div>
          </div>
          <span className="shrink-0 rounded-full border border-emerald-200/70 bg-white px-2 py-0.5 text-[9px] font-semibold text-emerald-700 ml-2">
            Synced
          </span>
        </div>
      </div>
    </div>
  );
}
