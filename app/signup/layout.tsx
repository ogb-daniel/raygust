import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create an Account | Raygust",
  description:
    "Get started with Raygust. Create your workspace to start uploading documents and querying with hybrid RAG.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
