"use client";

import { useState, useCallback } from "react";
import {
  HomePopularVenuesCitiesSection,
  HomeTopVenuesSection,
} from "@/services/pagesService";
import { fetchPublicVenues, Venue } from "@/services/venuesService";
import PopularVenuesSection from "./PopularVenuesSection";
import TopVenuesSection, { VenueCardItem } from "./TopVenuesSection";

interface HomeVenuesExplorerProps {
  popularCitiesData?: HomePopularVenuesCitiesSection;
  topVenuesData?: HomeTopVenuesSection;
  initialVenues?: Venue[];
}

export default function HomeVenuesExplorer({
  popularCitiesData,
  topVenuesData,
  initialVenues = [],
}: HomeVenuesExplorerProps) {
  const defaultCity = topVenuesData?.default_city || "Jaipur";
  const [activeCity, setActiveCity] = useState<string>(defaultCity);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Map initial venues from API or fallback
  const mapVenueToCard = (v: any): VenueCardItem => ({
    img: v.hero_image || v.image || "/img/fiestro-destination-5.png",
    name: v.name || v.title || `Top Venue, ${activeCity}`,
    slug: v.slug || v.linkUrl?.replace(/^\/venues\//, "") || "rambagh-palace-jaipur",
    rating: typeof v.rating === "number" ? v.rating : 4.8,
    rooms: v.rooms_count || "100+",
    capacity: v.capacity_text || (v.max_capacity ? String(v.max_capacity) : "2500"),
  });

  const [venues, setVenues] = useState<VenueCardItem[]>(() => {
    if (initialVenues && initialVenues.length > 0) {
      return initialVenues.map(mapVenueToCard);
    }
    if (topVenuesData?.venues && topVenuesData.venues.length > 0) {
      return topVenuesData.venues.map(mapVenueToCard);
    }
    return [
      {
        img: "/img/fiestro-destination-5.png",
        name: `Rambagh Palace, ${defaultCity}`,
        slug: "rambagh-palace-jaipur",
        rating: 4.8,
        rooms: "100+",
        capacity: "2500",
      },
      {
        img: "/img/fiestro-destination-5.png",
        name: `The Oberoi Rajvilas, ${defaultCity}`,
        slug: "the-oberoi-rajvilas",
        rating: 4.9,
        rooms: "80+",
        capacity: "1500",
      },
      {
        img: "/img/fiestro-destination-3.png",
        name: `Jai Mahal Palace, ${defaultCity}`,
        slug: "jai-mahal-palace",
        rating: 4.7,
        rooms: "120+",
        capacity: "2000",
      },
      {
        img: "/img/fiestro-destination-4.png",
        name: `Fairmont, ${defaultCity}`,
        slug: "fairmont-jaipur",
        rating: 4.8,
        rooms: "240+",
        capacity: "3000",
      },
    ];
  });

  const handleSelectCity = useCallback(
    async (city: string) => {
      setActiveCity(city);

      if (topVenuesData?.source_mode === "manual") {
        // In manual mode, keep custom curated venues
        return;
      }

      setIsLoading(true);
      try {
        const res = await fetchPublicVenues({ city, limit: 4 });
        if (res && res.items && res.items.length > 0) {
          setVenues(res.items.map(mapVenueToCard));
        } else {
          // Graceful fallback with city name if no venues in DB for selected city
          setVenues([
            {
              img: "/img/fiestro-destination-5.png",
              name: `Grand Palace Resort, ${city}`,
              slug: "grand-palace-resort",
              rating: 4.8,
              rooms: "100+",
              capacity: "2500",
            },
            {
              img: "/img/fiestro-destination-3.png",
              name: `Royal Heritage Haveli, ${city}`,
              slug: "royal-heritage-haveli",
              rating: 4.7,
              rooms: "80+",
              capacity: "1800",
            },
            {
              img: "/img/fiestro-destination-4.png",
              name: `Taj Gateway Resort, ${city}`,
              slug: "taj-gateway-resort",
              rating: 4.9,
              rooms: "150+",
              capacity: "2200",
            },
            {
              img: "/img/fiestro-destination-5.png",
              name: `The Leela Palace, ${city}`,
              slug: "the-leela-palace",
              rating: 4.9,
              rooms: "120+",
              capacity: "3000",
            },
          ]);
        }
      } catch (err) {
        console.warn("[HomeVenuesExplorer] Error fetching venues for city:", city, err);
      } finally {
        setIsLoading(false);
      }
    },
    [topVenuesData?.source_mode]
  );

  return (
    <>
      {/* 3. Popular Venues (City Navigation Pills) */}
      <PopularVenuesSection
        data={popularCitiesData}
        activeCity={activeCity}
        onSelectCity={handleSelectCity}
      />

      {/* 4. Top Venues in {City} Section */}
      <TopVenuesSection
        isSlider={false}
        data={topVenuesData}
        activeCity={activeCity}
        venuesList={venues}
        isLoading={isLoading}
        hideHeadingOnMobile={true}
      />
    </>
  );
}
