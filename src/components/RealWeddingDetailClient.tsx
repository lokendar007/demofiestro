"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef } from "react";
import PageJsonLd from "@/components/seo/PageJsonLd";
import {
  RealWeddingDetailPageData,
  DEFAULT_REAL_WEDDING_DETAIL_DATA,
} from "@/services/pagesService";

interface RealWeddingDetailClientProps {
  initialData?: RealWeddingDetailPageData;
  slug?: string;
}

export default function RealWeddingDetailClient({
  initialData,
  slug,
}: RealWeddingDetailClientProps) {
  const pageData = initialData || DEFAULT_REAL_WEDDING_DETAIL_DATA;
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const storySliderRef = useRef<HTMLDivElement>(null);

  const featuredStories =
    pageData.featuredStories?.weddings && pageData.featuredStories.weddings.length > 0
      ? pageData.featuredStories.weddings
      : DEFAULT_REAL_WEDDING_DETAIL_DATA.featuredStories.weddings;

  const handleStoryScroll = () => {
    if (!storySliderRef.current) return;
    const el = storySliderRef.current;
    const scrollLeft = el.scrollLeft;
    const totalScrollable = el.scrollWidth - el.clientWidth;
    if (totalScrollable > 0 && featuredStories.length > 1) {
      const progress = scrollLeft / totalScrollable;
      const newIndex = Math.round(progress * (featuredStories.length - 1));
      setActiveStoryIndex(Math.min(featuredStories.length - 1, Math.max(0, newIndex)));
    }
  };

  const scrollToStory = (index: number) => {
    if (!storySliderRef.current) return;
    const el = storySliderRef.current;
    const children = el.children;
    if (children[index]) {
      (children[index] as HTMLElement).scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    } else {
      el.scrollTo({
        left: index * el.offsetWidth,
        behavior: "smooth",
      });
    }
    setActiveStoryIndex(index);
  };

  const rawHeroTitle = pageData.hero?.title?.trim() || "";
  const coupleTitle =
    rawHeroTitle && !rawHeroTitle.endsWith("&") && rawHeroTitle.length > 5
      ? rawHeroTitle
      : pageData.title || rawHeroTitle || "Real Wedding";

  const heroSubtitle =
    pageData.hero?.subtitle ||
    pageData.meta_description ||
    (pageData as any).description ||
    "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.";

  const heroImg = pageData.hero?.hero_image || "/img/jodhpur-tab-1.png";

  const defaultSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": `${coupleTitle} Real Wedding | Fiestro Events`,
        "description": heroSubtitle,
        "image": heroImg,
        "publisher": {
          "@type": "Organization",
          "name": "Fiestro Events",
          "url": "https://www.fiestroevents.com",
        },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.fiestroevents.com",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Real Weddings",
            "item": "https://www.fiestroevents.com/real-weddings",
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": coupleTitle,
            "item": `https://www.fiestroevents.com/real-weddings/${slug || pageData.slug || "wedding"}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-vh-100 d-flex flex-column bg-white py-5">
      <PageJsonLd schema={pageData.custom_schema || defaultSchema} />
      <main className="flex-grow-1">
        <div className="container-width">
          {/* Header Section */}
          <div className="text-center top-bottom-space pb-3">
            <h1 className="real-wedding-detail-title mb-3">{coupleTitle}</h1>
            {heroSubtitle && (
              <p className="real-wedding-detail-subtitle mx-auto">
                {heroSubtitle}
              </p>
            )}
          </div>

          {/* Hero Banner Image */}
          {heroImg && (
            <div className="top-bottom-space text-center">
              <div className="real-wedding-hero-wrapper">
                <Image
                  src={heroImg}
                  alt={`${coupleTitle} Wedding Hero`}
                  width={1200}
                  height={550}
                  className="real-wedding-hero-img img-fluid"
                  unoptimized
                  priority
                />
              </div>
            </div>
          )}

          {/* Dynamic Ceremonies Breakdown */}
          {pageData.ceremonies &&
            pageData.ceremonies.map((ceremony, cIdx) => {
              const ceremonyImages = [
                ceremony.image1,
                ceremony.image2,
                ceremony.image3,
                ceremony.image4,
                ...(Array.isArray(ceremony.images) ? ceremony.images : []),
              ].filter(Boolean) as string[];

              return (
                <div key={cIdx} className="top-bottom-space">
                  <div className="text-center mb-4">
                    <h2 className="event-section-title mb-2">{ceremony.title}</h2>
                    {ceremony.subtitle && (
                      <p className="event-section-subtitle mx-auto">
                        {ceremony.subtitle}
                      </p>
                    )}
                  </div>
                  {/* Image Grid / Mobile Slider */}
                  {ceremonyImages.length > 0 && (
                    <div className="row g-3 g-lg-4 event-gallery-slider">
                      {ceremonyImages.map((imgSrc, imgIdx) => (
                        <div
                          key={imgIdx}
                          className="col-6 col-md-3 event-gallery-col"
                        >
                          <div className="event-gallery-img-wrapper">
                            <Image
                              src={imgSrc}
                              alt={`${ceremony.title} ${imgIdx + 1}`}
                              width={280}
                              height={280}
                              className="event-gallery-img img-fluid"
                              unoptimized
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

          {/* Detailed Story Text Article */}
          {pageData.story?.content && (
            <div className="top-bottom-space">
              {pageData.story.title && (
                <div className="text-center mb-4">
                  <h2 className="event-section-title mb-2">
                    {pageData.story.title}
                  </h2>
                </div>
              )}
              <div className="real-wedding-article-content w-100">
                {pageData.story.content
                  .split(/\n\s*\n/)
                  .map((paragraph, pIdx) => {
                    const cleanP = paragraph.trim();
                    if (!cleanP) return null;
                    return <p key={pIdx}>{cleanP}</p>;
                  })}
              </div>
            </div>
          )}

          {/* Featured Wedding Stories Section */}
          {featuredStories.length > 0 && (
            <div className="top-bottom-space">
              <h2 className="featured-stories-title mb-4">
                {pageData.featuredStories?.title || "Featured Wedding Stories"}
              </h2>
              <div
                ref={storySliderRef}
                onScroll={handleStoryScroll}
                className="row gy-4 gx-lg-4 featured-stories-slider-mobile"
              >
                {featuredStories.map((wedding, idx) => {
                  const banner =
                    wedding.bannerImage ||
                    wedding.banner ||
                    "/img/fiestro-destination-3.png";
                  const avatar =
                    wedding.avatarImage ||
                    wedding.avatar ||
                    "/img/wedding-gallery-1.png";
                  const link =
                    wedding.linkUrl || wedding.link || "/real-weddings";
                  const location = wedding.location || wedding.venue || "";

                  return (
                    <div
                      key={wedding.id || idx}
                      className="col-12 col-md-6 col-lg-4 featured-story-col-mobile"
                    >
                      <div className="real-wedding-card h-100">
                        {/* Banner Image */}
                        <div className="real-wedding-banner">
                          <img
                            src={banner}
                            alt={wedding.title}
                            className="real-wedding-banner-img"
                          />
                        </div>

                        {/* Card Header */}
                        <div className="real-wedding-header">
                          <div className="real-wedding-avatar-wrapper">
                            <img
                              src={avatar}
                              alt={wedding.title}
                              className="real-wedding-avatar"
                            />
                          </div>
                          {location && (
                            <div className="real-wedding-location-badge">
                              <i className="bi bi-geo-alt-fill"></i>
                              <span>{location}</span>
                            </div>
                          )}
                        </div>

                        {/* Card Content */}
                        <div className="real-wedding-body">
                          <h3 className="real-wedding-couple">
                            {wedding.title}
                          </h3>
                          <p className="real-wedding-desc">
                            {wedding.description || wedding.subtitle}
                          </p>
                          <Link href={link} className="real-wedding-story-link">
                            Read Their Story{" "}
                            <i className="bi bi-arrow-right ms-1"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pagination Dots (Mobile View Only) */}
              {featuredStories.length > 1 && (
                <div className="featured-stories-dots d-flex d-md-none">
                  {featuredStories.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      type="button"
                      onClick={() => scrollToStory(dotIdx)}
                      className={`featured-story-dot ${activeStoryIndex === dotIdx ? "active" : ""}`}
                      aria-label={`Go to story ${dotIdx + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
