import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Sidebar from "@/app/ui/dashboard/sidebar";
import { apiFetch, type UserResponse } from "@/lib/api/client";
import AuthHydrator from "@/app/ui/auth/auth-hydrator";

export const metadata: Metadata = {
  title: {
    template: "%s | Raygust",
    default: "Dashboard | Raygust",
  },
  description:
    "Manage your documents, RAG conversations, API keys, and platform usage in Raygust.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Dashboard | Raygust",
    description:
      "Manage your documents, RAG conversations, API keys, and platform usage in Raygust.",
    type: "website",
  },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let user: UserResponse;

  try {
    user = await apiFetch<UserResponse>("/api/v1/users/me", {
      method: "GET",
    });
  } catch (error) {
    redirect("/api/auth/logout");
  }

  if (!user.is_email_verified) {
    redirect("/verify-email");
  }

  return (
    <>
      <AuthHydrator user={user} />

      <div className="flex h-screen w-full bg-[#F3F4F6] p-3 gap-3 overflow-hidden">
        <Sidebar user={user} />
        <main className="flex-1 h-full overflow-y-auto rounded-3xl bg-white border border-zinc-200/70 shadow-xs p-6 lg:p-8">
          {children}
        </main>
      </div>
    </>
  );
}
