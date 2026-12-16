import { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  fetchBlogBySlug,
  fetchPublicBlogs,
  fetchRelatedBlogs,
  fetchTrendingBlogs,
  getBlogImageUrl,
  getBlogAuthorName,
  extractBlogFaqs,
} from "@/services/blogService";
import BlogDetailClient from "@/components/blog/BlogDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60; // Incremental Static Regeneration

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Blog Not Found | Fiestro Events",
      description: "The requested blog post could not be found.",
    };
  }

  const title = blog.seo?.meta_title || blog.seo?.og_title || `${blog.title} | Fiestro Events Blog`;
  const description =
    blog.seo?.meta_description ||
    blog.seo?.og_description ||
    blog.excerpt ||
    "Read this insightful wedding planning guide from Fiestro Events.";
  const canonicalUrl = blog.seo?.canonical_url || `https://fiestroevents.com/blog/${slug}`;
  const ogImage = blog.seo?.og_image || getBlogImageUrl(blog, "https://fiestroevents.com/img/blog-thumbnail.png");
  const authorName = getBlogAuthorName(blog.author);

  return {
    title,
    description,
    keywords: blog.seo?.meta_keywords || blog.seo?.focus_keyword || undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: blog.seo?.og_title || title,
      description: blog.seo?.og_description || description,
      url: blog.seo?.og_url || canonicalUrl,
      siteName: "Fiestro Events",
      type: "article",
      publishedTime: blog.published_at || blog.created_at,
      authors: [authorName],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: blog.cover_image_alt || blog.title,
        },
      ],
    },
    twitter: {
      card: (blog.seo?.twitter_card_type as any) || "summary_large_image",
      title: blog.seo?.twitter_title || title,
      description: blog.seo?.twitter_description || description,
      images: blog.seo?.twitter_image ? [blog.seo.twitter_image] : [ogImage],
      creator: blog.seo?.twitter_creator || "@fiestroevents",
    },
    robots: {
      index: blog.seo?.robots_index ?? true,
      follow: blog.seo?.robots_follow ?? true,
      googleBot: {
        index: blog.seo?.robots_index ?? true,
        follow: blog.seo?.robots_follow ?? true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  // Fetch around 10 recent published blogs for Up Next recommendations
  const publicBlogsRes = await fetchPublicBlogs({ limit: 12 });
  let relatedBlogs = (publicBlogsRes.items || []).filter((b) => b.id !== blog.id).slice(0, 10);
  if (relatedBlogs.length === 0) {
    const fallbackRelated = await fetchRelatedBlogs({ id: blog.id, slug: blog.slug, limit: 12 });
    relatedBlogs = (fallbackRelated || []).filter((b) => b.id !== blog.id).slice(0, 10);
  }
  if (relatedBlogs.length === 0) {
    const trending = await fetchTrendingBlogs(12);
    relatedBlogs = trending.filter((b) => b.id !== blog.id).slice(0, 10);
  }

  const canonicalUrl = blog.seo?.canonical_url || `https://fiestroevents.com/blog/${slug}`;
  const ogImage = blog.seo?.og_image || getBlogImageUrl(blog, "https://fiestroevents.com/img/blog-thumbnail.png");
  const authorName = getBlogAuthorName(blog.author);

  // 1. JSON-LD Article Schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.excerpt || blog.seo?.meta_description,
    image: [ogImage],
    datePublished: blog.published_at || blog.created_at,
    dateModified: blog.published_at || blog.created_at,
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      name: "Fiestro Events",
      logo: {
        "@type": "ImageObject",
        url: "https://fiestroevents.com/img/fiestro-logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  // 2. JSON-LD Breadcrumb Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://fiestroevents.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://fiestroevents.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: blog.title,
        item: canonicalUrl,
      },
    ],
  };

  // 3. JSON-LD FAQ Schema (Only FAQs explicitly added in admin)
  const { adminFaqs } = extractBlogFaqs(blog);
  const shouldRenderFaqSchema = blog.seo?.schema_faq !== false && adminFaqs.length > 0;
  const faqSchema = shouldRenderFaqSchema
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: adminFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  // 4. Custom Schema (filter out duplicate BlogPosting or duplicate FAQPage schemas)
  let customSchemaObj: any = null;
  if (blog.seo?.custom_schema) {
    let parsed: any = null;
    if (typeof blog.seo.custom_schema === "object") {
      parsed = blog.seo.custom_schema;
    } else if (typeof blog.seo.custom_schema === "string") {
      try {
        parsed = JSON.parse(blog.seo.custom_schema);
      } catch {
        // invalid JSON, ignore
      }
    }

    if (parsed) {
      if (Array.isArray(parsed)) {
        const filtered = parsed.filter(
          (s) => s && s["@type"] !== "BlogPosting" && s["@type"] !== "FAQPage"
        );
        if (filtered.length > 0) customSchemaObj = filtered;
      } else if (
        parsed["@type"] !== "BlogPosting" &&
        parsed["@type"] !== "FAQPage"
      ) {
        customSchemaObj = { ...parsed };
        if (typeof customSchemaObj.url === "string" && customSchemaObj.url.includes("example.com")) {
          customSchemaObj.url = canonicalUrl;
        }
      }
    }
  }

  return (
    <>
      {/* Structured Data Scripts for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {customSchemaObj && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(customSchemaObj) }}
        />
      )}

      {/* Main Interactive Blog Detail View */}
      <BlogDetailClient blog={blog} relatedBlogs={relatedBlogs} />
    </>
  );
}
