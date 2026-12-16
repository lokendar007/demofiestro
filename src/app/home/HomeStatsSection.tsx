import React from "react";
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
  const items = stats && stats.length > 0 ? stats : FALLBACK_STATS;

  return (
    <section className={styles.homeStatsBanner}>
      <div className={styles.homeStatsContainer}>
        <h2 className={styles.homeStatsTitle}>
          {title || "Years of Creating Extraordinary Experiences"}
        </h2>

        <div className={styles.homeStatsGrid}>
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
      </div>
    </section>
  );
}
