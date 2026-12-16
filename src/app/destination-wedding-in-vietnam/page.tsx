import PageJsonLd from "@/components/seo/PageJsonLd";
import type { Metadata } from "next";
import { fetchDestinationWeddingPage } from "@/services/pagesService";
import VietnamWeddingPlannerClient from "./VietnamWeddingPlannerClient";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchDestinationWeddingPage("destination-wedding-in-vietnam");
  const canonical = page.canonical_url || "https://fiestroevents.com/destination-wedding-in-vietnam";
  return {
    title: page.seo_title || page.title || "Destination Wedding in Vietnam | Fiestro Events",
    description: page.meta_description || "Plan your dream destination wedding in Vietnam with Fiestro Events.",
    keywords: page.focus_keywords,
    alternates: { canonical },
    openGraph: { title: page.og_title || page.seo_title || page.title, description: page.og_description || page.meta_description, type: (page.og_type as any) || "website", url: page.og_url || canonical, siteName: "Fiestro Events", images: page.og_image ? [{ url: page.og_image, width: 1200, height: 630, alt: page.title }] : undefined },
    twitter: { card: (page.twitter_card_type as any) || "summary_large_image", title: page.twitter_title || page.seo_title || page.title, description: page.twitter_description || page.meta_description, images: page.twitter_image ? [page.twitter_image] : undefined },
  };
}

export default async function VietnamWeddingPage() {
  const pageData = await fetchDestinationWeddingPage("destination-wedding-in-vietnam");
  return (
    <>
      <PageJsonLd schema={pageData.custom_schema} />
      <VietnamWeddingPlannerClient initialData={pageData} slug="destination-wedding-in-vietnam" />
    </>
  );
}
