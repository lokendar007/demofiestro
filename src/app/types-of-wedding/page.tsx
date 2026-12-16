import type { Metadata } from "next";
import { fetchTypesOfWeddingPage } from "@/services/pagesService";
import TypesOfWeddingClient from "@/components/TypesOfWeddingClient";
import PageJsonLd from "@/components/seo/PageJsonLd";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchTypesOfWeddingPage("types-of-wedding");
  const canonical = page.canonical_url || "https://fiestroevents.com/types-of-wedding";

  return {
    title: page.seo_title || page.title || "Types of Wedding | Fiestro Events",
    description: page.meta_description || "Explore different types of dream weddings with Fiestro Events.",
    keywords: page.focus_keywords,
    alternates: { canonical },
    openGraph: {
      title: page.og_title || page.seo_title || page.title,
      description: page.og_description || page.meta_description,
      type: (page.og_type as any) || "website",
      url: page.og_url || canonical,
      siteName: "Fiestro Events",
      images: page.og_image ? [{ url: page.og_image, width: 1200, height: 630, alt: page.title }] : undefined,
    },
    twitter: {
      card: (page.twitter_card_type as any) || "summary_large_image",
      title: page.twitter_title || page.seo_title || page.title,
      description: page.twitter_description || page.meta_description,
      images: page.twitter_image ? [page.twitter_image] : undefined,
    },
  };
}

export default async function TypesOfWeddingPage() {
  const pageData = await fetchTypesOfWeddingPage("types-of-wedding");
  return (
    <>
      <PageJsonLd schema={pageData.custom_schema} />
      <TypesOfWeddingClient initialData={pageData} slug="types-of-wedding" />
    </>
  );
}
