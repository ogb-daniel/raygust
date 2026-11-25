import type { Metadata } from 'next';
import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export const metadata: Metadata = {
  title: {
    template: "%s | Raygust Docs",
    default: "Documentation | Raygust",
  },
  description:
    "Raygust platform documentation: Getting started, API keys, document ingestion, chat RAG API, Python/TypeScript SDKs, and REST API reference.",
  openGraph: {
    title: "Documentation | Raygust",
    description:
      "Explore Raygust guides, SDK client libraries, vector ingestion pipeline, and REST API references.",
    type: "website",
  },
};

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <DocsLayout tree={source.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
