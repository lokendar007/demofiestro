"use client";

import { HomePopularSearchesSection } from "@/services/pagesService";

interface PopularSearchesSectionProps {
  data?: HomePopularSearchesSection;
}

export default function PopularSearchesSection({ data }: PopularSearchesSectionProps) {
  const sectionTitle = data?.title || "Popular Searches";

  const defaultPopularSearches = [
    "Best Wedding Planner In Jaipur",
    "Luxury Destination Weddings India",
    "Palace Wedding Venues Udaipur",
    "Destination Wedding Cost Rajasthan",
    "Top Event Planners In Delhi",
    "Beach Wedding Resorts Goa",
    "Fort Wedding Planner Jodhpur",
    "Royal Wedding Management Jaipur",
    "Pre-Wedding Shoots Jaisalmer",
    "Corporate Event Organizers Jaipur",
    "Wedding Hospitality Services",
    "Theme Wedding Décor Designers",
    "Heritage Wedding Venues Mussoorie",
    "International Wedding Planners Dubai",
    "Best Wedding Catering Management",
  ];

  const popularSearches = data?.searches && data.searches.length > 0 ? data.searches : defaultPopularSearches;

  return (
    <section className="popular-searches-section top-bottom-space">
      <div className="container-width py-2">
        <h2 className="popular-searches-title">{sectionTitle}</h2>
        <div className="popular-searches-grid">
          {popularSearches.map((item, idx) => {
            const isObj = typeof item === "object" && item !== null;
            const text = isObj ? item.text || item.title || "" : String(item);
            const href = isObj && item.link ? item.link : `/venues?search=${encodeURIComponent(text)}`;

            if (!text) return null;

            return (
              <a key={idx} href={href} className="search-pill">
                {text}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
