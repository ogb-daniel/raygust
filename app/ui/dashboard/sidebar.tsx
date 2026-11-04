"use client";

import WorkspaceSwitcher from "./workspace-switcher";
import SidebarSearch from "./sidebar-search";
import SidebarNav from "./sidebar-nav";
import type { UserResponse } from "@/lib/api/client";

export default function Sidebar({ user }: { user?: UserResponse }) {
  return (
    <aside className="w-64 shrink-0 h-screen p-4 flex flex-col gap-3">
      <WorkspaceSwitcher user={user} />
      <SidebarSearch />

      <div className="pt-1">
        <SidebarNav />
      </div>
    </aside>
  );
}
