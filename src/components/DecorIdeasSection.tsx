"use client";

import Link from "next/link";
import { useState } from "react";

interface DecorTheme {
  title: string;
  desc: string;
  images: string[];
  viewAllLink?: string;
  viewAllText?: string;
}

export interface DecorIdeasSectionProps {
  data?: {
    title?: string;
    subtitle?: string;
    themes?: any[];
    images?: { image: string; title?: string }[];
    view_all_link?: string;
    viewAllLink?: string;
    view_all_text?: string;
    viewAllText?: string;
    is_active?: boolean;
  };
}

function normalizeDecorHref(raw?: string): string {
  if (!raw || typeof raw !== "string") return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("tel:")
  ) {
    return trimmed;
  }
  return `/${trimmed}`;
}

function getThemeViewAllLink(t: any): string {
  if (!t || typeof t !== "object") return "";
  const candidates = [
    t.view_all_link,
    t.viewAllLink,
    t.view_all_url,
    t.viewAllUrl,
    t.pageUrl,
    t.linkUrl,
    t.link_url,
    t.link,
    t.url,
    t.href,
    t.cta_link,
    t.ctaLink,
    t.cta_btn_link,
  ];
  for (const val of candidates) {
    if (typeof val === "string" && val.trim().length > 0) {
      return val.trim();
    }
  }
  return "";
}

function getThemeViewAllText(t: any): string {
  if (!t || typeof t !== "object") return "";
  const candidates = [
    t.view_all_text,
    t.viewAllText,
    t.link_text,
    t.linkText,
    t.cta_text,
    t.ctaText,
  ];
  for (const val of candidates) {
    if (typeof val === "string" && val.trim().length > 0) {
      return val.trim();
    }
  }
  return "";
}

function getThemeImages(t: any): string[] {
  if (!t || typeof t !== "object") return [];
  const list: string[] = [];

  const addUrl = (val: any) => {
    if (!val) return;
    if (typeof val === "string") {
      const trimmed = val.trim();
      if (trimmed && !list.includes(trimmed)) {
        list.push(trimmed);
      }
    } else if (typeof val === "object") {
      const url = val.image || val.url || val.image_url || val.imageUrl || val.src || val.photo;
      if (typeof url === "string") {
        const trimmed = url.trim();
        if (trimmed && !list.includes(trimmed)) {
          list.push(trimmed);
        }
      }
    }
  };

  // 1. Check array or object properties in t: images, gallery, media, photos, pictures
  const arrayKeys = ["images", "gallery", "media", "photos", "pictures"];
  for (const key of arrayKeys) {
    const prop = t[key];
    if (Array.isArray(prop)) {
      prop.forEach(addUrl);
    } else if (prop && typeof prop === "object") {
      Object.values(prop).forEach(addUrl);
    } else if (typeof prop === "string") {
      addUrl(prop);
    }
  }

  // 2. Direct named image keys on t
  const directKeys = [
    "image1", "image_1", "mainImg", "main_img", "mainImage", "main_image",
    "image2", "image_2", "sideImg1", "side_img1", "sideImage1", "side_image_1",
    "image3", "image_3", "sideImg2", "side_img2", "sideImage2", "side_image_2",
    "image4", "image_4",
    "image", "image_url", "imageUrl", "img", "src"
  ];

  directKeys.forEach((key) => {
    addUrl(t[key]);
  });

  return list;
}

