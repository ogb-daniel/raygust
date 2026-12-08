"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button, Kbd } from "@heroui/react";
import { Search, X, Files, MessageSquare, Key, Loader2 } from "lucide-react";
import { globalSearchAction } from "@/lib/search/actions";
import type { GlobalSearchResponse } from "@/lib/api/client";

interface SidebarSearchProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
}

export default function SidebarSearch({
  placeholder = "Search",
  onSearch,
}: SidebarSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<GlobalSearchResponse | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const activeEl = document.activeElement;
      const isInputActive =
        activeEl instanceof HTMLInputElement ||
        activeEl instanceof HTMLTextAreaElement ||
        (activeEl as HTMLElement)?.isContentEditable;

      if (isInputActive && activeEl !== inputRef.current) return;

      if (e.key === "/" && !isInputActive) {
        e.preventDefault();
        inputRef.current?.focus();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (
        e.key === "Escape" &&
        document.activeElement === inputRef.current
      ) {
        inputRef.current?.blur();
        setIsFocused(false);
      }
    }

    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsFocused(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults(null);
      setIsSearching(false);
      return;
    }

    let cancelled = false;
    setIsSearching(true);
    const timer = setTimeout(async () => {
      try {
        const res = await globalSearchAction(trimmed, 5);
        if (!cancelled) {
          setResults(res);
        }
      } catch (err) {
        console.error("Global search failed:", err);
        if (!cancelled) {
          setResults({ query: trimmed, documents: [], conversations: [], api_keys: [] });
        }
      } finally {
        if (!cancelled) {
          setIsSearching(false);
        }
      }
    }, 220);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (onSearch) onSearch(val);
  };

  const handleClear = () => {
    setQuery("");
    setResults(null);
    if (onSearch) onSearch("");
    inputRef.current?.focus();
  };

  const navigateTo = (href: string) => {
    setIsFocused(false);
    setQuery("");
    setResults(null);
    router.push(href);
  };

  const showDropdown = isFocused && query.trim().length > 0;
  const totalHits =
    (results?.documents.length ?? 0) +
    (results?.conversations.length ?? 0) +
    (results?.api_keys.length ?? 0);

  return (
    <div ref={containerRef} className="relative w-full">
      <div
        onClick={() => inputRef.current?.focus()}
        className={`group relative flex w-full items-center gap-2.5 rounded-xl border bg-white px-3 py-2 text-sm shadow-2xs transition-all duration-150 cursor-text ${
          isFocused
            ? "border-accent/40 ring-2 ring-accent/15 shadow-xs"
            : "border-zinc-200/80 hover:border-zinc-300"
        }`}
      >
        {isSearching ? (
          <Loader2 className="h-4 w-4 shrink-0 animate-spin text-accent" />
        ) : (
          <Search
            className={`h-4 w-4 shrink-0 transition-colors duration-150 ${
              isFocused
                ? "text-accent"
                : "text-zinc-400 group-hover:text-zinc-500"
            }`}
          />
        )}

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none leading-none"
        />

        <div className="flex items-center shrink-0">
          {query ? (
            <Button
              isIconOnly
              size="sm"
              variant="ghost"
              onPress={handleClear}
              className="cursor-pointer h-6 w-6 min-w-6 p-0 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 transition-colors rounded-md"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          ) : (
            <Kbd
              className={`pointer-events-none inline-flex h-5 w-5 select-none items-center justify-center rounded-md border border-zinc-200/70 bg-zinc-100/70 text-[11px] font-medium text-zinc-400 transition-opacity duration-150 ${
                isFocused ? "opacity-30" : "opacity-100"
              }`}
            >
              /
            </Kbd>
          )}
        </div>
      </div>

      {showDropdown && (
        <div className="absolute left-0 right-0 top-full mt-2 z-50 max-h-80 overflow-y-auto rounded-2xl border border-zinc-200/90 bg-white p-2 shadow-xl shadow-zinc-900/10">
          {isSearching && !results ? (
            <div className="py-6 text-center text-xs text-zinc-400">
              Searching workspace...
            </div>
          ) : totalHits === 0 ? (
            <div className="py-6 text-center text-xs text-zinc-400">
              No results for &ldquo;{query.trim()}&rdquo;
            </div>
          ) : (
            <div className="space-y-3">
              {results && results.documents.length > 0 && (
                <div>
                  <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    Documents
                  </p>
                  <div className="space-y-0.5">
                    {results.documents.map((doc) => (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => navigateTo("/dashboard/documents")}
                        className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
                      >
                        <Files className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                        <span className="truncate flex-1 font-medium">
                          {doc.filename}
                        </span>
                        <span className="text-[10px] text-zinc-400 capitalize">
                          {doc.status}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results && results.conversations.length > 0 && (
                <div>
                  <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    Conversations
                  </p>
                  <div className="space-y-0.5">
                    {results.conversations.map((conv) => (
                      <button
                        key={conv.id}
                        type="button"
                        onClick={() =>
                          navigateTo(`/dashboard/conversations?id=${conv.id}`)
                        }
                        className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
                      >
                        <MessageSquare className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                        <span className="truncate flex-1 font-medium">
                          {conv.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results && results.api_keys.length > 0 && (
                <div>
                  <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    API Keys
                  </p>
                  <div className="space-y-0.5">
                    {results.api_keys.map((key) => (
                      <button
                        key={key.id}
                        type="button"
                        onClick={() => navigateTo("/dashboard/api-keys")}
                        className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
                      >
                        <Key className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                        <span className="truncate flex-1 font-medium">
                          {key.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
