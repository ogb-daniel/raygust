import ConversationsHeader from "@/app/ui/dashboard/conversations/conversations-header";
import ConversationsSidebar from "@/app/ui/dashboard/conversations/conversations-sidebar";

export default function ConversationsPage() {
  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Component 1: Header */}
      <ConversationsHeader />

      {/* Main Two-Panel Playground Layout */}
      <div className="flex flex-col lg:flex-row gap-5 flex-1 min-h-[640px]">
        {/* Component 1: Conversations Sidebar */}
        <ConversationsSidebar />

        {/* Right Area: Placeholder for Component 2 & 3 */}
        <div className="flex-1 flex flex-col rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/40 p-8 items-center justify-center text-center min-h-[400px]">
          <div className="max-w-md space-y-2">
            <h3 className="text-base font-semibold text-zinc-800">
              Interactive Chat Playground
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Select a conversation from the sidebar or click &ldquo;New Chat&rdquo; to test natural language queries against your indexed documents.
            </p>
            <div className="pt-3">
              <span className="inline-flex items-center rounded-lg bg-zinc-100 px-3 py-1 text-xs text-zinc-500 font-medium">
                Upcoming: Message Thread & Query Input (Component 2 & 3)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
