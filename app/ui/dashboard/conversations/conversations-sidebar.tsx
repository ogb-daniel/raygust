"use client";

import { useState, useMemo, useEffect } from "react";
import { Button, Modal } from "@heroui/react";
import {
  Plus,
  Search,
  X,
  MoreHorizontal,
  Edit2,
  Trash2,
  MessageSquare,
  AlertCircle,
} from "lucide-react";
import {
  useConversationsStore,
  type ConversationSession,
} from "@/lib/stores/conversations";

function groupConversations(conversations: ConversationSession[]) {
  const groups: {
    today: ConversationSession[];
    yesterday: ConversationSession[];
    last7Days: ConversationSession[];
    older: ConversationSession[];
  } = {
    today: [],
    yesterday: [],
    last7Days: [],
    older: [],
  };

  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterdayStart = new Date(todayStart);
  yesterdayStart.setDate(yesterdayStart.getDate() - 1);
  const sevenDaysAgoStart = new Date(todayStart);
  sevenDaysAgoStart.setDate(sevenDaysAgoStart.getDate() - 7);

  for (const conv of conversations) {
    const convDate = new Date(conv.updatedAt || conv.createdAt);

    if (convDate >= todayStart) {
      groups.today.push(conv);
    } else if (convDate >= yesterdayStart) {
      groups.yesterday.push(conv);
    } else if (convDate >= sevenDaysAgoStart) {
      groups.last7Days.push(conv);
    } else {
      groups.older.push(conv);
    }
  }

  return groups;
}

interface ConversationsSidebarProps {
  initialConversationId?: string;
}

