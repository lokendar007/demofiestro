import type { Metadata } from "next";
import { fetchRealWeddingDetailPage } from "@/services/pagesService";
import RealWeddingDetailClient from "@/components/RealWeddingDetailClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cleanSlug = decodeURIComponent(slug).trim().toLowerCase().replace(/^\/+|\/+$/g, "").replace(/^real-weddings\//, "");
  const page = await fetchRealWeddingDetailPage(cleanSlug);
  const canonical = page.canonical_url || `https://fiestroevents.com/real-weddings/${cleanSlug}`;

  const title = page.seo_title || `${page.hero?.title || page.title} Real Wedding | Fiestro Events`;
  const description = page.meta_description || page.hero?.subtitle || "Celebrate real wedding stories with Fiestro Events.";
  const image = page.og_image || page.hero?.hero_image;

  return {
    title,
    description,
    keywords: page.focus_keywords,
    alternates: { canonical },
    openGraph: {
      title: page.og_title || title,
      description: page.og_description || description,
      type: (page.og_type as any) || "article",
      url: page.og_url || canonical,
      siteName: "Fiestro Events",
      images: image ? [{ url: image, width: 1200, height: 630, alt: page.title }] : undefined,
    },
    twitter: {
      card: (page.twitter_card_type as any) || "summary_large_image",
      title: page.twitter_title || title,
      description: page.twitter_description || description,
      images: image ? [image] : undefined,
      creator: page.twitter_creator,
    },
  };
}

export default async function RealWeddingDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const cleanSlug = decodeURIComponent(slug).trim().toLowerCase().replace(/^\/+|\/+$/g, "").replace(/^real-weddings\//, "");
  const pageData = await fetchRealWeddingDetailPage(cleanSlug);

  return <RealWeddingDetailClient initialData={pageData} slug={cleanSlug} />;
}
