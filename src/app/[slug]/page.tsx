import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  fetchDestinationWeddingPage,
  DestinationWeddingPageData,
  fetchTypesOfWeddingPage,
  fetchRealWeddingDetailPage,
} from "@/services/pagesService";
import DestinationTemplateDispatcher from "@/components/DestinationTemplateDispatcher";
import TypesOfWeddingClient from "@/components/TypesOfWeddingClient";
import RealWeddingDetailClient from "@/components/RealWeddingDetailClient";
import PageJsonLd from "@/components/seo/PageJsonLd";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://cmsapi.fiestroevents.com/api/v1";

async function fetchCmsPageRaw(slug: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/pages/slug/${slug}?t=${Date.now()}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    // ignore
  }
  return null;
}

function isTypesOfWeddingTemplate(pageRaw: any, slug: string): boolean {
  if (slug === "royal-palace-wedding" || slug === "types-of-wedding") {
    return true;
  }
  if (!pageRaw) return false;
  const templateName = pageRaw.template?.name || "";
  const templateSlug = pageRaw.template?.slug || "";
  const templateId = pageRaw.template_id || pageRaw.template?.id;

  return (
    templateName === "Types Of Wedding Page Template" ||
    templateSlug === "types-of-wedding-template" ||
    templateId === 17 ||
    templateName.toLowerCase().includes("types of wedding")
  );
}

function isRealWeddingTemplate(pageRaw: any, slug: string): boolean {
  if (!pageRaw) return false;
  const templateName = pageRaw.template?.name || "";
  const templateSlug = pageRaw.template?.slug || "";
  const templateId = pageRaw.template_id || pageRaw.template?.id;

  return (
    templateName === "Real Wedding Detail Page" ||
    templateSlug === "real-wedding-detail-template" ||
    templateId === 23 ||
    templateName.toLowerCase().includes("real wedding detail") ||
    slug === "manshi-and-kushal"
  );
}

function isInternationalDestination(slug: string, pageData?: DestinationWeddingPageData): boolean {
  const lower = slug.toLowerCase();
  const intlKeywords = [
    "uae", "dubai", "thailand", "bali", "maldives", "singapore", "vietnam",
    "indonesia", "brazil", "algeria", "afghanistan", "qatar", "mauritius",
    "malaysia", "new-york", "new york", "york", "usa", "uk", "london", "paris",
    "italy", "greece", "turkey", "sri-lanka", "switzerland", "spain", "mexico", "canada"
  ];

  if (intlKeywords.some((k) => lower.includes(k))) return true;

  const title = (pageData?.title || "").toLowerCase();
  const colored = (pageData?.hero?.colored_text || "").toLowerCase();
  if (intlKeywords.some((k) => title.includes(k) || colored.includes(k))) return true;

  if (lower.startsWith("destination-wedding-in-")) return true;

  return false;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cleanSlug = decodeURIComponent(slug).trim().toLowerCase().replace(/^\/+|\/+$/g, "");

  const pageRaw = await fetchCmsPageRaw(cleanSlug);

  if (isTypesOfWeddingTemplate(pageRaw, cleanSlug)) {
    const page = await fetchTypesOfWeddingPage(cleanSlug);
    const canonical = page.canonical_url || `https://fiestroevents.com/${cleanSlug}`;

    return {
      title: page.seo_title || page.title || "Royal Palace Wedding | Destination Wedding in Jaipur - Fiestro Events",
      description: page.meta_description || "Celebrate your special day in the timeless elegance of India's magnificent palaces.",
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

  if (isRealWeddingTemplate(pageRaw, cleanSlug)) {
    const page = await fetchRealWeddingDetailPage(cleanSlug);
    const canonical = page.canonical_url || `https://fiestroevents.com/${cleanSlug}`;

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

  const page = await fetchDestinationWeddingPage(cleanSlug);
  const canonical = page.canonical_url || `https://fiestroevents.com/${cleanSlug}`;

  return {
    title: page.seo_title || page.title || "Destination Wedding Planner | Fiestro Events",
    description: page.meta_description || "Plan your dream destination wedding with Fiestro Events.",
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

export default async function DynamicDestinationWeddingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cleanSlug = decodeURIComponent(slug).trim().toLowerCase().replace(/^\/+|\/+$/g, "");

  const pageRaw = await fetchCmsPageRaw(cleanSlug);

  // If page data uses "Types Of Wedding Page Template", render the Types of Wedding page design
  if (isTypesOfWeddingTemplate(pageRaw, cleanSlug)) {
    const pageData = await fetchTypesOfWeddingPage(cleanSlug);
    return (
      <>
        <PageJsonLd schema={pageData.custom_schema} />
        <TypesOfWeddingClient initialData={pageData} slug={cleanSlug} />
      </>
    );
  }

  // If page data uses "Real Wedding Detail Page" template, render the Real Wedding Detail template
  if (isRealWeddingTemplate(pageRaw, cleanSlug)) {
    const pageData = await fetchRealWeddingDetailPage(cleanSlug);
    return <RealWeddingDetailClient initialData={pageData} slug={cleanSlug} />;
  }

  const pageData = await fetchDestinationWeddingPage(cleanSlug);

  const isDest =
    Boolean(pageData && pageData.id) ||
    Boolean(pageData?.page_reference_type) ||
    cleanSlug.startsWith("destination-wedding-planner-in-") ||
    cleanSlug.startsWith("destination-wedding-in-") ||
    cleanSlug.startsWith("wedding-planner-in-") ||
    isInternationalDestination(cleanSlug, pageData);

  if (!isDest) {
    notFound();
  }

  return <DestinationTemplateDispatcher initialData={pageData} slug={cleanSlug} />;
}
