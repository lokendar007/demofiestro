"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export interface SeasonVenueItem {
  name?: string;
  title?: string;
  venue_name?: string;
  img?: string;
  image?: string;
  cover_image?: string;
  rating?: number | string;
  rooms?: string;
  rooms_count?: string;
  capacity?: string;
  capacity_text?: string;
  link?: string;
  linkUrl?: string;
  venue_link_url?: string;
  description?: string;
  desc?: string;
  [key: string]: any;
}

export interface SeasonData {
  name: string;
  title: string;
  desc: string;
  badges: string[];
  venues?: SeasonVenueItem[];
  [key: string]: any;
}

export interface WeatherWeddingSectionProps {
  city?: string;
  data?: {
    title?: string;
    seasons?: {
      seasonName?: string;
      name?: string;
      season_tab_label?: string;
      tab_label?: string;
      title?: string;
      heading_title?: string;
      description?: string;
      desc?: string;
      climate_description?: string;
      tags?: string[] | string;
      badges?: string[] | string;
      highlight_badges?: string[] | string;
      feature_tags?: string[] | string;
      venues?: SeasonVenueItem[];
      suggested_venues?: SeasonVenueItem[];
      suggestedVenues?: SeasonVenueItem[];
      venue_cards?: SeasonVenueItem[];
      [key: string]: any;
    }[];
    is_active?: boolean;
    [key: string]: any;
  };
  suggestedVenuesData?: {
    title?: string;
    is_active?: boolean;
    venues?: SeasonVenueItem[];
    [key: string]: any;
  };
}

