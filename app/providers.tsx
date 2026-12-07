"use client";

import { usePathname } from "next/navigation";
import { RootProvider } from "fumadocs-ui/provider/next";
import { Toaster } from "sonner";
import React from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDocs = pathname === "/docs" || pathname.startsWith("/docs/");

  return (
    <RootProvider
      theme={{
        attribute: "class",
        defaultTheme: "light",
        enableSystem: true,
        forcedTheme: isDocs ? undefined : "light",
      }}
    >
      {children}
      <Toaster position="top-right" richColors closeButton />
    </RootProvider>
  );
}
