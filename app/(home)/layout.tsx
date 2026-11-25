import Navbar from "../ui/navbar";
import type { Metadata } from "next";
import { getTokenCookie } from "@/lib/auth/cookies";

export const metadata: Metadata = {
  title: "Raygust | Developer-First RAG & Document Intelligence",
  description:
    "Turn unstructured PDFs, markdown files, and text into intelligent, queryable RAG endpoints with hybrid vector retrieval and zero-downtime multi-LLM routing.",
  openGraph: {
    title: "Raygust | Turn Documents into Intelligent RAG APIs",
    description:
      "High-performance Retrieval-Augmented Generation platform. Parse, chunk, and embed documents into vector space with hybrid Qdrant search.",
    url: "https://raygust.com",
    siteName: "Raygust",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Raygust | Turn Documents into Intelligent RAG APIs",
    description:
      "High-performance Retrieval-Augmented Generation platform. Parse, chunk, and embed documents into vector space.",
  },
  alternates: {
    canonical: "/",
  },
};

export default async function Layout({ children }: LayoutProps<"/">) {
  const token = await getTokenCookie();
  const isAuthenticated = !!token;

  return (
    <main className="">
      <div className="absolute layout-bg left-2 right-2 md:left-5 md:right-5 rounded-b-3xl bottom-16 top-0 bg-linear-to-t from-accent to-60% to-white"></div>
      <div className="absolute layout-bg left-2 right-2 md:left-5 md:right-5 top-0 bottom-16 rounded-b-3xl bg-[oklch(0.75_0.07_175)] curved-bottom"></div>
      <div className="absolute layout-bg left-2 right-2 md:left-5 md:right-5 border rounded-b-3xl bottom-16 top-0 grid-pattern border-accent" />
      <div className="absolute layout-bg left-2 right-2 md:left-5 md:right-5 rounded-b-3xl bottom-16 top-0 bg-radial-[circle] from-white"></div>
      <div className="absolute layout-bg inset-0 bg-linear-to-b from-white "></div>
      <div className="relative z-10  ">
        <Navbar isAuthenticated={isAuthenticated} />
        <section className="">{children}</section>
      </div>
    </main>
  );
}
