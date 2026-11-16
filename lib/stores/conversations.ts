import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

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
  setActiveConversationId: (id: string | null) => void;
  startNewChat: () => void;
  createConversation: () => string;
  createConversationWithServerId: (params: CreateConversationParams) => void;
  addMessage: (
    conversationId: string,
    message: Omit<ChatMessage, "id" | "createdAt">,
  ) => ChatMessage;
  deleteConversation: (id: string) => void;
  renameConversation: (id: string, newTitle: string) => void;
  clearAllConversations: () => void;
}

export const useConversationsStore = create<ConversationsState>()(
  persist(
    (set, get) => ({
      conversations: [],
      activeConversationId: null,

      setActiveConversationId: (id) => set({ activeConversationId: id }),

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

      deleteConversation: (id) => {
        set((state) => {
          const nextConvs = state.conversations.filter((c) => c.id !== id);
          const nextActiveId =
            state.activeConversationId === id
              ? (nextConvs[0]?.id ?? null)
              : state.activeConversationId;
          return {
            conversations: nextConvs,
            activeConversationId: nextActiveId,
          };
        });
      },

      renameConversation: (id, newTitle) => {
        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === id ? { ...c, title: newTitle.trim() || c.title } : c,
          ),
        }));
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
