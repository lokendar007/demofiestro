import PageJsonLd from "@/components/seo/PageJsonLd";
import type { Metadata } from "next";
import { fetchDestinationWeddingPage } from "@/services/pagesService";
import UdaipurWeddingPlannerClient from "./UdaipurWeddingPlannerClient";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchDestinationWeddingPage(
    "destination-wedding-planner-in-udaipur"
  );
  const canonical =
    page.canonical_url ||
    "https://fiestroevents.com/destination-wedding-planner-in-udaipur";

  return {
    title:
      page.seo_title ||
      page.title ||
      "Destination Wedding Planner in Udaipur | Royal Lake Wedding | Fiestro Events",
    description:
      page.meta_description ||
      "Plan your dream royal lake destination wedding in Udaipur with Fiestro Events. Lake Pichola palaces, luxury heritage resorts, and bespoke lakeside mandap celebrations.",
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

export default async function UdaipurWeddingPlannerPage() {
  const pageData = await fetchDestinationWeddingPage(
    "destination-wedding-planner-in-udaipur"
  );
  return (
    <>
      <PageJsonLd schema={pageData.custom_schema} />
      <UdaipurWeddingPlannerClient
      initialData={pageData}
      slug="destination-wedding-planner-in-udaipur"
    />
    </>
  );
}
