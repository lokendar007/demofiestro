import { Metadata } from "next";
import { fetchWeddingPlanningServicesPage } from "@/services/pagesService";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchWeddingPlanningServicesPage("wedding-planning-services");

  const title = data.seo_title || data.title || "Wedding Planning Services | Fiestro Events";
  const description =
    data.meta_description ||
    data.hero?.subtitle ||
    "Plan a royal destination wedding in Jaipur with Fiestro Events.";
  const canonicalUrl =
    data.canonical_url || "https://fiestroevents.com/wedding-planning-services";
  const ogImage = data.og_image || "/img/delhi-gate.png";

  return {
    title,
    description,
    keywords:
      data.focus_keywords && data.focus_keywords.length > 0
        ? data.focus_keywords
        : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: data.og_title || title,
      description: data.og_description || description,
      url: data.og_url || canonicalUrl,
      siteName: "Fiestro Events",
      type: (data.og_type as any) || "website",
      images: ogImage ? [{ url: ogImage, alt: title }] : [],
    },
    twitter: {
      card: (data.twitter_card_type as any) || "summary_large_image",
      title: data.twitter_title || title,
      description: data.twitter_description || description,
      images: data.twitter_image ? [data.twitter_image] : ogImage ? [ogImage] : [],
      creator: data.twitter_creator || "@fiestroevents",
    },
    robots: {
      index: data.sitemap_include ?? true,
      follow: true,
    },
  };
}

export default function WeddingPlanningServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
