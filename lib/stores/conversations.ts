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
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
  useRag: boolean;
}

interface ConversationsState {
  conversations: ConversationSession[];
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
  createConversation: (title?: string) => string;
  addMessage: (
    conversationId: string,
    message: Omit<ChatMessage, "id" | "createdAt">,
  ) => ChatMessage;
  deleteConversation: (id: string) => void;
  renameConversation: (id: string, newTitle: string) => void;
  toggleUseRag: (conversationId: string, useRag: boolean) => void;
  clearAllConversations: () => void;
}

export const useConversationsStore = create<ConversationsState>()(
  persist(
    (set, get) => ({
      conversations: [],
      activeConversationId: null,

      setActiveConversationId: (id) => set({ activeConversationId: id }),

      createConversation: (title = "New Conversation") => {
        const id = crypto.randomUUID();
        const now = new Date().toISOString();
        const newConv: ConversationSession = {
          id,
          title,
          createdAt: now,
          updatedAt: now,
          messages: [],
          useRag: true,
        };
        set((state) => ({
          conversations: [newConv, ...state.conversations],
          activeConversationId: id,
        }));
        return id;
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
              // Auto-generate title from first user query if still default title
              let title = conv.title;
              if (
                conv.messages.length === 0 &&
                message.role === "user" &&
                (conv.title === "New Conversation" || conv.title === "New Chat")
              ) {
                title =
                  message.content.length > 36
                    ? `${message.content.slice(0, 36).trim()}...`
                    : message.content;
              }

              return {
                ...conv,
                title,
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

      toggleUseRag: (conversationId, useRag) => {
        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === conversationId ? { ...c, useRag } : c,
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
