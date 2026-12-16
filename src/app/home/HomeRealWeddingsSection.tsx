"use client";

import React, { useRef, useState } from "react";
import styles from "./home.module.css";

interface WeddingItem {
  title?: string;
  name?: string;
  couple_name?: string;
  venue?: string;
  location?: string;
  description?: string;
  story?: string;
  image?: string;
  banner_image?: string;
  slug?: string;
}

interface HomeRealWeddingsSectionProps {
  title?: string;
  description?: string;
  weddings?: WeddingItem[];
}

const FALLBACK_WEDDINGS: WeddingItem[] = [
  {
    title: "Manshi & Kaushal",
    venue: "Taj Jai Mahal Palace",
    description:
      "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love.",
    image:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Noor & Vansh",
    venue: "Fairmont, Jaipur",
    description:
      "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Kashish & Yash",
    venue: "Taj Aravali, Udaipur",
    description:
      "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love.",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
  },
];

export default function HomeRealWeddingsSection({
  title,
  description,
  weddings = [],
}: HomeRealWeddingsSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);

  const items =
    weddings && weddings.length >= 4
      ? weddings.slice(0, 4)
      : [...(weddings || []), ...FALLBACK_WEDDINGS].slice(0, 4);

  const handleScroll = () => {
    const el = gridRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    setActiveIdx(Math.min(Math.max(idx, 0), items.length - 1));
  };

  const scrollToSlide = (idx: number) => {
    const el = gridRef.current;
    if (!el) return;
    el.scrollTo({ left: idx * el.clientWidth, behavior: "smooth" });
    setActiveIdx(idx);
  };

  return (
    <section className={styles.realWedWrapper}>
      <div className={styles.realWedContainer}>
        <div className={styles.realWedHeader}>
          <h2 className={styles.realWedTitle}>{title || "Real Weddings"}</h2>
          {description && (
            <p className={styles.realWedSubtitle}>{description}</p>
          )}
        </div>

        <div
          ref={gridRef}
          onScroll={handleScroll}
          className={styles.realWedFourGrid}
        >
          {items.map((w, idx) => {
            const name = w.couple_name || w.title || w.name || "Real Wedding";
            const venue = w.venue || w.location || "Rajasthan, India";
            const img =
              w.banner_image ||
              w.image ||
              (w as any).cover_image ||
              (w as any).main_image ||
              (w as any).thumbnail ||
              (w as any).featured_image ||
              FALLBACK_WEDDINGS[idx % FALLBACK_WEDDINGS.length].image;
            const desc =
              w.description ||
              w.story ||
              FALLBACK_WEDDINGS[idx % FALLBACK_WEDDINGS.length].description;
            const href = w.slug ? `/real-weddings/${w.slug}` : "/real-weddings";

            return (
              <a
                key={name + idx}
                href={href}
                className={styles.realWedFourCard}
              >
                <div className={styles.realWedFourImgWrap}>
                  <img
                    src={img}
                    alt={name}
                    className={styles.realWedFourImg}
                  />
                  <div className={styles.realWedFourAvatar}>
                    <img src={img} alt={name} />
                  </div>
                </div>

                <div className={styles.realWedFourBody}>
                  <div className={styles.realWedFourVenueRow}>
                    <span className={styles.realWedFourVenuePill}>{venue}</span>
                  </div>
                  <h3 className={styles.realWedFourName}>{name}</h3>
                  <p className={styles.realWedFourDesc}>{desc}</p>
                  <span className={styles.realWedFourLink}>
                    Read Their Story <span>&rarr;</span>
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        <div className={styles.realWedMobileDots}>
          {items.map((_, idx) => (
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
