import PageJsonLd from "@/components/seo/PageJsonLd";
import type { Metadata } from "next";
import { fetchDestinationWeddingPage } from "@/services/pagesService";
import DelhiWeddingPlannerClient from "./DelhiWeddingPlannerClient";

export const revalidate = 60; // Revalidate every 60 seconds

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchDestinationWeddingPage(
    "destination-wedding-planner-in-delhi"
  );
  const canonical =
    page.canonical_url ||
    "https://fiestroevents.com/destination-wedding-planner-in-delhi";

  return {
    title:
      page.seo_title ||
      page.title ||
      "Destination Wedding Planner in Delhi NCR | Luxury Venues & Planning | Fiestro Events",
    description:
      page.meta_description ||
      "Plan your dream luxury wedding in Delhi NCR with Fiestro Events. 5-star palace hotels, grand banquet halls, bespoke farmhouse venues, gourmet catering, and end-to-end wedding planning.",
    keywords: page.focus_keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title: page.og_title || page.seo_title || page.title,
      description: page.og_description || page.meta_description,
      type: (page.og_type as any) || "website",
      url: page.og_url || canonical,
      siteName: "Fiestro Events",
      images: page.og_image
        ? [
            {
              url: page.og_image,
              width: 1200,
              height: 630,
              alt: page.title,
            },
          ]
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

export default async function DelhiWeddingPlannerPage() {
  const pageData = await fetchDestinationWeddingPage(
    "destination-wedding-planner-in-delhi"
  );

  return (
    <>
      <PageJsonLd schema={pageData.custom_schema} />
      <DelhiWeddingPlannerClient initialData={pageData} />
    </>
  );
}
