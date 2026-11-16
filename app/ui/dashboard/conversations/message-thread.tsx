"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import {
  Sparkles,
  Bot,
  User,
  Copy,
  Check,
  Search,
  FileText,
  HelpCircle,
  Lightbulb,
} from "lucide-react";
import { type ChatMessage } from "@/lib/stores/conversations";

interface MessageThreadProps {
  messages: ChatMessage[];
  isGenerating: boolean;
  isLoading?: boolean;
  onSelectPrompt?: (prompt: string) => void;
}

// Suggested prompt starter cards for empty conversation
const STARTER_PROMPTS = [
  {
    icon: FileText,
    title: "Summarize files",
    prompt: "Give me a quick overview of what these files are about.",
  },
  {
    icon: Lightbulb,
    title: "Key takeaways",
    prompt: "What are the most important points I should know?",
  },
  {
    icon: HelpCircle,
    title: "Find answers",
    prompt: "What are the main conclusions and recommendations?",
  },
];

/**
 * Formats ISO timestamp to human-readable time (e.g. 10:42 AM)
 */
function formatTime(isoString: string): string {
  try {
    const d = new Date(isoString);
    return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  } catch {
    return "";
  }
}

/**
 * Lightweight inline text formatter supporting code blocks, inline code, bold, and paragraphs
 */