export default function DecorIdeasSection({ data }: DecorIdeasSectionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const rawThemes = Array.isArray(data?.themes) ? data.themes : [];
  const themes: DecorTheme[] = rawThemes
    .filter(
      (t: any) =>
        t &&
        ((t.title && String(t.title).trim() !== "") ||
          (t.description && String(t.description).trim() !== "") ||
          (t.desc && String(t.desc).trim() !== "") ||
          getThemeImages(t).length > 0)
    )
    .map((t: any) => ({
      title: (t.title || "").trim(),
      desc: (t.description || t.desc || "").trim(),
      images: getThemeImages(t),
      viewAllLink: getThemeViewAllLink(t),
      viewAllText: getThemeViewAllText(t),
    }));

  if (themes.length === 0) {
    return null;
  }

  const toggleAccordion = (index: number) => {
    // Always keep 1 option open.
    setOpenIndex(index);
  };

  const activeTheme = themes[openIndex] || themes[0];
  const activeImages = activeTheme?.images || [];
  const sectionTitle = (data?.title || "").trim();
  const sectionSubtitle = (data?.subtitle || "").trim();

  const sectionViewAllFallback =
    (data as any)?.view_all_link ||
    (data as any)?.viewAllLink ||
    (data as any)?.pageUrl ||
    (data as any)?.linkUrl ||
    (data as any)?.link ||
    "";

  const activeViewAllHref = normalizeDecorHref(
    activeTheme?.viewAllLink || sectionViewAllFallback
  );
  const activeViewAllLabel =
    activeTheme?.viewAllText ||
    (data as any)?.view_all_text ||
    (data as any)?.viewAllText ||
    "View all";
  const isExternalViewAll =
    activeViewAllHref.startsWith("http://") || activeViewAllHref.startsWith("https://");

  return (
    <section className="top-bottom-space decor-ideas-section">
      <div className="container-width">
        {/* Section Heading & Subtitle */}
        {sectionTitle && (
          <h2 className="decor-ideas-title">
            {sectionTitle}
          </h2>
        )}
        {sectionSubtitle && (
          <p className="decor-ideas-subtitle">
            {sectionSubtitle}
          </p>
        )}

        <div className="row align-items-start gy-4 gx-lg-5">
          {/* Left Column: Accordion */}
          <div className="col-12 col-lg-5">
            <div className="decor-accordion-list">
              {themes.map((theme, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className={`decor-accordion-item ${isOpen ? "active" : ""}`}
                  >
                    <div
                      className="decor-accordion-header"
                      onClick={() => toggleAccordion(idx)}
                    >
                      <h3 className="decor-accordion-title">{theme.title}</h3>
                      <i
                        className={`bi bi-chevron-down decor-accordion-icon`}
                      ></i>
                    </div>

                    {isOpen && theme.desc && theme.desc.trim() !== "" && (
                      <div className="decor-accordion-body">
                        <p className="m-0">{theme.desc}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Dynamic Theme Images & View All Link */}
          <div className="col-12 col-lg-7">
            {activeImages.length >= 3 ? (
              <div className="decor-gallery-grid">
                {/* Main Large Image */}
                <div className="decor-main-img-wrapper">
                  <img
                    src={activeImages[0]}
                    alt={activeTheme.title}
                    className="decor-main-img"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>

                {/* 2 Stacked Side Images */}
                <div className="decor-side-imgs-col">
                  <div className="decor-side-img-wrapper">
                    <img
                      src={activeImages[1]}
                      alt={`${activeTheme.title} Detail 1`}
                      className="decor-side-img"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                  <div className="decor-side-img-wrapper">
                    <img
                      src={activeImages[2]}
                      alt={`${activeTheme.title} Detail 2`}
                      className="decor-side-img"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                </div>
              </div>
            ) : activeImages.length === 2 ? (
              <div className="decor-gallery-grid decor-gallery-grid-2">
                <div className="decor-main-img-wrapper">
                  <img
                    src={activeImages[0]}
                    alt={activeTheme.title}
                    className="decor-main-img"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
                <div className="decor-main-img-wrapper">
                  <img
                    src={activeImages[1]}
                    alt={`${activeTheme.title} Detail 1`}
                    className="decor-main-img"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
              </div>
            ) : activeImages.length === 1 ? (
              <div className="decor-main-img-wrapper w-100">
                <img
                  src={activeImages[0]}
                  alt={activeTheme.title}
                  className="decor-main-img"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            ) : null}

            {/* View All Link (updates dynamically per active tab from CMS admin) */}
            {activeViewAllHref && (
              <div className="decor-view-all-wrapper">
                {isExternalViewAll ? (
                  <a
                    href={activeViewAllHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="decor-view-all-link"
                  >
                    {activeViewAllLabel} <i className="bi bi-arrow-right"></i>
                  </a>
                ) : (
                  <Link href={activeViewAllHref} className="decor-view-all-link">
                    {activeViewAllLabel} <i className="bi bi-arrow-right"></i>
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
