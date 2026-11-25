import "./global.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://raygust.com"),
  title: {
    default: "Raygust | Developer-First RAG & Document Intelligence",
    template: "%s | Raygust",
  },
  description:
    "High-performance Retrieval-Augmented Generation (RAG) platform. Ingest unstructured documents, vectorize at scale with Qdrant, and query with multi-LLM routing.",
  keywords: [
    "RAG",
    "Retrieval-Augmented Generation",
    "LLM",
    "Vector Search",
    "Qdrant",
    "Document AI",
    "OpenAI",
    "Anthropic",
    "Developer SDK",
    "Document Intelligence",
  ],
  authors: [{ name: "Raygust Team" }],
  creator: "Raygust",
  publisher: "Raygust",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://raygust.com",
    title: "Raygust | Developer-First RAG & Document Intelligence",
    description:
      "Turn your unstructured documents into an intelligent RAG API in under 5 minutes.",
    siteName: "Raygust",
  },
  twitter: {
    card: "summary_large_image",
    title: "Raygust | Developer-First RAG & Document Intelligence",
    description:
      "Turn your unstructured documents into an intelligent RAG API in under 5 minutes.",
    creator: "@raygust",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
