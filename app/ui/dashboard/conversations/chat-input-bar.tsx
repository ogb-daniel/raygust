"use client";

import { useState, useRef, useEffect, type KeyboardEvent } from "react";
import { ArrowUp, Loader2 } from "lucide-react";

interface ChatInputBarProps {
  onSendMessage: (query: string) => Promise<void>;
  isGenerating: boolean;
  externalQuery?: string;
  onClearExternalQuery?: () => void;
}

export default function ChatInputBar({
  onSendMessage,
  isGenerating,
  externalQuery,
  onClearExternalQuery,
}: ChatInputBarProps) {
  const [query, setQuery] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Sync external query if a starter prompt was clicked
  useEffect(() => {
    if (externalQuery) {
      setQuery(externalQuery);
      onClearExternalQuery?.();
      textareaRef.current?.focus();
    }
  }, [externalQuery, onClearExternalQuery]);

  // Adjust textarea height dynamically based on input
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        140,
      )}px`;
    }
  }, [query]);

  const handleSubmit = async () => {
    if (!query.trim() || isGenerating) return;
    const textToSend = query.trim();
    setQuery("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    await onSendMessage(textToSend);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="p-3 sm:p-4 border-t border-zinc-100 bg-white">
      <div className="relative flex flex-col rounded-2xl border border-zinc-200/80 bg-zinc-50/50 p-2.5 transition-all focus-within:border-zinc-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-zinc-900/5 shadow-2xs">
        {/* Text Input Area */}
        <textarea
          ref={textareaRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isGenerating}
          rows={1}
          placeholder="Ask a question about your files..."
          className="w-full resize-none bg-transparent px-2 py-1 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none disabled:opacity-50 leading-relaxed max-h-[140px]"
        />

        {/* Bottom Controls Bar */}
        <div className="flex items-center justify-between pt-2 px-1">
          {/* Keyboard shortcut hint */}
          <span className="text-[11px] text-zinc-400 select-none hidden sm:inline">
            Press <kbd className="font-mono text-[10px] bg-zinc-100 px-1 py-0.5 rounded border border-zinc-200 text-zinc-500">Enter</kbd> to send, <kbd className="font-mono text-[10px] bg-zinc-100 px-1 py-0.5 rounded border border-zinc-200 text-zinc-500">Shift + Enter</kbd> for new line
          </span>
          <span className="text-[11px] text-zinc-400 select-none sm:hidden">
            Enter to send
          </span>

          {/* Right Controls: Send Button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!query.trim() || isGenerating}
              className="cursor-pointer inline-flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-900 text-white transition-all hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed shadow-2xs active:scale-95"
            >
              {isGenerating ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ArrowUp className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
