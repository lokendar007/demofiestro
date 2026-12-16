"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  fetchVenueSuggestions,
  VenueSuggestionsResponse,
  VenueSuggestionVenue,
  VenueSuggestionCity,
} from "@/services/venuesService";

interface CitySearchConfig {
  popularSearches: string[];
  popularAreas: Array<{ name: string; label?: string }>;
  venueTypes?: string[];
}

const CITY_SEARCH_CONFIGS: Record<string, CitySearchConfig> = {
  goa: {
    popularSearches: [
      "Beachfront Resorts in Goa",
      "5 Star Luxury Hotels in South Goa",
      "Sunset Wedding Lawns in North Goa",
      "Taj Exotica Resort, Goa",
      "Grand Hyatt Goa",
      "The Leela Goa",
      "W Goa",
      "Private Beach Wedding Venues",
      "Heritage Portuguese Villas in Goa",
    ],
    popularAreas: [
      { name: "South Goa", label: "Quiet luxury beach resorts" },
      { name: "North Goa", label: "Vibrant coastal nightlife & lawns" },
      { name: "Candolim", label: "Beachfront 5-star properties" },
      { name: "Benaulim", label: "Pristine white sand venues" },
      { name: "Calangute", label: "Central beach hotels & banquets" },
      { name: "Cavelossim", label: "Exclusive riverside & seaside resorts" },
      { name: "Morjim", label: "Serene sunset beach lawns" },
    ],
    venueTypes: ["Beachfront Resort", "Private Beach Lawn", "Portuguese Villa", "5-Star Luxury Resort"],
  },
  jaipur: {
    popularSearches: [
      "Royal Palaces in Jaipur",
      "Heritage Fort Venues in Amer",
      "Luxury Wedding Resorts in Kukas",
      "Rambagh Palace, Jaipur",
      "Fairmont Jaipur",
      "Jai Mahal Palace, Jaipur",
      "The Leela Palace, Jaipur",
      "Wedding Lawns on Tonk Road",
      "Anantara Jewel Bagh Jaipur",
    ],
    popularAreas: [
      { name: "Kukas", label: "Grand luxury wedding resorts" },
      { name: "Amer", label: "Iconic royal heritage fort venues" },
      { name: "Tonk Road", label: "Spacious wedding lawns & resorts" },
      { name: "C-Scheme", label: "Central premium banquet halls" },
      { name: "Mansarovar", label: "Modern wedding hotels & spaces" },
      { name: "Sitapura", label: "Large capacity wedding resorts" },
    ],
    venueTypes: ["Royal Palace", "Heritage Fort", "Palace & Heritage", "Luxury Resort & Lawn"],
  },
  udaipur: {
    popularSearches: [
      "Lakeside Palaces in Udaipur",
      "The Oberoi Udaivilas, Udaipur",
      "Taj Lake Palace, Udaipur",
      "Heritage Haveli Venues in Udaipur",
      "Jagmandir Island Palace",
      "The Leela Palace Udaipur",
      "Royal Courtyard Venues in Udaipur",
      "Fateh Sagar Lake Wedding Hotels",
    ],
    popularAreas: [
      { name: "Lake Pichola", label: "Iconic island & lakefront palaces" },
      { name: "Fateh Sagar", label: "Scenic waterfront resorts & lawns" },
      { name: "Kodiyat", label: "Lush Aravali valley wedding resorts" },
      { name: "Sukher", label: "Modern banquet & convention hotels" },
      { name: "City Palace Area", label: "Historic royal heritage courtyards" },
    ],
    venueTypes: ["Lakeside Palace", "Island Palace", "Heritage Haveli", "Aravali Valley Resort"],
  },
  "jim-corbett": {
    popularSearches: [
      "Riverside Jungle Resorts in Jim Corbett",
      "Luxury Forest Wedding Lawns",
      "Taj Corbett Resort & Spa",
      "Namah Resort Jim Corbett",
      "The Solluna Resort Corbett",
      "Wilderness Destination Weddings",
      "Kosi River View Wedding Venues",
    ],
    popularAreas: [
      { name: "Dhikuli", label: "Riverside luxury wedding resorts" },
      { name: "Ramnagar", label: "Accessible hotels & banquets" },
      { name: "Marchula", label: "Scenic valley forest properties" },
      { name: "Mohan", label: "Deep jungle retreat venues" },
    ],
    venueTypes: ["Riverside Jungle Resort", "Forest Lawn", "Luxury Eco Lodge", "Wildlife Resort"],
  },
  mussoorie: {
    popularSearches: [
      "Mountain View Wedding Venues in Mussoorie",
      "Colonial Heritage Hotels in Mussoorie",
      "JW Marriott Mussoorie Walnut Grove",
      "Jaypee Residency Manor Mussoorie",
      "Valley View Sunset Lawns",
      "Himalayan Foothill Wedding Resorts",
    ],
    popularAreas: [
      { name: "The Mall Road", label: "Historic colonial hotel ballrooms" },
      { name: "Barlow Ganj", label: "Luxury five-star mountain estates" },
      { name: "Hathipaon", label: "Secluded cliffside valley lawns" },
      { name: "Kempty", label: "Serene green mountain resorts" },
    ],
    venueTypes: ["Himalayan View Resort", "Colonial Heritage Hotel", "Valley View Lawn", "Mountain Estate"],
  },
  delhi: {
    popularSearches: [
      "Luxury Farmhouses in Chattarpur",
      "5 Star Wedding Hotels in Delhi NCR",
      "Grand Banquet Halls in South Delhi",
      "Heritage Wedding Venues in Delhi",
      "The Leela Palace New Delhi",
      "Taj Palace New Delhi",
      "Expressway Wedding Lawns",
    ],
    popularAreas: [
      { name: "Chattarpur", label: "Sprawling luxury wedding farmhouses" },
      { name: "South Delhi", label: "5-star luxury city hotels" },
      { name: "Aerocity", label: "Modern airport convention hotels" },
      { name: "Civil Lines", label: "Colonial heritage banquet venues" },
    ],
    venueTypes: ["Luxury Farmhouse", "5-Star Hotel", "Heritage Lawn", "Grand Banquet"],
  },
  chandigarh: {
    popularSearches: [
      "Luxury Wedding Resorts in Chandigarh",
      "The Lalit Chandigarh",
      "JW Marriott Hotel Chandigarh",
      "Open Lawn Venues in Zirakpur",
      "Forest Hill Golf & Country Club",
      "Grand Banquets on Madhya Marg",
    ],
    popularAreas: [
      { name: "Zirakpur", label: "Large scale highway wedding resorts" },
      { name: "Sector 17 & 35", label: "Central luxury five-star hotels" },
      { name: "Nayagaon", label: "Scenic hill-edge golf resorts" },
    ],
    venueTypes: ["Luxury City Hotel", "Highway Resort Lawn", "Golf Country Club", "Grand Banquet"],
  },
  rishikesh: {
    popularSearches: [
      "Ganga Riverfront Wedding Venues",
      "Taj Rishikesh Resort & Spa",
      "Ananda in the Himalayas",
      "Aloha On The Ganges",
      "Spiritual & Luxury Riverbank Weddings",
      "Himalayan Foothill Wedding Lawns",
    ],
    popularAreas: [
      { name: "Tapovan", label: "Ganga view boutique resorts" },
      { name: "Singtali", label: "Exclusive 5-star private river beaches" },
      { name: "Shivpuri", label: "Riverside lawn properties" },
    ],
    venueTypes: ["Riverfront Resort", "Himalayan Sanctuary", "Ganga Beach Lawn", "Luxury Retreat"],
  },
  agra: {
    popularSearches: [
      "Taj Mahal View Wedding Venues",
      "The Oberoi Amarvilas, Agra",
      "ITC Mughal Agra",
      "Courtyard by Marriott Agra",
      "Mughal Heritage Wedding Lawns",
      "Fatehabad Road Wedding Hotels",
    ],
    popularAreas: [
      { name: "Fatehabad Road", label: "Primary luxury hotel & banquet belt" },
      { name: "Taj East Gate", label: "Direct Taj Mahal view properties" },
      { name: "Cantt", label: "Colonial garden wedding venues" },
    ],
    venueTypes: ["Taj View Luxury Hotel", "Mughal Heritage Resort", "Palatial Banquet", "Open Courtyard"],
  },
  jodhpur: {
    popularSearches: [
      "Royal Palace Weddings in Jodhpur",
      "Umaid Bhawan Palace, Jodhpur",
      "Welcomhotel by ITC Hotels Jodhpur",
      "Indana Palace Jodhpur",
      "Mehrangarh Fort View Venues",
      "Desert Royal Wedding Lawns",
    ],
    popularAreas: [
      { name: "Circuit House Road", label: "Historic royal palace venues" },
      { name: "Shikargarh", label: "Grand resort lawns & palaces" },
      { name: "Mandore", label: "Heritage garden settings" },
    ],
    venueTypes: ["Royal Palace", "Fort View Heritage Hotel", "Desert Palace", "Grand Lawns"],
  },
};

