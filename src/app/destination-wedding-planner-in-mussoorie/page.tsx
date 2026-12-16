import PageJsonLd from "@/components/seo/PageJsonLd";
import type { Metadata } from "next";
import { fetchDestinationWeddingPage } from "@/services/pagesService";
import MussoorieWeddingPlannerClient from "./MussoorieWeddingPlannerClient";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchDestinationWeddingPage(
    "destination-wedding-planner-in-mussoorie"
  );
  const canonical =
    page.canonical_url ||
    "https://fiestroevents.com/destination-wedding-planner-in-mussoorie";

  return {
    title:
      page.seo_title ||
      page.title ||
      "Destination Wedding Planner in Mussoorie | Luxury Hill Wedding | Fiestro Events",
    description:
      page.meta_description ||
      "Plan your dream destination wedding in Mussoorie with Fiestro Events. Mountain view venues, colonial heritage estates, and luxury hill station wedding planning.",
    keywords: page.focus_keywords,
    alternates: { canonical },
    openGraph: {
      title: page.og_title || page.seo_title || page.title,
      description: page.og_description || page.meta_description,
      type: (page.og_type as any) || "website",
      url: page.og_url || canonical,
      siteName: "Fiestro Events",
      images: page.og_image
        ? [{ url: page.og_image, width: 1200, height: 630, alt: page.title }]
        : undefined,
    },
    twitter: {
      card: (page.twitter_card_type as any) || "summary_large_image",
      title: page.twitter_title || page.seo_title || page.title,
      description: page.twitter_description || page.meta_description,
      images: page.twitter_image ? [page.twitter_image] : undefined,
    },
  };
}

export default async function MussoorieWeddingPlannerPage() {
  const pageData = await fetchDestinationWeddingPage(
    "destination-wedding-planner-in-mussoorie"
  );
  return (
    <>
      <PageJsonLd schema={pageData.custom_schema} />
      <MussoorieWeddingPlannerClient initialData={pageData} />
    </>
  );
}
