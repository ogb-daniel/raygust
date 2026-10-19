"use client";

import WorkspaceSwitcher from "./workspace-switcher";
import SidebarSearch from "./sidebar-search";
import SidebarNav from "./sidebar-nav";
import type { UserResponse } from "@/lib/api/client";

export default function Sidebar({ user }: { user?: UserResponse }) {
  return (
    <aside className="w-64 shrink-0 h-screen p-4 flex flex-col justify-between">
      <div className="flex flex-col gap-3">
        <WorkspaceSwitcher user={user} />
        <SidebarSearch />

        <div className="pt-2">
          <SidebarNav />
        </div>
      </div>

      <div className="pt-4 border-t border-zinc-200/60">
        <div className="h-12 rounded-xl bg-zinc-200/30 border border-dashed border-zinc-300 flex items-center px-3 text-xs text-zinc-400">
          User profile (upcoming)
        </div>
      </div>
    </aside>
  );
}