export default function ConversationsSidebar({
  initialConversationId,
}: ConversationsSidebarProps) {
  const {
    conversations,
    activeConversationId,
    setActiveConversationId,
    startNewChat,
    deleteConversation,
    renameConversation,
    fetchServerConversations,
    isLoadingConversations,
  } = useConversationsStore();

  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Rename state
  const [convToRename, setConvToRename] = useState<ConversationSession | null>(
    null,
  );
  const [newTitle, setNewTitle] = useState("");

  // Delete state
  const [convToDelete, setConvToDelete] = useState<ConversationSession | null>(
    null,
  );

  // Active menu popover state
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    fetchServerConversations();
    if (initialConversationId) {
      setActiveConversationId(initialConversationId);
    }
  }, [fetchServerConversations, initialConversationId, setActiveConversationId]);

  // Filter conversations by search query
  const filteredConversations = useMemo(() => {
    if (!searchQuery.trim()) return conversations;
    return conversations.filter((c) =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase().trim()),
    );
  }, [conversations, searchQuery]);

  const groups = useMemo(() => {
    return groupConversations(filteredConversations);
  }, [filteredConversations]);

  const handleStartRename = (conv: ConversationSession) => {
    setOpenMenuId(null);
    setConvToRename(conv);
    setNewTitle(conv.title);
  };

  const handleSaveRename = () => {
    if (convToRename && newTitle.trim()) {
      renameConversation(convToRename.id, newTitle.trim());
      setConvToRename(null);
    }
  };

  const handleStartDelete = (conv: ConversationSession) => {
    setOpenMenuId(null);
    setConvToDelete(conv);
  };

  const handleConfirmDelete = () => {
    if (convToDelete) {
      deleteConversation(convToDelete.id);
      setConvToDelete(null);
    }
  };

  if (!mounted) {
    return (
      <div className="w-full lg:w-72 shrink-0 rounded-3xl border border-zinc-200/80 bg-white p-4 h-[650px] flex flex-col gap-3">
        <div className="h-6 w-24 bg-zinc-100 rounded-lg animate-pulse" />
        <div className="h-8 w-full bg-zinc-100 rounded-xl animate-pulse mt-1" />
        <div className="space-y-2 mt-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="h-9 w-full bg-zinc-100 rounded-xl animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full lg:w-72 shrink-0 flex flex-col rounded-3xl border border-zinc-200/80 bg-white shadow-xs overflow-hidden ">
      {/* Top Header */}
      <div className="p-4 border-b border-zinc-100 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-zinc-900 tracking-tight">
            Recent
          </h2>
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            onPress={() => startNewChat()}
            className="cursor-pointer h-7 w-7 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg"
            aria-label="Create new conversation"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {/* Search input */}
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search recent..."
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 pl-8 pr-7 py-1.5 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-hidden transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 cursor-pointer p-0.5"
              aria-label="Clear search"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {isLoadingConversations && conversations.length === 0 ? (
          <div className="space-y-2 py-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-9 w-full bg-zinc-100 rounded-xl animate-pulse"
              />
            ))}
          </div>
        ) : conversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-3 text-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-400 mb-2.5">
              <MessageSquare className="h-5 w-5" />
            </div>
            <p className="text-xs font-semibold text-zinc-800">
              No conversations yet
            </p>
            <p className="text-[11px] text-zinc-400 mt-0.5 mb-3">
              Start your first chat to ask questions about your files.
            </p>
            <Button
              variant="outline"
              size="sm"
              onPress={() => startNewChat()}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 shadow-2xs hover:bg-zinc-50"
            >
              <Plus className="h-3 w-3" />
              <span>Start Chat</span>
            </Button>
          </div>
        ) : filteredConversations.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-xs text-zinc-400">No matching conversations</p>
            <button
              onClick={() => setSearchQuery("")}
              className="text-[11px] text-accent font-medium mt-1 hover:underline cursor-pointer"
            >
              Clear filter
            </button>
          </div>
        ) : (
          <>
            {/* Today Group */}
            {groups.today.length > 0 && (
              <div className="space-y-1">
                <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider px-2 py-0.5 block select-none">
                  Today
                </span>
                {groups.today.map((conv) => (
                  <ConversationItem
                    key={conv.id}
                    conv={conv}
                    isActive={conv.id === activeConversationId}
                    isMenuOpen={openMenuId === conv.id}
                    onSelect={() => {
                      setActiveConversationId(conv.id);
                      setOpenMenuId(null);
                    }}
                    onToggleMenu={(e) => {
                      e.stopPropagation();
                      setOpenMenuId(openMenuId === conv.id ? null : conv.id);
                    }}
                    onRename={() => handleStartRename(conv)}
                    onDelete={() => handleStartDelete(conv)}
                  />
                ))}
              </div>
            )}

            {/* Yesterday Group */}
            {groups.yesterday.length > 0 && (
              <div className="space-y-1">
                <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider px-2 py-0.5 block select-none">
                  Yesterday
                </span>
                {groups.yesterday.map((conv) => (
                  <ConversationItem
                    key={conv.id}
                    conv={conv}
                    isActive={conv.id === activeConversationId}
                    isMenuOpen={openMenuId === conv.id}
                    onSelect={() => {
                      setActiveConversationId(conv.id);
                      setOpenMenuId(null);
                    }}
                    onToggleMenu={(e) => {
                      e.stopPropagation();
                      setOpenMenuId(openMenuId === conv.id ? null : conv.id);
                    }}
                    onRename={() => handleStartRename(conv)}
                    onDelete={() => handleStartDelete(conv)}
                  />
                ))}
              </div>
            )}

            {/* Previous 7 Days Group */}
            {groups.last7Days.length > 0 && (
              <div className="space-y-1">
                <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider px-2 py-0.5 block select-none">
                  7 days ago
                </span>
                {groups.last7Days.map((conv) => (
                  <ConversationItem
                    key={conv.id}
                    conv={conv}
                    isActive={conv.id === activeConversationId}
                    isMenuOpen={openMenuId === conv.id}
                    onSelect={() => {
                      setActiveConversationId(conv.id);
                      setOpenMenuId(null);
                    }}
                    onToggleMenu={(e) => {
                      e.stopPropagation();
                      setOpenMenuId(openMenuId === conv.id ? null : conv.id);
                    }}
                    onRename={() => handleStartRename(conv)}
                    onDelete={() => handleStartDelete(conv)}
                  />
                ))}
              </div>
            )}

            {/* Older Group */}
            {groups.older.length > 0 && (
              <div className="space-y-1">
                <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider px-2 py-0.5 block select-none">
                  Older
                </span>
                {groups.older.map((conv) => (
                  <ConversationItem
                    key={conv.id}
                    conv={conv}
                    isActive={conv.id === activeConversationId}
                    isMenuOpen={openMenuId === conv.id}
                    onSelect={() => {
                      setActiveConversationId(conv.id);
                      setOpenMenuId(null);
                    }}
                    onToggleMenu={(e) => {
                      e.stopPropagation();
                      setOpenMenuId(openMenuId === conv.id ? null : conv.id);
                    }}
                    onRename={() => handleStartRename(conv)}
                    onDelete={() => handleStartDelete(conv)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Rename Modal */}
      {convToRename && (
        <Modal.Root
          isOpen={!!convToRename}
          onOpenChange={(open) => !open && setConvToRename(null)}
        >
          <Modal.Backdrop>
            <Modal.Container size="sm">
              <Modal.Dialog className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-2xl">
                <Modal.Header className="flex flex-row items-center justify-between w-full text-left pb-3 border-b border-zinc-100 pr-8">
                  <Modal.Heading className="text-base font-semibold text-zinc-900 text-left">
                    Rename Conversation
                  </Modal.Heading>
                  <Modal.CloseTrigger />
                </Modal.Header>
                <Modal.Body className="py-4 space-y-3">
                  <label className="text-xs font-medium text-zinc-600 block">
                    Conversation Title
                  </label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleSaveRename();
                      }
                    }}
                    placeholder="Enter new title..."
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-900 focus:bg-white focus:border-zinc-400 focus:outline-hidden"
                    autoFocus
                  />
                </Modal.Body>
                <Modal.Footer className="flex items-center justify-end gap-2 pt-3 border-t border-zinc-100">
                  <Button
                    variant="ghost"
                    onPress={() => setConvToRename(null)}
                    className="cursor-pointer text-xs rounded-xl px-3 py-1.5 text-zinc-600 border-0"
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="outline"
                    onPress={handleSaveRename}
                    className="cursor-pointer text-xs rounded-xl border border-zinc-900 bg-zinc-900 text-white px-3.5 py-1.5 font-medium hover:bg-zinc-800"
                  >
                    Save Title
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal.Root>
      )}

      {/* Delete Confirmation Modal */}
      {convToDelete && (
        <Modal.Root
          isOpen={!!convToDelete}
          onOpenChange={(open) => !open && setConvToDelete(null)}
        >
          <Modal.Backdrop>
            <Modal.Container size="sm">
              <Modal.Dialog className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-2xl">
                <Modal.Header className="flex flex-row items-center justify-between w-full text-left pb-3 border-b border-zinc-100 pr-8">
                  <div className="flex items-center gap-2.5 text-rose-600 text-left">
                    <Trash2 className="h-4 w-4 shrink-0" />
                    <Modal.Heading className="text-base font-semibold text-zinc-900 text-left">
                      Delete Conversation
                    </Modal.Heading>
                  </div>
                  <Modal.CloseTrigger />
                </Modal.Header>
                <Modal.Body className="py-4 space-y-2">
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    Are you sure you want to delete{" "}
                    <span className="font-semibold text-zinc-900">
                      &ldquo;{convToDelete.title}&rdquo;
                    </span>
                    ? This will delete all messages in this conversation.
                  </p>
                </Modal.Body>
                <Modal.Footer className="flex items-center justify-end gap-2 pt-3 border-t border-zinc-100">
                  <Button
                    variant="ghost"
                    onPress={() => setConvToDelete(null)}
                    className="cursor-pointer text-xs rounded-xl px-3 py-1.5 text-zinc-600 border-0"
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="outline"
                    onPress={handleConfirmDelete}
                    className="cursor-pointer text-xs rounded-xl border border-rose-600 bg-rose-600 text-white px-3.5 py-1.5 font-medium hover:bg-rose-700"
                  >
                    Delete Chat
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal.Root>
      )}
    </div>
  );
}

function ConversationItem({
  conv,
  isActive,
  isMenuOpen,
  onSelect,
  onToggleMenu,
  onRename,
  onDelete,
}: {
  conv: ConversationSession;
  isActive: boolean;
  isMenuOpen: boolean;
  onSelect: () => void;
  onToggleMenu: (e: React.MouseEvent) => void;
  onRename: () => void;
  onDelete: () => void;
}) {
  return (
    <div
      onClick={onSelect}
      className={`group relative flex items-center justify-between rounded-xl px-2.5 py-2 text-xs transition-all cursor-pointer ${
        isActive
          ? "bg-zinc-100 text-zinc-900 font-semibold border border-zinc-200/80 shadow-2xs"
          : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50/80 border border-transparent"
      }`}
    >
      <span className="truncate flex-1 pr-2">{conv.title}</span>

      {/* Options Dropdown Trigger Button */}
      <div className="relative shrink-0">
        <button
          onClick={onToggleMenu}
          className={`cursor-pointer p-1 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-200/60 transition-all ${
            isActive || isMenuOpen
              ? "opacity-100"
              : "opacity-0 group-hover:opacity-100"
          }`}
          aria-label="Conversation options"
        >
          <MoreHorizontal className="h-3.5 w-3.5" />
        </button>

        {/* Options Menu Dropdown Popover */}
        {isMenuOpen && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-full mt-1 w-32 rounded-xl border border-zinc-200/80 bg-white p-1 shadow-lg z-20 text-xs space-y-0.5 animate-in fade-in zoom-in-95 duration-100"
          >
            <button
              onClick={onRename}
              className="cursor-pointer flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-zinc-700 hover:bg-zinc-100 transition-colors text-left"
            >
              <Edit2 className="h-3 w-3 text-zinc-400" />
              <span>Rename</span>
            </button>
            <button
              onClick={onDelete}
              className="cursor-pointer flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-rose-600 hover:bg-rose-50 transition-colors text-left"
            >
              <Trash2 className="h-3 w-3" />
              <span>Delete</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