export default function WeatherWeddingSection({
  city,
  data,
  suggestedVenuesData,
}: WeatherWeddingSectionProps) {
  const pathname = usePathname();
  const isUAE = pathname?.includes("destination-wedding-in-uae");
  const sectionTitle =
    data?.title ||
    (city
      ? `Weather in ${city} for Weddings`
      : isUAE
      ? "Weather in UAE for Weddings"
      : "Weather in Jaipur for Weddings");

  const [activeSeason, setActiveSeason] = useState<number>(0);

  const defaultSuggestedVenues: SeasonVenueItem[] = [
    {
      img: "/img/fiestro-destination-4.png",
      name: "Rambagh Palace, Jaipur",
      rating: 4.8,
      rooms: "100+",
      capacity: "2500",
      link: "/venues/rambagh-palace-jaipur",
    },
    {
      img: "/img/fiestro-destination-5.png",
      name: "Jai Mahal Palace, Jaipur",
      rating: 4.8,
      rooms: "100+",
      capacity: "2500",
      link: "/venues/jai-mahal-palace-jaipur",
    },
    {
      img: "/img/fiestro-destination-3.png",
      name: "Fairmont, Jaipur",
      rating: 4.8,
      rooms: "240+",
      capacity: "2000",
      link: "/venues/fairmont-jaipur",
    },
    {
      img: "/img/fiestro-destination-4.png",
      name: "The Oberoi Rajvilas, Jaipur",
      rating: 4.9,
      rooms: "70+",
      capacity: "1500",
      link: "/venues/the-oberoi-rajvilas-jaipur",
    },
  ];

  const jaipurSeasons: SeasonData[] = [
    {
      name: "Winter Season",
      title: "Winter Wedding Season",
      desc: "Winter is the most popular season for destination weddings in Jaipur. Pleasant temperatures, clear skies, and comfortable evenings create the perfect setting for outdoor ceremonies, palace weddings, and grand receptions. The season also offers ideal conditions for wedding photography, guest experiences, and multi-day celebrations.",
      badges: ["Perfect Weather", "Outdoor Function", "Palace Wedding", "Sunset Photography"],
      venues: defaultSuggestedVenues,
    },
    {
      name: "Spring Season",
      title: "Spring Wedding Season",
      desc: "Spring brings vibrant blooms and pleasant breeze across Jaipur's heritage palaces. A wonderful time for daytime outdoor celebrations, colorful haldi functions, and poolside sangeet nights.",
      badges: ["Pleasant Breeze", "Daytime Events", "Floral Vibe", "Comfortable Nights"],
      venues: defaultSuggestedVenues,
    },
    {
      name: "Monsoon Season",
      title: "Monsoon Wedding Season",
      desc: "Monsoon transforms Rajasthan's landscape into lush green vistas with romantic misty weather. Perfect for cozy indoor palace ballrooms, covered courtyard mandaps, and regal monsoon weddings.",
      badges: ["Lush Greenery", "Romantic Setting", "Indoor Luxury", "Special Pricing"],
      venues: defaultSuggestedVenues,
    },
    {
      name: "Summer Season",
      title: "Summer Wedding Season",
      desc: "Summer offers exclusive luxury palace availability with air-conditioned indoor banquet halls, late evening night receptions, and premium royal hospitality options.",
      badges: ["AC Banquets", "Night Celebrations", "Exclusive Access", "Royal Hospitality"],
      venues: defaultSuggestedVenues,
    },
  ];

  const uaeSeasons: SeasonData[] = [
    {
      name: "Winter Season",
      title: "Winter Wedding Season",
      desc: "Winter is the most popular season for destination weddings in UAE. Pleasant temperatures, clear skies, and comfortable evenings create the perfect setting for outdoor beachfront ceremonies, luxury resort weddings, and grand receptions. The season also offers ideal conditions for wedding photography, guest experiences, and multi-day celebrations.",
      badges: ["Perfect Weather", "Outdoor Function", "Palace Wedding", "Sunset Photography"],
      venues: defaultSuggestedVenues,
    },
    {
      name: "Spring Season",
      title: "Spring Wedding Season",
      desc: "Spring brings warm sunshine and gentle sea breezes across UAE's ultra-luxury resorts. A wonderful time for daytime outdoor celebrations, colorful sangeet galas, and poolside welcome parties.",
      badges: ["Pleasant Breeze", "Daytime Events", "Resort Vibes", "Comfortable Nights"],
      venues: defaultSuggestedVenues,
    },
    {
      name: "Monsoon Season",
      title: "Autumn Wedding Season",
      desc: "Autumn transforms the Arabian Gulf vistas into tranquil romantic settings. Perfect for cozy indoor ballrooms, starlit desert mandaps, and regal celebrations.",
      badges: ["Lush Greenery", "Romantic Setting", "Indoor Luxury", "Special Pricing"],
      venues: defaultSuggestedVenues,
    },
    {
      name: "Summer Season",
      title: "Summer Wedding Season",
      desc: "Summer offers exclusive 7-star palace ballroom availability with grand air-conditioned indoor banquet halls, late evening receptions, and VIP royal hospitality.",
      badges: ["AC Banquets", "Night Celebrations", "Exclusive Access", "Royal Hospitality"],
      venues: defaultSuggestedVenues,
    },
  ];

  const hasDynamicSeasons = Boolean(data?.seasons && data.seasons.length > 0);

  const dynamicSeasons: SeasonData[] = hasDynamicSeasons
    ? (data!.seasons!).map((s) => {
        const rawTags =
          (s as any).highlight_badges ||
          (s as any).feature_tags ||
          s.tags ||
          s.badges ||
          [];
        const badges: string[] = Array.isArray(rawTags)
          ? rawTags.map((t: any) => String(t).trim()).filter(Boolean)
          : typeof rawTags === "string"
          ? rawTags.split(",").map((t: string) => t.trim()).filter(Boolean)
          : [];

        const rawVenues =
          (s as any).venues ||
          (s as any).suggested_venues ||
          (s as any).suggestedVenues ||
          (s as any).venue_cards ||
          [];

        const venues: SeasonVenueItem[] = Array.isArray(rawVenues)
          ? rawVenues.map((v: any) => {
              const rawRating = Number(v.rating);
              return {
                name: v.title || v.name || v.venue_name || "Wedding Venue",
                img: v.image || v.cover_image || v.img || "/img/fiestro-destination-5.png",
                rating: !isNaN(rawRating) && rawRating > 0 ? rawRating : 4.8,
                rooms: v.rooms_count || v.rooms || "100+",
                capacity: v.capacity_text || v.capacity || "2500",
                link: v.linkUrl || v.venue_link_url || v.link || v.url || "/venues",
                desc: v.description || v.desc || "",
              };
            })
          : [];

        return {
          name:
            (s as any).season_tab_label ||
            s.seasonName ||
            (s as any).tab_label ||
            s.name ||
            s.title ||
            "",
          title:
            (s as any).heading_title ||
            s.title ||
            s.seasonName ||
            s.name ||
            "",
          desc:
            (s as any).climate_description ||
            s.description ||
            s.desc ||
            "",
          badges,
          venues,
        };
      })
    : isUAE
    ? uaeSeasons
    : jaipurSeasons;

  const activeSeasonList = dynamicSeasons;
  const safeActiveIndex = activeSeason < activeSeasonList.length ? activeSeason : 0;
  const current =
    activeSeasonList[safeActiveIndex] ||
    activeSeasonList[0] || {
      name: "",
      title: "",
      desc: "",
      badges: [],
      venues: [],
    };

  // Determine active venues for the current season tab
  const activeSeasonVenues: SeasonVenueItem[] =
    current.venues && current.venues.length > 0
      ? current.venues
      : !hasDynamicSeasons && suggestedVenuesData?.venues && suggestedVenuesData.venues.length > 0
      ? suggestedVenuesData.venues.map((v: any) => {
          const rawRating = Number(v.rating);
          return {
            name: v.title || v.name || v.venue_name || "Wedding Venue",
            img: v.image || v.cover_image || v.img || "/img/fiestro-destination-5.png",
            rating: !isNaN(rawRating) && rawRating > 0 ? rawRating : 4.8,
            rooms: v.rooms_count || v.rooms || "100+",
            capacity: v.capacity_text || v.capacity || "2500",
            link: v.linkUrl || v.venue_link_url || v.link || v.url || "/venues",
            desc: v.description || v.desc || "",
          };
        })
      : !hasDynamicSeasons
      ? defaultSuggestedVenues
      : [];

  const suggestedVenuesTitle =
    suggestedVenuesData?.title && !suggestedVenuesData.title.toLowerCase().includes("for")
      ? `${suggestedVenuesData.title} for ${current.name || "This Season"}`
      : suggestedVenuesData?.title ||
        `Suggested Venues for ${current.name || "This Season"}`;

  const renderVenueCard = (venue: SeasonVenueItem) => {
    const rawVal = Number(venue.rating);
    const ratingVal = !isNaN(rawVal) && rawVal > 0 ? rawVal : 4.8;
    return (
      <div className="venue-detail-card">
        <div className="venue-detail-img-wrapper">
          <img
            src={venue.img || "/img/fiestro-destination-5.png"}
            alt={venue.name}
            className="venue-detail-img"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = "/img/fiestro-destination-5.png";
            }}
          />
        </div>
        <div className="venue-detail-body">
          <h3 className="venue-detail-name">{venue.name}</h3>
          <div className="venue-detail-rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <i
                key={star}
                className={`bi ${
                  star <= Math.round(ratingVal)
                    ? "bi-star-fill venue-star"
                    : "bi-star venue-star-empty"
                } me-1`}
              ></i>
            ))}
            <span className="venue-rating-badge">
              {ratingVal.toFixed(1)}
            </span>
          </div>

          {venue.desc && (
            <p
              className="venue-detail-desc"
              style={{
                fontSize: "13px",
                color: "#6c757d",
                lineHeight: "1.4",
                marginBottom: "12px",
                overflow: "hidden",
                textOverflow: "ellipsis",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
              }}
            >
              {venue.desc}
            </p>
          )}

          <div className="venue-specs-row">
            <div className="venue-spec-col">
              <span className="venue-spec-icon">
                <img
                  src="/Rooms.svg"
                  alt="Rooms"
                  width={20}
                  height={20}
                  style={{ display: "inline-block", verticalAlign: "middle" }}
                />
              </span>
              <div className="venue-spec-info">
                <span className="venue-spec-label">Room Available</span>
                <span className="venue-spec-val">{venue.rooms || "100+"}</span>
              </div>
            </div>
            <div className="venue-specs-divider"></div>
            <div className="venue-spec-col">
              <span className="venue-spec-icon">
                <img
                  src="/capacity-icon.svg"
                  alt="Capacity"
                  width={20}
                  height={20}
                  style={{ display: "inline-block", verticalAlign: "middle" }}
                />
              </span>
              <div className="venue-spec-info">
                <span className="venue-spec-label">Capacity</span>
                <span className="venue-spec-val">{venue.capacity || "2500"}</span>
              </div>
            </div>
          </div>

          <Link
            href={venue.link || "/venues"}
            className="venue-explore-btn text-decoration-none"
          >
            Explore Venue <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </div>
    );
  };

  return (
    <section className="top-bottom-space weather-section">
      <div className="container-width">
        {/* Section Heading */}
        <h2 className="weather-title">
          {sectionTitle}
        </h2>

        {/* Season Tabs Header */}
        <div className="weather-tabs-row">
          {activeSeasonList.map((season, idx) => (
            <button
              key={idx}
              className={`weather-tab-btn ${safeActiveIndex === idx ? "active" : ""}`}
              onClick={() => setActiveSeason(idx)}
            >
              {season.name}
            </button>
          ))}
        </div>

        {/* Season Info Card Box */}
        <div className="weather-info-box">
          <h3 className="weather-info-title">{current.title}</h3>
          <p className="weather-info-desc">{current.desc}</p>

          <div className="weather-badges-row">
            {current.badges.map((badge, idx) => (
              <div key={idx} className="weather-badge-item">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <polygon points="6,1 11,10 1,10" fill="#FF703D" />
                </svg>
                <span className="weather-badge-text">{badge}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Suggested Venues Sub-Section */}
        <div className="weather-suggested-venues-container mt-4 pt-2">
          <h3 className="suggested-venues-title">{suggestedVenuesTitle}</h3>

          {activeSeasonVenues.length > 0 ? (
            /* Suggested Venues Grid on Desktop / Slider on Mobile */
            <div className="suggested-venues-row venues-mobile-slider">
              {activeSeasonVenues.map((venue, idx) => (
                <div key={idx} className="suggested-venue-card-col venues-mobile-slider-item">
                  {renderVenueCard(venue)}
                </div>
              ))}
            </div>
          ) : (
            <div
              className="weather-no-venues-box text-center py-4 my-2"
              style={{
                background: "#fafafa",
                borderRadius: "16px",
                border: "1px dashed #e0e0e0",
                padding: "32px 16px",
              }}
            >
              <p
                className="mb-0"
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "15px",
                  color: "#8E8E93",
                }}
              >
                No venues available for {current.name || "this season"}.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