function getCitySearchData(
  cityRaw?: string,
  cityVenues?: any[]
): { popularSearches: string[]; popularAreas: Array<{ name: string; label?: string }> } {
  if (!cityRaw) return { popularSearches: [], popularAreas: [] };
  const key = cityRaw.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-");

  if (CITY_SEARCH_CONFIGS[key]) {
    return {
      popularSearches: CITY_SEARCH_CONFIGS[key].popularSearches,
      popularAreas: CITY_SEARCH_CONFIGS[key].popularAreas,
    };
  }

  const formattedCity = cityRaw.charAt(0).toUpperCase() + cityRaw.slice(1);
  const venueNames = (cityVenues || [])
    .map((v: any) => v.name)
    .filter(Boolean)
    .slice(0, 4);

  const dynamicSearches = [
    `Royal Palaces in ${formattedCity}`,
    `Luxury Wedding Resorts in ${formattedCity}`,
    `Best 5-Star Venues in ${formattedCity}`,
    `Grand Wedding Lawns in ${formattedCity}`,
    ...venueNames,
  ];

  return {
    popularSearches: dynamicSearches,
    popularAreas: [
      { name: `${formattedCity} Central`, label: "Prime city wedding locations" },
      { name: `${formattedCity} Highway`, label: "Spacious resorts & banquet lawns" },
    ],
  };
}

