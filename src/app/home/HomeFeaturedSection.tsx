"use client";

import React, { useRef, useState } from "react";
import styles from "./home.module.css";

interface PlatformItem {
  name?: string;
  title?: string;
  logo?: string;
  image?: string;
  rating?: number | string;
}

interface HomeFeaturedSectionProps {
  title?: string;
  platforms?: PlatformItem[];
}

const FALLBACK_LOGOS = [
  "/img/features-1.svg",
  "/img/features-2.svg",
  "/img/features-3.svg",
  "/img/features-4.svg",
];

const FALLBACK_SUBTITLES = [
  "WEDDING INSPIRATION",
  "VENDOR NETWORK",
  "WEDDING STORIES",
  "VENUE DISCOVERY",
];

export default function HomeFeaturedSection({
  title,
  platforms = [],
}: HomeFeaturedSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);

  if (!platforms || platforms.length === 0) return null;

  const handleScroll = () => {
    const el = gridRef.current;
    if (!el || el.clientWidth === 0) return;
    const step = el.clientWidth / 2;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIdx(Math.min(Math.max(idx, 0), platforms.length - 1));
  };

  const scrollToSlide = (idx: number) => {
    const el = gridRef.current;
    if (!el) return;
    const step = el.clientWidth / 2;
    el.scrollTo({ left: idx * step, behavior: "smooth" });
    setActiveIdx(idx);
  };

  return (
    <section className={styles.featuredWrapper}>
      <div className={styles.featuredContainer}>
        <div className={styles.featuredHeader}>
          <span className={styles.featuredEyebrow}>RECOGNIZED BY</span>
          <h2 className={styles.featuredTitle}>{title || "Featured On"}</h2>
          <p className={styles.featuredSubtitle}>
            Recognised by the names couples trust when planning their perfect
            celebration.
          </p>
        </div>

        <div
          ref={gridRef}
          onScroll={handleScroll}
          className={styles.featuredGrid}
        >
          {platforms.map((p, idx) => {
            const name = p.name || p.title || `Platform ${idx + 1}`;
            const logo =
              p.logo ||
              p.image ||
              (p as any).iconSrc ||
              (p as any).icon ||
              (p as any).logo_url ||
              (p as any).image_url ||
              (p as any).img ||
              FALLBACK_LOGOS[idx % FALLBACK_LOGOS.length];
            const rating = p.rating || "4.8";
            const subtitle =
              (p as any).subtitle ||
              (p as any).category ||
              FALLBACK_SUBTITLES[idx % FALLBACK_SUBTITLES.length];

            return (
              <div key={name + idx} className={styles.featuredCard}>
                <div className={styles.featuredLogoWrap}>
                  {logo ? (
                    <img
                      src={logo}
                      alt={name}
                      className={styles.featuredLogoImg}
                    />
                  ) : (
                    <span className={styles.featuredLogoFallback}>
                      {name.charAt(0)}
                    </span>
                  )}
                </div>

                <h3 className={styles.featuredName}>{name}</h3>
                <div className={styles.featuredStars}>★★★★★</div>
                <div className={styles.featuredScore}>
                  <strong>{rating}</strong> <span>/ 5</span>
                </div>
                <div className={styles.featuredSubLabel}>{subtitle}</div>
              </div>
            );
          })}
        </div>

        <div className={styles.featuredFooterNote}>
          <span className={styles.featuredFooterStar}>&#9734;</span>
          Celebrating love, backed by trusted names
        </div>

        <div className={styles.realWedMobileDots}>
          {platforms.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              onClick={() => scrollToSlide(idx)}
              className={`${styles.realWedMobileDot} ${
                activeIdx === idx ? styles.realWedMobileDotActive : ""
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
