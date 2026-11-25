import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign in | Raygust",
  description:
    "Sign in to your Raygust workspace to manage documents, API keys, and RAG conversations.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
