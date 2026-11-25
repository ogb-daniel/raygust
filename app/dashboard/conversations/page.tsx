import type { Metadata } from "next";
import ConversationsSidebar from "@/app/ui/dashboard/conversations/conversations-sidebar";
import ChatPlayground from "@/app/ui/dashboard/conversations/chat-playground";

export const metadata: Metadata = {
  title: "Conversations",
  description:
    "Interactive RAG chat playground. Query indexed documents, inspect retrieved vector context, and evaluate multi-LLM responses.",
  openGraph: {
    title: "Conversations | Raygust Dashboard",
    description:
      "Interactive RAG chat playground. Query indexed documents, inspect retrieved vector context, and evaluate multi-LLM responses.",
  },
};

interface ConversationsPageProps {
  searchParams?: Promise<{ id?: string }>;
}

export default async function ConversationsPage({
  searchParams,
}: ConversationsPageProps) {
  const resolvedParams = searchParams ? await searchParams : {};
  const selectedId = resolvedParams.id;

  return (
    <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-[640px] h-full">
      {/* Left Column: Recent Chats Sidebar */}
      <ConversationsSidebar initialConversationId={selectedId} />

      {/* Right Column: Title + Main Chat Workspace */}
      <ChatPlayground initialConversationId={selectedId} />
    </div>
  );
}
