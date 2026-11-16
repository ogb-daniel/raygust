import ConversationsSidebar from "@/app/ui/dashboard/conversations/conversations-sidebar";
import ChatPlayground from "@/app/ui/dashboard/conversations/chat-playground";

export default function ConversationsPage() {
  return (
    <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-[640px] h-full">
      {/* Left Column: Recent Chats Sidebar */}
      <ConversationsSidebar />

      {/* Right Column: Title + Main Chat Workspace */}
      <ChatPlayground />
    </div>
  );
}
