"use client";

import { usePathname, useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import {
  BarChart3,
  Files,
  MessageSquare,
  Key,
  LineChart,
  Settings,
} from "lucide-react";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: BarChart3,
  },
  {
    id: "documents",
    label: "Documents",
    href: "/dashboard/documents",
    icon: Files,
  },
  {
    id: "conversations",
    label: "Conversations",
    href: "/dashboard/conversations",
    icon: MessageSquare,
  },
  {
    id: "api-keys",
    label: "API Keys",
    href: "/dashboard/api-keys",
    icon: Key,
  },
  {
    id: "metrics",
    label: "Metrics",
    href: "/dashboard/metrics",
    icon: LineChart,
  },
  {
    id: "settings",
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export default function SidebarNav() {
  const pathname = usePathname();
  const router = useRouter();

  const isItemActive = (item: NavItem) => {
    if (item.href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(item.href);
  };

  return (
    <nav className="flex flex-col gap-1 w-full" aria-label="Sidebar Navigation">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = isItemActive(item);

        return (
          <Button
            key={item.id}
            variant="ghost"
            onPress={() => router.push(item.href)}
            className={`group cursor-pointer flex w-full h-auto items-center justify-start gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-150 text-left border ${
              active
                ? "bg-accent/8 border-accent/20 text-accent font-medium shadow-2xs"
                : "border-transparent text-zinc-600 hover:bg-zinc-100/70 hover:text-zinc-900 font-normal"
            }`}
          >
            <Icon
              className={`h-4 w-4 shrink-0 transition-colors duration-150 ${
                active ? "text-accent" : "text-zinc-400 group-hover:text-zinc-600"
              }`}
            />
            <span className="truncate">{item.label}</span>
          </Button>
        );
      })}
    </nav>
  );
}
