import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  listConversationsAction,
  getConversationAction,
  deleteConversationAction,
  renameConversationAction,
} from "@/lib/chat/actions";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  modelUsed?: string;
  contextInjected?: boolean;
}

export interface ConversationSession {
  id: string; // Server-assigned conversation UUID
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
  useRag?: boolean;
}

interface CreateConversationParams {
  id: string;
  query: string;
  answer: string;
  modelUsed?: string;
  contextInjected?: boolean;
}

interface ConversationsState {
  conversations: ConversationSession[];
  activeConversationId: string | null;
  isLoadingConversations: boolean;
  isLoadingMessages: boolean;

  setActiveConversationId: (id: string | null) => void;
  startNewChat: () => void;
  createConversation: () => string;
  createConversationWithServerId: (params: CreateConversationParams) => void;
  addMessage: (
    conversationId: string,
    message: Omit<ChatMessage, "id" | "createdAt">,
  ) => ChatMessage;

  // Server synchronization
  fetchServerConversations: () => Promise<void>;
  loadConversationMessages: (conversationId: string) => Promise<void>;
  deleteConversation: (id: string) => Promise<void>;
  renameConversation: (id: string, newTitle: string) => Promise<void>;
  clearAllConversations: () => void;
}

export const useConversationsStore = create<ConversationsState>()(
  persist(
    (set, get) => ({
      conversations: [],
      activeConversationId: null,
      isLoadingConversations: false,
      isLoadingMessages: false,

      setActiveConversationId: (id) => {
        set({ activeConversationId: id });
        if (id) {
          // If messages are not loaded yet or empty, fetch them from server
          const current = get().conversations.find((c) => c.id === id);
          if (!current || current.messages.length === 0) {
            get().loadConversationMessages(id);
          }
        }
      },

      startNewChat: () => set({ activeConversationId: null }),

      // Legacy alias for startNewChat
      createConversation: () => {
        set({ activeConversationId: null });
        return "";
      },

      /**
       * Registers a newly created conversation using the server-returned conversation_id
       */
      createConversationWithServerId: ({
        id,
        query,
        answer,
        modelUsed,
        contextInjected,
      }) => {
        const now = new Date().toISOString();
        const title =
          query.length > 36 ? `${query.slice(0, 36).trim()}...` : query;

        const userMsg: ChatMessage = {
          id: crypto.randomUUID(),
          role: "user",
          content: query,
          createdAt: now,
        };

        const assistantMsg: ChatMessage = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: answer,
          modelUsed,
          contextInjected,
          createdAt: now,
        };

        const newConv: ConversationSession = {
          id,
          title,
          createdAt: now,
          updatedAt: now,
          messages: [userMsg, assistantMsg],
          useRag: true,
        };

        set((state) => ({
          conversations: [
            newConv,
            ...state.conversations.filter((c) => c.id !== id),
          ],
          activeConversationId: id,
        }));
      },

      addMessage: (conversationId, message) => {
        const id = crypto.randomUUID();
        const now = new Date().toISOString();
        const fullMessage: ChatMessage = {
          ...message,
          id,
          createdAt: now,
        };

        set((state) => ({
          conversations: state.conversations.map((conv) => {
            if (conv.id === conversationId) {
              return {
                ...conv,
                updatedAt: now,
                messages: [...conv.messages, fullMessage],
              };
            }
            return conv;
          }),
        }));

        return fullMessage;
      },

      fetchServerConversations: async () => {
        set({ isLoadingConversations: true });
        try {
          const serverList = await listConversationsAction();
          if (!serverList || !Array.isArray(serverList)) {
            set({ isLoadingConversations: false });
            return;
          }

          set((state) => {
            const existingMap = new Map(state.conversations.map((c) => [c.id, c]));

            const merged = serverList.map((item: any) => {
              const id = String(item.id ?? item.conversation_id);
              const existing = existingMap.get(id);
              if (existing) {
                return {
                  ...existing,
                  title: String(item.title ?? item.name ?? existing.title),
                  updatedAt: String(item.updated_at ?? existing.updatedAt),
                };
              }

              return {
                id,
                title: String(item.title ?? item.name ?? "New Chat"),
                createdAt: String(item.created_at ?? item.updated_at ?? new Date().toISOString()),
                updatedAt: String(item.updated_at ?? item.created_at ?? new Date().toISOString()),
                messages: [],
                useRag: true,
              };
            });

            return {
              conversations: merged,
              isLoadingConversations: false,
            };
          });
        } catch (error) {
          console.error("Error syncing server conversations:", error);
          set({ isLoadingConversations: false });
        }
      },

      loadConversationMessages: async (conversationId: string) => {
        set({ isLoadingMessages: true });
        try {
          const details = (await getConversationAction(conversationId)) as Record<string, any>;
          if (details && Array.isArray(details.messages)) {
            const mappedMessages: ChatMessage[] = details.messages.map((m: any, idx: number) => ({
              id: String(m.id ?? `msg-${idx}`),
              role: m.role === "user" ? ("user" as const) : ("assistant" as const),
              content: String(m.content ?? ""),
              createdAt: String(m.created_at ?? new Date().toISOString()),
              modelUsed: typeof m.model_used === "string" ? m.model_used : undefined,
            }));

            set((state) => ({
              conversations: state.conversations.map((c) =>
                c.id === conversationId
                  ? {
                      ...c,
                      title: String(details.title ?? details.name ?? c.title),
                      updatedAt: String(details.updated_at ?? c.updatedAt),
                      messages: mappedMessages,
                    }
                  : c,
              ),
              isLoadingMessages: false,
            }));
          } else {
            set({ isLoadingMessages: false });
          }
        } catch (error) {
          console.error("Error loading conversation messages:", error);
          set({ isLoadingMessages: false });
        }
      },

      deleteConversation: async (id: string) => {
        // Optimistic removal locally
        set((state) => {
          const nextConvs = state.conversations.filter((c) => c.id !== id);
          const nextActiveId =
            state.activeConversationId === id ? null : state.activeConversationId;
          return {
            conversations: nextConvs,
            activeConversationId: nextActiveId,
          };
        });

        // Call server DELETE endpoint
        try {
          await deleteConversationAction(id);
        } catch (error) {
          console.error("Error deleting conversation on server:", error);
        }
      },

      renameConversation: async (id, newTitle) => {
        const trimmed = newTitle.trim();
        if (!trimmed) return;

        const prevTitle = get().conversations.find((c) => c.id === id)?.title;

        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === id ? { ...c, title: trimmed } : c,
          ),
        }));

        try {
          const updated = await renameConversationAction(id, trimmed);
          set((state) => ({
            conversations: state.conversations.map((c) =>
              c.id === id ? { ...c, title: updated.title } : c,
            ),
          }));
        } catch (error) {
          console.error("Error renaming conversation on server:", error);
          if (prevTitle) {
            set((state) => ({
              conversations: state.conversations.map((c) =>
                c.id === id ? { ...c, title: prevTitle } : c,
              ),
            }));
          }
        }
      },

      clearAllConversations: () => {
        set({ conversations: [], activeConversationId: null });
      },
    }),
    {
      name: "raygust-conversations-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
