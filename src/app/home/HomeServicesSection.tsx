"use client";

import React, { useRef, useState } from "react";
import styles from "./home.module.css";

const SERVICES = [
  {
    title: "Destination Weddings",
    desc: "Live your dream wedding and create unforgettable memories at breathtaking locations with expert planning, venue selection, elegant décor, guest management, and luxury hospitality services.",
    linkText: "EXPLORE SERVICE",
    href: "/services",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
    ),
  },
  {
    title: "Wedding Planning",
    desc: "Fiestro Events is a leading wedding planning company in India that offers complete wedding planning solutions, so that you don't have to panic on your special day.",
    linkText: "EXPLORE PLANNING",
    href: "/wedding-planning-services",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    ),
  },
  {
    title: "Corporate Events",
    desc: "Make a lasting impact with professionally planned conferences, seminars, annual meetings, product launches, and corporate gatherings.",
    linkText: "VIEW CORPORATE",
    href: "/corporate-event-management",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
    ),
  },
  {
    title: "Venue Selection",
    desc: "Discover the perfect location for your occasion, from royal palaces and picturesque resorts to exotic beachside or unique mountain settings.",
    linkText: "BROWSE VENUES",
    href: "/venues",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01"/><path d="M9 12v.01"/><path d="M9 15v.01"/><path d="M9 18v.01"/></svg>
    ),
  },
  {
    title: "Wedding Décor & Design",
    desc: "Transform any venue into a breathtaking celebration with bespoke floral installations, custom mandaps, lighting design, and curated thematic styling.",
    linkText: "VIEW LOOKBOOK",
    href: "/gallery",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
    ),
  },
  {
    title: "Entertainment & Hospitality",
    desc: "Delight your guests with celebrity artists, live bands, cultural performances, seamless airport transfers, and warm five-star concierge care.",
    linkText: "CURATE LINEUP",
    href: "/services",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
    ),
  },
  {
    title: "Pre-wedding photography",
    desc: "Capture timeless love stories at iconic heritage palaces and scenic destinations with editorial-grade photography and cinematic filmmaking.",
    linkText: "VIEW PORTFOLIOS",
    href: "/real-weddings",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>
    ),
  },
  {
    title: "Social Events",
    desc: "Celebrate milestone anniversaries, private galas, and intimate family gatherings with bespoke planning and effortless execution.",
    linkText: "PLAN GATHERING",
    href: "/contact-us",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    ),
  },
];

export default function HomeServicesSection() {
  const [activeDot, setActiveDot] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const totalDots = SERVICES.length - 3; // 5 positions for 8 cards showing 4 at a time

  const handleViewportScroll = () => {
    const el = viewportRef.current;
    if (!el || el.clientWidth === 0) return;
    if (typeof window !== "undefined" && window.innerWidth <= 600) {
      const idx = Math.round(el.scrollLeft / (el.clientWidth * 0.85));
      setActiveDot(Math.min(Math.max(idx, 0), totalDots - 1));
    }
  };

  const handleDotClick = (idx: number) => {
    setActiveDot(idx);
    const el = viewportRef.current;
    if (el && typeof window !== "undefined" && window.innerWidth <= 600) {
      el.scrollTo({ left: idx * (el.clientWidth * 0.85), behavior: "smooth" });
    }
  };

  return (
    <section className={styles.servicesWrapper}>
      <div className={styles.servicesContainer}>
        <div className={styles.servicesHeader}>
          <h2 className={styles.servicesTitle}>End-to-end Event Management</h2>
          <p className={styles.servicesSubtitle}>
            Fiestro Events offers complete event and wedding management
            services, including initial strategy, venue selection, d&eacute;cor,
            entertainment, logistics, hospitality, and guest management, across
            Indian and international destinations. Our expert event planners
            ensure that your dream event is flawlessly planned and beautifully
            executed.
          </p>
        </div>

        <div
          ref={viewportRef}
          onScroll={handleViewportScroll}
          className={styles.servicesViewport}
        >
          <div
            className={styles.servicesGrid}
            style={
              typeof window !== "undefined" && window.innerWidth <= 600
                ? undefined
                : {
                    transform: `translateX(calc(-${activeDot} * (25% + 6px)))`,
                  }
            }
          >
            {SERVICES.map((item) => (
              <div key={item.title} className={styles.serviceCard}>
                <div className={styles.serviceIconBox}>{item.icon}</div>
                <h3 className={styles.serviceCardTitle}>{item.title}</h3>
                <p className={styles.serviceCardDesc}>{item.desc}</p>
                <a href={item.href} className={styles.serviceLink}>
                  {item.linkText} <span>&rarr;</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.servicesDots}>
          {Array.from({ length: totalDots }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              onClick={() => handleDotClick(idx)}
              className={`${styles.servicesDot} ${
                activeDot === idx ? styles.servicesDotActive : ""
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
