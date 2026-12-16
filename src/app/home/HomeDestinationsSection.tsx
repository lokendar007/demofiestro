"use client";

import React, { useRef, useState } from "react";
import styles from "./home.module.css";

interface DestinationCardItem {
  tag: string;
  guests: string;
  title: string;
  venues: string;
  image: string;
  href: string;
}

const INDIA_DESTINATIONS: DestinationCardItem[] = [
  {
    tag: "THE PINK CITY",
    guests: "150 – 600 Guests",
    title: "Jaipur, Rajasthan",
    venues: "Rambagh Palace • Fairmont • Jai Mahal",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
    href: "/destination-wedding-planner-in-jaipur",
  },
  {
    tag: "CITY OF LAKES",
    guests: "100 – 450 Guests",
    title: "Udaipur, Rajasthan",
    venues: "The Oberoi Udaivilas • Taj Lake Palace",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80",
    href: "/destination-wedding-in-udaipur",
  },
  {
    tag: "THE GOLDEN CITADEL",
    guests: "120 – 350 Guests",
    title: "Jaisalmer, Rajasthan",
    venues: "Suryagarh • Marriott Resort & Spa",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
    href: "/destination-wedding-planner-in-jaisalmer",
  },
  {
    tag: "THE BLUE CITY",
    guests: "150 – 500 Guests",
    title: "Jodhpur, Rajasthan",
    venues: "Umaid Bhawan Palace • Mehrangarh",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=80",
    href: "/destination-wedding-planner-in-jodhpur",
  },
  {
    tag: "COASTAL SANCTUARY",
    guests: "80 – 350 Guests",
    title: "South Goa",
    venues: "The St. Regis • Alila Diwa • W Goa",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
    href: "/destination-wedding-planner-in-goa",
  },
  {
    tag: "BACKWATER ESTATES",
    guests: "60 – 220 Guests",
    title: "Kumarakom, Kerala",
    venues: "Zuri Kumarakom • Taj Bekal Resort",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    href: "/venues",
  },
];

const INTERNATIONAL_DESTINATIONS: DestinationCardItem[] = [
  {
    tag: "DESERT LUXURY",
    guests: "120 – 500 Guests",
    title: "Dubai, UAE",
    venues: "Atlantis The Royal • Burj Al Arab",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80",
    href: "/destination-wedding-in-uae",
  },
  {
    tag: "TROPICAL PARADISE",
    guests: "80 – 300 Guests",
    title: "Phuket, Thailand",
    venues: "Amanpuri • Trisara • Rosewood Phuket",
    image:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=900&q=80",
    href: "/destination-wedding-in-thailand",
  },
  {
    tag: "ISLAND CLIFFS",
    guests: "60 – 250 Guests",
    title: "Bali, Indonesia",
    venues: "Bvlgari Resort • AYANA Estate",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80",
    href: "/destination-wedding-in-indonesia",
  },
  {
    tag: "ATOLL SERENITY",
    guests: "40 – 150 Guests",
    title: "Maldives",
    venues: "Soneva Fushi • St. Regis Vommuli",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80",
    href: "/destination-wedding-in-maldives",
  },
  {
    tag: "COASTAL HERITAGE",
    guests: "80 – 320 Guests",
    title: "Phu Quoc, Vietnam",
    venues: "JW Marriott Emerald Bay • Regent",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80",
    href: "/destination-wedding-in-vietnam",
  },
  {
    tag: "SOUTH AMERICA",
    guests: "100 – 400 Guests",
    title: "Rio de Janeiro, Brazil",
    venues: "Belmond Copacabana Palace • Fasano",
    image:
      "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=900&q=80",
    href: "/destination-wedding-in-brazil",
  },
];

export default function HomeDestinationsSection() {
  const [activeTab, setActiveTab] = useState<"india" | "international">("india");
  const [activeIdx, setActiveIdx] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const items =
    activeTab === "india" ? INDIA_DESTINATIONS : INTERNATIONAL_DESTINATIONS;

  const handleScroll = () => {
    const el = gridRef.current;
    if (!el || el.clientWidth === 0) return;
    const step = el.clientWidth + 16;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIdx(Math.min(Math.max(idx, 0), items.length - 1));
  };

  const scrollToSlide = (idx: number) => {
    const el = gridRef.current;
    if (!el) return;
    const step = el.clientWidth + 16;
    el.scrollTo({ left: idx * step, behavior: "smooth" });
    setActiveIdx(idx);
  };

  const handleTabChange = (tab: "india" | "international") => {
    setActiveTab(tab);
    setActiveIdx(0);
    gridRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  return (
    <section id="destinations" className={styles.destWrapper}>
      <div className={styles.destContainer}>
        <div className={styles.destHeader}>
          <h2 className={styles.destTitle}>Fiestro Wedding Destinations</h2>
          <p className={styles.destSubtitle}>
            At Fiestro Events, we strive to make marriages memorable. Discover
            iconic wedding destinations across India and around the globe—from
            royal palaces and luxury resorts to exotic beachside sanctuaries and
            scenic mountain retreats.
          </p>

          <div className={styles.destTabs}>
            <button
              type="button"
              onClick={() => handleTabChange("india")}
              className={`${styles.destTabBtn} ${
                activeTab === "india" ? styles.destTabActive : ""
              }`}
            >
              India
            </button>
            <button
              type="button"
              onClick={() => handleTabChange("international")}
              className={`${styles.destTabBtn} ${
                activeTab === "international" ? styles.destTabActive : ""
              }`}
            >
              International
            </button>
          </div>
        </div>

        <div
          ref={gridRef}
          onScroll={handleScroll}
          className={styles.destGrid}
        >
          {items.map((item) => (
            <a key={item.title} href={item.href} className={styles.destCard}>
              <img
                src={item.image}
                alt={item.title}
                className={styles.destCardImg}
              />
              <div className={styles.destCardOverlay}>
                <div className={styles.destCardTop}>
                  <span className={styles.destTagPill}>{item.tag}</span>
                  <span className={styles.destGuestPill}>{item.guests}</span>
                </div>

                <div className={styles.destCardBottom}>
                  <h3 className={styles.destCardTitle}>{item.title}</h3>
                  <p className={styles.destCardVenues}>{item.venues}</p>
                  <div className={styles.destCardDivider} />
                  <div className={styles.destCardFooter}>
                    <span className={styles.destExploreText}>
                      Explore Venues &amp; Packages
                    </span>
                    <span className={styles.destArrowCircle}>
                      <svg
                        width="14"
                        height="14"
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
              </div>
            </a>
          ))}
        </div>

        {items.length > 1 && (
          <div className={styles.realWedMobileDots}>
            {items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Destination ${idx + 1}`}
                onClick={() => scrollToSlide(idx)}
                className={`${styles.realWedMobileDot} ${
                  activeIdx === idx ? styles.realWedMobileDotActive : ""
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
