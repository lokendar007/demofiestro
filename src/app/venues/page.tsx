import type { Metadata } from "next";
import VenuesClient from "@/components/VenuesClient";
import { fetchVenuesPage } from "@/services/pagesService";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await fetchVenuesPage();
  const title =
    pageData.seo_title ||
    pageData.og_title ||
    pageData.title ||
    "Event Venues for Weddings & Celebrations | Fiestro Events";
  const description =
    pageData.meta_description ||
    pageData.og_description ||
    pageData.heroSearch?.subtitle ||
    "Explore wedding venues across India with Fiestro Events. Discover royal palaces, luxury resorts, beach venues, and unique spaces for unforgettable celebrations.";
  const canonical = pageData.canonical_url || "https://fiestroevents.com/venues";
  const ogImage = pageData.og_image || "/img/fiestro-destination-5.png";
  const twitterImage = pageData.twitter_image || ogImage;

  return {
    title,
    description,
    keywords:
      pageData.focus_keywords && pageData.focus_keywords.length > 0
        ? pageData.focus_keywords
        : undefined,
    alternates: {
      canonical,
    },
    openGraph: {
      title: pageData.og_title || title,
      description: pageData.og_description || description,
      url: pageData.og_url || canonical,
      siteName: "Fiestro Events",
      type: (pageData.og_type as "website") || "website",
      images: ogImage ? [{ url: ogImage, alt: title }] : undefined,
    },
    twitter: {
      card:
        (pageData.twitter_card_type as "summary_large_image" | "summary") ||
        "summary_large_image",
      title: pageData.twitter_title || pageData.og_title || title,
      description: pageData.twitter_description || pageData.og_description || description,
      images: twitterImage ? [twitterImage] : undefined,
      creator: pageData.twitter_creator || "@fiestro_events",
    },
    robots: {
      index: pageData.sitemap_include ?? true,
      follow: true,
    },
  };
}

export default async function VenuesPage() {
  const pageData = await fetchVenuesPage();
  return <VenuesClient initialData={pageData} />;
}
