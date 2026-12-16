"use client";

import React, { useState } from "react";
import styles from "./home.module.css";

const HERO_SLIDES = [
  {
    tag: "KERALA BACKWATERS",
    title: "Serene Backwater & Heritage Weddings",
    image: "/img/hero/kerala-wedding.jpg",
    href: "/venues",
  },
  {
    tag: "SIGNATURE HERITAGE",
    title: "The Royal Rajasthan Collection",
    image: "/img/hero/rajasthan-wedding.jpg",
    href: "/destination-wedding-in-udaipur",
  },
  {
    tag: "COASTAL LUXURY",
    title: "Sunlit Beachfront Celebrations",
    image: "/img/hero/goa-wedding.jpg",
    href: "/destination-wedding-planner-in-goa",
  },
  {
    tag: "MOUNTAIN RETREATS",
    title: "Himalayan Palace & Valley Vows",
    image: "/img/hero/himalayan-wedding.jpg",
    href: "/destination-wedding-planner-in-rishikesh",
  },
  {
    tag: "CITY OF LAKES",
    title: "Udaipur Waterfront Estates",
    image: "/img/hero/udaipur-wedding.jpg",
    href: "/destination-wedding-in-udaipur",
  },
  {
    tag: "DESERT FORTS",
    title: "Golden Citadel Celebrations",
    image: "/img/hero/jaisalmer-wedding.jpg",
    href: "/destination-wedding-planner-in-jaisalmer",
  },
];

export default function HomeHeroSlider() {
  const [centerIdx, setCenterIdx] = useState(1);
  const total = HERO_SLIDES.length;

  const prevIdx = (centerIdx - 1 + total) % total;
  const nextIdx = (centerIdx + 1) % total;

  const leftSlide = HERO_SLIDES[prevIdx];
  const centerSlide = HERO_SLIDES[centerIdx];
  const rightSlide = HERO_SLIDES[nextIdx];

  return (
    <div className={styles.heroSliderWrap}>
      <button
        type="button"
        onClick={() => setCenterIdx(prevIdx)}
        aria-label="Previous slide"
        className={`${styles.heroSliderNav} ${styles.heroSliderPrev}`}
      >
        &larr;
      </button>

      <div className={styles.heroCardsGrid}>
        <a href={leftSlide.href} className={styles.heroCard}>
          <img
            src={leftSlide.image}
            alt={leftSlide.title}
            className={styles.heroCardImage}
          />
          <div className={styles.heroCardOverlay}>
            <div>
              <span className={styles.heroCardPill}>{leftSlide.tag}</span>
            </div>
            <h3 className={styles.heroCardTitle}>{leftSlide.title}</h3>
          </div>
        </a>

        <a
          href={centerSlide.href}
          className={`${styles.heroCard} ${styles.heroCardCenter}`}
        >
          <img
            src={centerSlide.image}
            alt={centerSlide.title}
            className={styles.heroCardImage}
          />
          <div className={styles.heroCardOverlay}>
            <div className={styles.heroCardFooter}>
              <div>
                <span className={styles.heroCardPill}>{centerSlide.tag}</span>
                <h3 className={styles.heroCardTitle}>{centerSlide.title}</h3>
              </div>
              <span className={styles.heroCardArrow}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </div>
          </div>
        </a>

        <a href={rightSlide.href} className={styles.heroCard}>
          <img
            src={rightSlide.image}
            alt={rightSlide.title}
            className={styles.heroCardImage}
          />
          <div className={styles.heroCardOverlay}>
            <div>
              <span className={styles.heroCardPill}>{rightSlide.tag}</span>
            </div>
            <h3 className={styles.heroCardTitle}>{rightSlide.title}</h3>
          </div>
        </a>
      </div>

      <button
        type="button"
        onClick={() => setCenterIdx(nextIdx)}
        aria-label="Next slide"
        className={`${styles.heroSliderNav} ${styles.heroSliderNext}`}
      >
        &rarr;
      </button>
    </div>
  );
}
