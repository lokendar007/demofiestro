"use client";

import React, { useState } from "react";
import styles from "./home.module.css";

interface WeddingTypeItem {
  title?: string;
  name?: string;
  description?: string;
  image?: string;
  slug?: string;
  href?: string;
}

interface HomeWeddingTypesSectionProps {
  data?: {
    title?: string;
    description?: string;
    subtitle?: string;
    types?: WeddingTypeItem[];
    items?: WeddingTypeItem[];
  };
}

const FALLBACK_TYPES: WeddingTypeItem[] = [
  {
    title: "Royal Palace Wedding",
    description:
      "Celebrate amidst centuries-old heritage forts, grand courtyards, and regal hospitality.",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
    href: "/types-of-wedding",
  },
  {
    title: "Beach Wedding",
    description:
      "Sunlit coastal mandaps, oceanfront vows, and barefoot luxury by the sea.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
    href: "/types-of-wedding",
  },
  {
    title: "Mountain Wedding",
    description:
      "Intimate celebrations framed by misty peaks, pine valleys, and serene landscapes.",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80",
    href: "/types-of-wedding",
  },
  {
    title: "Heritage Fort Wedding",
    description:
      "Timeless royal architecture, candlelit ramparts, and unforgettable desert hospitality.",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
    href: "/types-of-wedding",
  },
  {
    title: "Lakeside & Backwater Wedding",
    description:
      "Serene waterfront mandaps surrounded by tranquil lakes and lush tropical palms.",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    href: "/types-of-wedding",
  },
  {
    title: "Intimate Garden Wedding",
    description:
      "Bespoke floral canopies, fairy-lit lawns, and curated open-air celebrations.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    href: "/types-of-wedding",
  },
];

export default function HomeWeddingTypesSection({
  data,
}: HomeWeddingTypesSectionProps) {
  const rawItems = data?.types || data?.items || [];
  const items = rawItems.length > 0 ? rawItems : FALLBACK_TYPES;
  const [startIdx, setStartIdx] = useState(0);

  const visibleCount = 3;
  const maxStart = Math.max(0, items.length - visibleCount);

  const handlePrev = () => {
    setStartIdx((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setStartIdx((prev) => Math.min(maxStart, prev + 1));
  };

  return (
    <section className={styles.wTypesWrapper}>
      <div className={styles.wTypesContainer}>
        <div className={styles.wTypesHeader}>
          <h2 className={styles.wTypesTitle}>
            {data?.title || "Types of Weddings"}
          </h2>
          <p className={styles.wTypesSubtitle}>
            {data?.description ||
              data?.subtitle ||
              "Every couple has a story, and we make sure that your wedding tells your story. Whether you want an intimate celebration on a beach mandap or a grand palace-style wedding, we've got your back."}
          </p>
        </div>

        <div className={styles.wTypesViewport}>
          <div
            className={styles.wTypesTrack}
            style={{
              transform: `translateX(calc(-${startIdx} * (33.3333% + 8px)))`,
            }}
          >
            {items.map((item, idx) => {
              const title = item.title || item.name || "Luxury Wedding";
              const img =
                item.image ||
                FALLBACK_TYPES[idx % FALLBACK_TYPES.length].image;
              const href =
                item.href ||
                (item.slug ? `/types-of-wedding/${item.slug}` : "/types-of-wedding");

              return (
                <a key={title + idx} href={href} className={styles.wTypeCard}>
                  <img
                    src={img}
                    alt={title}
                    className={styles.wTypeImg}
                  />
                  <div className={styles.wTypeOverlay}>
                    <span className={styles.wTypePill}>SIGNATURE STYLE</span>
                    <h3 className={styles.wTypeCardTitle}>{title}</h3>
                    <span className={styles.wTypeLink}>
                      Explore Style <span>&rarr;</span>
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        <div className={styles.wTypesNav}>
          <button
            type="button"
            onClick={handlePrev}
            disabled={startIdx === 0}
            aria-label="Previous wedding type"
            className={styles.wTypesNavBtn}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <rect x="4" y="5" width="2" height="14" />
              <polygon points="19,5 9,12 19,19" />
            </svg>
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={startIdx >= maxStart}
            aria-label="Next wedding type"
            className={styles.wTypesNavBtn}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5,5 15,12 5,19" />
              <rect x="18" y="5" width="2" height="14" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
