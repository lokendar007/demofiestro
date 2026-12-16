"use client";

import React, { useRef, useState } from "react";
import styles from "./home.module.css";

interface CityItem {
  city?: string;
  name?: string;
  state?: string;
  image?: string;
}

interface VenueItem {
  _id?: string;
  id?: string | number;
  name?: string;
  title?: string;
  slug?: string;
  city?: string;
  rating?: number;
  rooms?: number | string;
  capacity?: number | string;
  image?: string;
  images?: string[];
  banner_image?: string;
}

interface HomeVenuesSectionProps {
  popularCitiesData?: {
    title?: string;
    cities?: CityItem[];
  };
  topVenuesData?: {
    title?: string;
    default_city?: string;
  };
  initialVenues?: VenueItem[];
}

const FALLBACK_CITIES: CityItem[] = [
  {
    city: "Jaipur",
    state: "Rajasthan",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80",
  },
  {
    city: "Udaipur",
    state: "Rajasthan",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80",
  },
  {
    city: "Pushkar",
    state: "Rajasthan",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=80",
  },
  {
    city: "Rishikesh",
    state: "Uttrakhand",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80",
  },
  {
    city: "Delhi",
    state: "India",
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80",
  },
  {
    city: "Ranthambore",
    state: "Rajasthan",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=600&q=80",
  },
];

const FALLBACK_VENUE_IMAGES = [
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
];

export default function HomeVenuesSection({
  popularCitiesData,
  topVenuesData,
  initialVenues = [],
}: HomeVenuesSectionProps) {
  const cities =
    popularCitiesData?.cities && popularCitiesData.cities.length > 0
      ? popularCitiesData.cities
      : FALLBACK_CITIES;

  const defaultCity =
    topVenuesData?.default_city || cities[0]?.city || cities[0]?.name || "Jaipur";

  const [selectedCity, setSelectedCity] = useState<string>(defaultCity);
  const [venues, setVenues] = useState<VenueItem[]>(initialVenues);
  const [activeVenueIdx, setActiveVenueIdx] = useState(0);
  const venuesGridRef = useRef<HTMLDivElement>(null);

  const handleVenuesScroll = () => {
    const el = venuesGridRef.current;
    if (!el || el.clientWidth === 0) return;
    const step = el.clientWidth + 16;
    const idx = Math.round(el.scrollLeft / step);
    setActiveVenueIdx(Math.min(Math.max(idx, 0), Math.max(displayedVenues.length - 1, 0)));
  };

  const scrollToVenue = (idx: number) => {
    const el = venuesGridRef.current;
    if (!el) return;
    const step = el.clientWidth + 16;
    el.scrollTo({ left: idx * step, behavior: "smooth" });
    setActiveVenueIdx(idx);
  };

  const handleCityClick = (cityName: string) => {
    setSelectedCity(cityName);
    setActiveVenueIdx(0);
    venuesGridRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  const displayedVenues = venues.slice(0, 4);

  return (
    <section className={styles.venuesWrapper}>
      <div className={styles.venuesContainer}>
        <h2 className={styles.venuesMainTitle}>
          {popularCitiesData?.title || "Popular Venues"}
        </h2>

        <div className={styles.venuesCitiesGrid}>
          {cities.map((c, idx) => {
            const cityName =
              c.city ||
              c.name ||
              (c as any).city_name ||
              (c as any).title ||
              FALLBACK_CITIES[idx % FALLBACK_CITIES.length].city ||
              `Jaipur`;
            const isActive =
              selectedCity.toLowerCase() === cityName.toLowerCase();
            return (
              <button
                key={cityName + idx}
                type="button"
                onClick={() => handleCityClick(cityName)}
                className={`${styles.venueCityTab} ${
                  isActive ? styles.venueCityTabActive : ""
                }`}
              >
                <div className={styles.venueCityCircleWrap}>
                  <img
                    src={
                      c.image ||
                      FALLBACK_CITIES[idx % FALLBACK_CITIES.length].image
                    }
                    alt={cityName}
                    className={styles.venueCityCircleImg}
                  />
                </div>
                <span className={styles.venueCityLabel}>{cityName}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.topVenuesHeader}>
          <h3 className={styles.topVenuesTitle}>
            Top Venues in{" "}
            <span className={styles.topVenuesCity}>{selectedCity}</span>
          </h3>
          <a href="/venues" className={styles.topVenuesViewAll}>
            View all
          </a>
        </div>

        <div
          ref={venuesGridRef}
          onScroll={handleVenuesScroll}
          className={styles.topVenuesGrid}
        >
          {displayedVenues.map((v, idx) => {
            const title = v.name || v.title || "Luxury Palace Resort";
            const img =
              v.banner_image ||
              v.image ||
              (v.images && v.images[0]) ||
              FALLBACK_VENUE_IMAGES[idx % FALLBACK_VENUE_IMAGES.length];
            const rating = v.rating || 4.6;
            const href = v.slug ? `/venues/${v.slug}` : "/venues";

            return (
              <a
                key={v._id || v.id || idx}
                href={href}
                className={styles.topVenueCard}
              >
                <div className={styles.topVenueImgWrap}>
                  <img
                    src={img}
                    alt={title}
                    className={styles.topVenueImg}
                  />
                </div>
                <div className={styles.topVenueBody}>
                  <h4 className={styles.topVenueName}>{title}</h4>
                  <div className={styles.topVenueRatingRow}>
                    <span className={styles.topVenueStars}>★★★★★</span>
                    <span className={styles.topVenueBadge}>{rating}</span>
                  </div>
                  <div className={styles.topVenueMeta}>
                    <div className={styles.topVenueMetaItem}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>
                      <div>
                        <div className={styles.topVenueMetaLabel}>Room Available</div>
                        <div className={styles.topVenueMetaVal}>{v.rooms || "150"}</div>
                      </div>
                    </div>
                    <div className={styles.topVenueMetaItem}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                      <div>
                        <div className={styles.topVenueMetaLabel}>Capacity</div>
                        <div className={styles.topVenueMetaVal}>{v.capacity || "500+"}</div>
                      </div>
                    </div>
                  </div>
                  <div className={styles.topVenueBtn}>
                    Explore Venue <span>&rarr;</span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {displayedVenues.length > 1 && (
          <div className={styles.realWedMobileDots}>
            {displayedVenues.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Venue ${idx + 1}`}
                onClick={() => scrollToVenue(idx)}
                className={`${styles.realWedMobileDot} ${
                  activeVenueIdx === idx ? styles.realWedMobileDotActive : ""
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
