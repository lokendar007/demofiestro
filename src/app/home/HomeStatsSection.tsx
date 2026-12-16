"use client";

import React, { useRef, useState } from "react";
import styles from "./home.module.css";

interface StatItem {
  value?: string | number;
  number?: string | number;
  label?: string;
  title?: string;
}

interface HomeStatsSectionProps {
  title?: string;
  stats?: StatItem[];
}

const FALLBACK_STATS: StatItem[] = [
  { value: "13+", label: "Years of Excellence" },
  { value: "100%", label: "Tailored Experiences" },
  { value: "1000+", label: "Experiential Weddings" },
];

export default function HomeStatsSection({
  title,
  stats,
}: HomeStatsSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const items = stats && stats.length > 0 ? stats : FALLBACK_STATS;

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
    <section className={styles.homeStatsBanner}>
      <div className={styles.homeStatsContainer}>
        <h2 className={styles.homeStatsTitle}>
          {title || "Years of Creating Extraordinary Experiences"}
        </h2>

        <div
          ref={gridRef}
          onScroll={handleScroll}
          className={styles.homeStatsGrid}
        >
          {items.map((item, idx) => (
            <div key={idx} className={styles.homeStatsItem}>
              <div className={styles.homeStatsValue}>
                {item.value ?? item.number}
              </div>
              <div className={styles.homeStatsLine} />
              <div className={styles.homeStatsLabel}>
                {item.label ?? item.title}
              </div>
            </div>
          ))}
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
