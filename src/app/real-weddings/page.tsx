import type { Metadata } from "next";
import { fetchRealWeddingsPage } from "@/services/pagesService";
import RealWeddingsClient from "@/components/RealWeddingsClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await fetchRealWeddingsPage("real-weddings");
  const canonical = pageData.canonical_url || "https://fiestroevents.com/real-weddings";
  const title = pageData.seo_title || pageData.title || "Real Weddings | Fiestro Events";
  const description = pageData.description || pageData.meta_description || pageData.hero?.subtitle;

  return {
    title,
    description,
    keywords: pageData.focus_keywords,
    alternates: { canonical },
    openGraph: {
      title: pageData.og_title || title,
      description: pageData.og_description || description,
      url: canonical,
      images: pageData.og_image ? [{ url: pageData.og_image }] : undefined,
    },
  };
}

export default async function RealWeddingsPage() {
  const pageData = await fetchRealWeddingsPage("real-weddings");
  return <RealWeddingsClient initialData={pageData} />;
}