function FormattedMessageContent({ content }: { content: string }) {
  // Check if content has code blocks
  const parts = useMemo(() => {
    const blocks: { type: "code" | "text"; content: string; lang?: string }[] =
      [];
    const codeBlockRegex = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = codeBlockRegex.exec(content)) !== null) {
      if (match.index > lastIndex) {
        blocks.push({
          type: "text",
          content: content.slice(lastIndex, match.index),
        });
      }
      blocks.push({
        type: "code",
        lang: match[1] || "text",
        content: match[2].trimEnd(),
      });
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < content.length) {
      blocks.push({
        type: "text",
        content: content.slice(lastIndex),
      });
    }

    return blocks;
  }, [content]);

  return (
    <div className="space-y-3 leading-relaxed break-words text-sm">
      {parts.map((part, idx) => {
        if (part.type === "code") {
          return (
            <div
              key={idx}
              className="my-2 rounded-xl bg-zinc-900 text-zinc-100 p-3.5 font-mono text-xs overflow-x-auto shadow-inner border border-zinc-800"
            >
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-800 text-[10px] text-zinc-400 font-sans">
                <span className="uppercase font-semibold tracking-wider">
                  {part.lang}
                </span>
              </div>
              <pre>
                <code>{part.content}</code>
              </pre>
            </div>
          );
        }

        // Render plain text paragraphs with inline formatting
        const paragraphs = part.content.split("\n\n");
        return (
          <div key={idx} className="space-y-2">
            {paragraphs.map((p, pIdx) => {
              const lines = p.split("\n");
              return (
                <p key={pIdx} className="whitespace-pre-wrap">
                  {lines.map((line, lIdx) => (
                    <span key={lIdx}>
                      {line}
                      {lIdx < lines.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

export default function MessageThread({
  messages,
  isGenerating,
  isLoading,
  onSelectPrompt,
}: MessageThreadProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Auto-scroll to bottom on message update or generation state change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isGenerating]);

  const handleCopy = (messageId: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(messageId);
    setTimeout(() => {
      setCopiedId((curr) => (curr === messageId ? null : curr));
    }, 2000);
  };

  if (isLoading) {
    return (
      <div className="flex-1 p-6 space-y-4 animate-pulse overflow-hidden">
        <div className="flex items-start gap-3 max-w-[70%]">
          <div className="h-7 w-7 rounded-xl bg-zinc-100 shrink-0" />
          <div className="h-14 w-full bg-zinc-100 rounded-2xl rounded-tl-xs" />
        </div>
        <div className="flex items-end justify-end max-w-[60%] ml-auto">
          <div className="h-10 w-full bg-zinc-100 rounded-2xl rounded-tr-xs" />
        </div>
        <div className="flex items-start gap-3 max-w-[80%]">
          <div className="h-7 w-7 rounded-xl bg-zinc-100 shrink-0" />
          <div className="h-20 w-full bg-zinc-100 rounded-2xl rounded-tl-xs" />
        </div>
      </div>
    );
  }

  // Empty state when conversation has no messages yet
  if (messages.length === 0 && !isGenerating) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 text-center select-none overflow-y-auto">
        <div className="max-w-md w-full space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-bold tracking-tight text-zinc-900">
              Ask anything about your files
            </h3>
            <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed max-w-sm mx-auto">
              Get clear answers, summaries, and key takeaways directly from your uploaded files.
            </p>
          </div>

          {/* Starter prompts */}
          <div className="grid grid-cols-1 gap-2.5 pt-2 text-left">
            {STARTER_PROMPTS.map((item, i) => {
              const Icon = item.icon;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => onSelectPrompt?.(item.prompt)}
                  className="cursor-pointer group flex items-start gap-3 rounded-xl border border-zinc-200/80 bg-white p-3.5 shadow-2xs hover:border-zinc-300 hover:bg-zinc-50/80 transition-all text-left"
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600 group-hover:bg-zinc-200/80 group-hover:text-zinc-900 transition-colors">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-zinc-800 group-hover:text-zinc-900">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-xs text-zinc-500 line-clamp-1 group-hover:text-zinc-600">
                      {item.prompt}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
      {messages.map((message) => {
        const isUser = message.role === "user";

        if (isUser) {
          return (
            <div
              key={message.id}
              className="flex flex-col items-end space-y-1.5"
            >
              <div className="flex items-end gap-2 max-w-[85%] sm:max-w-[75%]">
                <div className="rounded-2xl rounded-tr-xs bg-zinc-900 px-4 py-2.5 text-sm leading-relaxed text-white shadow-2xs">
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
                <div className="hidden sm:flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-200 text-zinc-700 text-xs font-medium">
                  <User className="h-3.5 w-3.5" />
                </div>
              </div>
              <span className="text-[10px] text-zinc-400 font-medium pr-1 select-none">
                {formatTime(message.createdAt)}
              </span>
            </div>
          );
        }

        // Assistant Message
        const isCopied = copiedId === message.id;

        return (
          <div
            key={message.id}
            className="flex flex-col items-start space-y-1.5"
          >
            <div className="flex items-start gap-2.5 max-w-[92%] sm:max-w-[85%]">
              {/* Bot Avatar */}
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-zinc-100 border border-zinc-200/80 text-zinc-700 shadow-2xs">
                <Bot className="h-4 w-4" />
              </div>

              {/* Message Bubble */}
              <div className="flex-1 min-w-0 rounded-2xl rounded-tl-xs border border-zinc-200/80 bg-zinc-50/70 px-4 py-3.5 text-zinc-900 shadow-2xs">
                <FormattedMessageContent content={message.content} />
              </div>
            </div>

            {/* Assistant Metadata & Actions Footer */}
            <div className="flex flex-wrap items-center gap-2 pl-9 pt-0.5 select-none text-xs">
              {/* Model Pill */}
              {message.modelUsed && (
                <span className="inline-flex items-center rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[10px] text-zinc-600">
                  {message.modelUsed}
                </span>
              )}

              {/* Timestamp */}
              <span className="text-[10px] text-zinc-400 font-medium">
                {formatTime(message.createdAt)}
              </span>

              {/* Copy Button */}
              <button
                type="button"
                onClick={() => handleCopy(message.id, message.content)}
                title="Copy response to clipboard"
                className="cursor-pointer inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors"
              >
                {isCopied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-600" />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        );
      })}

      {/* Typing Indicator */}
      {isGenerating && (
        <div className="flex items-start gap-2.5 max-w-[85%]">
          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-zinc-100 border border-zinc-200/80 text-zinc-700 shadow-2xs">
            <Bot className="h-4 w-4" />
          </div>
          <div className="rounded-2xl rounded-tl-xs border border-zinc-200/80 bg-zinc-50/70 px-4 py-3 text-xs text-zinc-500 shadow-2xs flex items-center gap-2">
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 animate-bounce" />
            </div>
            <span className="text-zinc-500 font-medium">
              Searching your files...
            </span>
          </div>
        </div>
      )}

      {/* Anchor for auto-scroll */}
      <div ref={bottomRef} className="h-1" />
    </div>
  );
}