interface VenueSearchSuggestionsProps {
  query: string;
  isOpen: boolean;
  onClose: () => void;
  onSelectTerm: (term: string) => void;
  onSelectVenue?: (venue: VenueSuggestionVenue) => void;
  onSelectCity?: (city: string) => void;
  containerRef?: React.RefObject<HTMLElement | null>;
  className?: string;
  variant?: "dropdown" | "modal";
  onQueryChange?: (val: string) => void;
  style?: React.CSSProperties;
  city?: string;
  cityVenues?: any[];
}

export default function VenueSearchSuggestions({
  query,
  isOpen,
  onClose,
  onSelectTerm,
  onSelectVenue,
  onSelectCity,
  containerRef,
  className = "",
  variant = "dropdown",
  onQueryChange,
  style,
  city,
  cityVenues,
}: VenueSearchSuggestionsProps) {
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<VenueSuggestionsResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const cacheRef = useRef<Map<string, VenueSuggestionsResponse>>(new Map());
  const abortControllerRef = useRef<AbortController | null>(null);

  // Debounced fetch on query change or when opened
  useEffect(() => {
    if (!isOpen) return;

    const trimmedQuery = query.trim();
    const cacheKey = trimmedQuery.toLowerCase();

    // Check in-memory cache first
    if (cacheRef.current.has(cacheKey)) {
      setData(cacheRef.current.get(cacheKey)!);
      setIsLoading(false);
      return;
    }

    // Cancel any ongoing fetch
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsLoading(true);

    const timer = setTimeout(async () => {
      try {
        const res = await fetchVenueSuggestions(trimmedQuery, controller.signal);
        if (res) {
          cacheRef.current.set(cacheKey, res);
          setData(res);
        }
      } catch (err: any) {
        if (err?.name !== "AbortError") {
          console.error("Suggestions fetch error:", err);
        }
      } finally {
        setIsLoading(false);
      }
    }, trimmedQuery ? 250 : 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, isOpen]);

  // Click outside and Escape key handler
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(target) &&
        (!containerRef?.current || !containerRef.current.contains(target))
      ) {
        onClose();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, containerRef]);

  const cleanCity = (city || "").trim();
  const isCityScoped = Boolean(cleanCity);

  const citySearchData = useMemo(() => {
    if (!isCityScoped) return null;
    return getCitySearchData(cleanCity, cityVenues);
  }, [cleanCity, isCityScoped, cityVenues]);

  const rawPopularSearches: string[] =
    data?.popular_searches && data.popular_searches.length > 0
      ? data.popular_searches
      : data?.popular && data.popular.length > 0
      ? data.popular
      : [
          "Taj Rishikesh Resort & Spa",
          "Royal Palaces in Jaipur",
          "Beachfront Resorts in Goa",
          "Heritage Havelis in Udaipur",
          "Fairmont Jaipur",
        ];

  const effectivePopularSearches: string[] =
    isCityScoped && citySearchData?.popularSearches && citySearchData.popularSearches.length > 0
      ? citySearchData.popularSearches
      : rawPopularSearches;

  const popularAreas =
    isCityScoped && citySearchData?.popularAreas && citySearchData.popularAreas.length > 0
      ? citySearchData.popularAreas
      : [];

  const featuredCityVenues = useMemo(() => {
    if (!isCityScoped || !cityVenues || cityVenues.length === 0) return [];
    return cityVenues.slice(0, 4);
  }, [isCityScoped, cityVenues]);

  const trimmedQuery = query.trim();
  const hasQuery = Boolean(trimmedQuery);

  // Extract suggestions data from API
  const backendVenues: VenueSuggestionVenue[] = data?.venues || [];
  const destinations: VenueSuggestionCity[] =
    data?.destinations && data.destinations.length > 0
      ? data.destinations
      : data?.cities && data.cities.length > 0
      ? data.cities
      : [];
  const topDestinations = data?.top_destinations || [];
  const relatedTerms: string[] = data?.related_terms || [];

  // When searching with a query, prioritize city-specific matches first
  const venues: VenueSuggestionVenue[] = useMemo(() => {
    if (!hasQuery) return [];
    if (!isCityScoped) return backendVenues;

    const lowerQ = trimmedQuery.toLowerCase();

    // 1. Local matches from cityVenues
    const localMatches: VenueSuggestionVenue[] = (cityVenues || [])
      .filter((v: any) => {
        const name = (v.name || "").toLowerCase();
        const addr = (v.address || "").toLowerCase();
        const type = (v.venue_type || "").toLowerCase();
        return name.includes(lowerQ) || addr.includes(lowerQ) || type.includes(lowerQ);
      })
      .map((v: any) => ({
        id: v.id || v.slug,
        name: v.name,
        slug: v.slug,
        city: v.city || cleanCity,
        state: v.state || "",
        venue_type: v.venue_type || "Wedding Venue",
        rating: v.rating || 4.8,
        hero_image: v.hero_image || v.img || v.image,
      }));

    const seen = new Set<string>();
    const combined: VenueSuggestionVenue[] = [];

    // Local city matches first
    for (const v of localMatches) {
      if (!seen.has(v.slug)) {
        seen.add(v.slug);
        combined.push(v);
      }
    }

    // Backend venues in this city
    for (const v of backendVenues) {
      if (
        (v.city && v.city.toLowerCase() === cleanCity.toLowerCase()) ||
        (v.slug && v.slug.includes(cleanCity.toLowerCase()))
      ) {
        if (!seen.has(v.slug)) {
          seen.add(v.slug);
          combined.push(v);
        }
      }
    }

    // Other backend venues
    for (const v of backendVenues) {
      if (!seen.has(v.slug)) {
        seen.add(v.slug);
        combined.push(v);
      }
    }

    return combined;
  }, [hasQuery, isCityScoped, backendVenues, cityVenues, trimmedQuery, cleanCity]);

  if (!isOpen) return null;

  const handleVenueClick = (venue: VenueSuggestionVenue) => {
    onClose();
    if (onSelectVenue) {
      onSelectVenue(venue);
    } else {
      router.push(`/venues/${venue.slug}`);
    }
  };

  const handleCityClick = (targetCity: string) => {
    onClose();
    if (onSelectCity) {
      onSelectCity(targetCity);
    } else {
      const slug = targetCity
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      router.push(`/venues/${slug}`);
    }
  };

  const handleTermClick = (term: string) => {
    onClose();
    onSelectTerm(term);
  };

  const hasAnyMatches =
    venues.length > 0 || destinations.length > 0 || relatedTerms.length > 0;

  const content = (
    <div
      ref={dropdownRef}
      className={
        variant === "modal"
          ? `venue-search-suggestions-modal ${className}`
          : `venue-search-suggestions-dropdown ${className}`
      }
      style={
        variant === "modal"
          ? {
              position: "relative",
              width: "100%",
              maxWidth: "640px",
              maxHeight: "82vh",
              overflowY: "auto",
              backgroundColor: "#ffffff",
              borderRadius: "20px",
              padding: "20px",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.18)",
              border: "1px solid #ece5df",
              ...style,
            }
          : style
      }
      role="listbox"
      aria-label="Search suggestions"
      onClick={(e) => e.stopPropagation()}
    >
      {variant === "modal" && (
        <>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
            }}
          >
            <span
              style={{
                fontWeight: 600,
                fontSize: "16px",
                color: "#232323",
              }}
            >
              Search Venues &amp; Destinations
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search popup"
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                border: "1px solid #e6ddd6",
                backgroundColor: "#faf6f3",
                color: "#232323",
                fontSize: "18px",
                lineHeight: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              &times;
            </button>
          </div>
          {onQueryChange && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 14px",
                borderRadius: "12px",
                border: "1.5px solid #f2612d",
                backgroundColor: "#fffaf7",
                marginBottom: "16px",
              }}
            >
              <i className="bi bi-search" style={{ color: "#f2612d", fontSize: "15px" }} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder='Search venues, cities, e.g. "Taj Rambagh Palace"...'
                style={{
                  border: "none",
                  outline: "none",
                  background: "transparent",
                  width: "100%",
                  fontSize: "14px",
                  color: "#232323",
                }}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => onQueryChange("")}
                  aria-label="Clear search"
                  style={{
                    background: "none",
                    border: "none",
                    color: "#8c827a",
                    fontSize: "16px",
                    cursor: "pointer",
                    padding: 0,
                    lineHeight: 1,
                  }}
                >
                  &times;
                </button>
              )}
            </div>
          )}
        </>
      )}
      {/* Top subtle loading indicator */}
      {isLoading && (
        <div className="venue-suggestions-loading-bar">
          <div className="venue-suggestions-loading-indeterminate"></div>
        </div>
      )}

      {/* Case A: User has not typed anything yet (Focus / Empty state) */}
      {!hasQuery && (
        <div className="venue-suggestions-empty-state">
          {/* 1. Popular Searches */}
          {effectivePopularSearches.length > 0 && (
            <div className="venue-suggestions-section">
              <div className="venue-suggestions-section-header">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F26633"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
                </svg>
                <span>
                  {isCityScoped
                    ? `POPULAR SEARCHES IN ${cleanCity.toUpperCase()}`
                    : "POPULAR SEARCHES"}
                </span>
              </div>
              <div className="venue-suggestions-pills-wrap">
                {effectivePopularSearches.slice(0, 8).map((term, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="venue-suggestions-pill-btn"
                    onClick={() => handleTermClick(term)}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <span>{term}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 2A. If City Scoped: Popular Areas in this city */}
          {isCityScoped && popularAreas.length > 0 && (
            <div className="venue-suggestions-section mt-3">
              <div className="venue-suggestions-section-header">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F26633"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>POPULAR AREAS IN {cleanCity.toUpperCase()}</span>
              </div>
              <div className="venue-suggestions-areas-grid">
                {popularAreas.slice(0, 6).map((area: { name: string; label?: string }, idx: number) => (
                  <button
                    key={idx}
                    type="button"
                    className="venue-suggestions-area-card"
                    onClick={() => handleTermClick(area.name)}
                  >
                    {/* 1. Icon on top */}
                    <div className="venue-suggestions-area-icon">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#F26633"
                        strokeWidth="2.2"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>

                    {/* 2. Heading */}
                    <div className="venue-suggestions-area-name">{area.name}</div>

                    {/* 3. Paragraph */}
                    <p className="venue-suggestions-area-desc">
                      {area.label || `${cleanCity} area`}
                    </p>

                    {/* 4. Button */}
                    <span className="venue-suggestions-area-btn">Explore</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 2B. If Not City Scoped: Top Destinations Across India */}
          {!isCityScoped && (topDestinations.length > 0 || destinations.length > 0) && (
            <div className="venue-suggestions-section mt-3">
              <div className="venue-suggestions-section-header">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F26633"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>TOP DESTINATIONS</span>
              </div>
              <div className="venue-suggestions-destinations-grid">
                {(topDestinations.length > 0 ? topDestinations : destinations)
                  .slice(0, 6)
                  .map((dest: any, idx) => {
                    const countLabel =
                      typeof dest.count === "string" &&
                      dest.count.toLowerCase().includes("venue")
                        ? dest.count
                        : `${dest.count} Venues`;
                    return (
                      <button
                        key={idx}
                        type="button"
                        className="venue-suggestions-dest-item"
                        onClick={() => handleCityClick(dest.city)}
                      >
                        <div className="venue-suggestions-dest-icon">
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#F26633"
                            strokeWidth="2.2"
                          >
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                        </div>
                        <div className="venue-suggestions-dest-info">
                          <span className="venue-suggestions-dest-city">{dest.city}</span>
                          <span className="venue-suggestions-dest-state">{dest.state}</span>
                        </div>
                        <span className="venue-suggestions-dest-count">{countLabel}</span>
                      </button>
                    );
                  })}
              </div>
            </div>
          )}

          {/* 3. Featured Venues in this city (if city scoped) */}
          {isCityScoped && featuredCityVenues.length > 0 && (
            <div className="venue-suggestions-section mt-3">
              <div className="venue-suggestions-section-header">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F26633"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 21h18" />
                  <path d="M5 21V7l8-4v18" />
                  <path d="M19 21V11l-6-4" />
                </svg>
                <span>FEATURED VENUES IN {cleanCity.toUpperCase()}</span>
              </div>
              <div className="venue-suggestions-venues-list">
                {featuredCityVenues.map((v: any, idx: number) => {
                  const imageSrc =
                    v.hero_image || v.img || v.image || "/img/fiestro-destination-5.png";
                  return (
                    <button
                      key={v.slug || idx}
                      type="button"
                      className="venue-suggestions-venue-item"
                      onClick={() => handleVenueClick(v as any)}
                    >
                      <div className="venue-suggestions-venue-thumb-wrap">
                        <img
                          src={imageSrc}
                          alt={v.name}
                          className="venue-suggestions-venue-thumb"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "/img/fiestro-destination-5.png";
                          }}
                        />
                      </div>
                      <div className="venue-suggestions-venue-info">
                        <div className="venue-suggestions-venue-name text-truncate">
                          {v.name}
                        </div>
                        <div className="venue-suggestions-venue-meta">
                          <span className="venue-suggestions-venue-loc">
                            {v.city || cleanCity}
                          </span>
                          {v.venue_type && (
                            <span className="venue-suggestions-venue-type-badge">
                              {v.venue_type}
                            </span>
                          )}
                        </div>
                      </div>
                      {typeof v.rating === "number" && v.rating > 0 && (
                        <div className="venue-suggestions-venue-rating">
                          <i className="bi bi-star-fill text-warning me-1"></i>
                          <span>{v.rating.toFixed(1)}</span>
                        </div>
                      )}
                      <div className="venue-suggestions-item-arrow">
                        <i className="bi bi-chevron-right"></i>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Case B: User has typed a query */}
      {hasQuery && (
        <div className="venue-suggestions-results-state">
          {/* 1. Matching Venues */}
          {venues.length > 0 && (
            <div className="venue-suggestions-section">
              <div className="venue-suggestions-section-header">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F26633"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 21h18" />
                  <path d="M5 21V7l8-4v18" />
                  <path d="M19 21V11l-6-4" />
                </svg>
                <span>MATCHING VENUES ({venues.length})</span>
              </div>
              <div className="venue-suggestions-venues-list">
                {venues.slice(0, 6).map((venue) => {
                  const imageSrc =
                    venue.hero_image ||
                    venue.image ||
                    "/img/fiestro-destination-5.png";
                  return (
                    <button
                      key={venue.id || venue.slug}
                      type="button"
                      className="venue-suggestions-venue-item"
                      onClick={() => handleVenueClick(venue)}
                    >
                      <div className="venue-suggestions-venue-thumb-wrap">
                        <img
                          src={imageSrc}
                          alt={venue.name}
                          className="venue-suggestions-venue-thumb"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "/img/fiestro-destination-5.png";
                          }}
                        />
                      </div>
                      <div className="venue-suggestions-venue-info">
                        <div className="venue-suggestions-venue-name text-truncate">
                          {venue.name}
                        </div>
                        <div className="venue-suggestions-venue-meta">
                          <span className="venue-suggestions-venue-loc">
                            {venue.city}
                            {venue.state ? `, ${venue.state}` : ""}
                          </span>
                          {venue.venue_type && (
                            <span className="venue-suggestions-venue-type-badge">
                              {venue.venue_type}
                            </span>
                          )}
                        </div>
                      </div>
                      {typeof venue.rating === "number" && venue.rating > 0 && (
                        <div className="venue-suggestions-venue-rating">
                          <i className="bi bi-star-fill text-warning me-1"></i>
                          <span>{venue.rating.toFixed(1)}</span>
                        </div>
                      )}
                      <div className="venue-suggestions-item-arrow">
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
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. Matching Destinations */}
          {destinations.length > 0 && (
            <div className="venue-suggestions-section mt-3">
              <div className="venue-suggestions-section-header">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F26633"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>DESTINATIONS</span>
              </div>
              <div className="venue-suggestions-dest-list">
                {destinations.slice(0, 4).map((dest: any, idx) => {
                  const countLabel =
                    typeof dest.count === "string" &&
                    dest.count.toLowerCase().includes("venue")
                      ? dest.count
                      : `${dest.count} Venues`;
                  return (
                    <button
                      key={idx}
                      type="button"
                      className="venue-suggestions-dest-row-item"
                      onClick={() => handleCityClick(dest.city)}
                    >
                      <div className="venue-suggestions-dest-icon">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#F26633"
                          strokeWidth="2.2"
                        >
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                      </div>
                      <div className="venue-suggestions-dest-info">
                        <span className="venue-suggestions-dest-city">
                          {dest.city}
                        </span>
                        <span className="venue-suggestions-dest-state">
                          {dest.state}
                        </span>
                      </div>
                      <span className="venue-suggestions-dest-count">
                        {countLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. Related Search Terms */}
          {relatedTerms.length > 0 && (
            <div className="venue-suggestions-section mt-3">
              <div className="venue-suggestions-section-header">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F26633"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <span>RELATED SEARCHES</span>
              </div>
              <div className="venue-suggestions-terms-list">
                {relatedTerms.slice(0, 5).map((term, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="venue-suggestions-term-item"
                    onClick={() => handleTermClick(term)}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#9CA3AF"
                      strokeWidth="2"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <span>{term}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 4. No matches found */}
          {!isLoading && !hasAnyMatches && (
            <div className="venue-suggestions-no-matches">
              <div className="venue-suggestions-no-matches-icon">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#9CA3AF"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </div>
              <p className="venue-suggestions-no-matches-title">
                No matching venues found for &ldquo;{trimmedQuery}&rdquo;
              </p>
              <p className="venue-suggestions-no-matches-hint">
                Try searching by city (e.g., Jaipur, Udaipur), hotel name, or browse popular searches below.
              </p>

              {effectivePopularSearches.length > 0 && (
                <div className="venue-suggestions-pills-wrap mt-2 justify-content-center">
                  {effectivePopularSearches.slice(0, 6).map((term: string, idx: number) => (
                    <button
                      key={idx}
                      type="button"
                      className="venue-suggestions-pill-btn"
                      onClick={() => handleTermClick(term)}
                    >
                      <span>{term}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );

  if (variant === "modal") {
    return (
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(20, 16, 13, 0.55)",
          backdropFilter: "blur(4px)",
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px",
        }}
      >
        {content}
      </div>
    );
  }

  return content;
}
