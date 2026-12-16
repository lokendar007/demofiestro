"use client";

import { HomePopularVenuesCitiesSection } from "@/services/pagesService";

interface PopularVenuesSectionProps {
  data?: HomePopularVenuesCitiesSection;
  activeCity?: string;
  onSelectCity?: (city: string) => void;
}

export default function PopularVenuesSection({
  data,
  activeCity = "Jaipur",
  onSelectCity,
}: PopularVenuesSectionProps) {
  const sectionTitle = data?.title || "Popular Venues";

  const defaultCities = [
    { title: "Jaipur", description: "Rajasthan", image: "/img/fiestro-destination-5.png" },
    { title: "Udaipur", description: "Rajasthan", image: "/img/fiestro-destination-5.png" },
    { title: "Jaisalmer", description: "Rajasthan", image: "/img/fiestro-destination-3.png" },
    { title: "Mussoorie", description: "Uttrakhand", image: "/img/fiestro-destination-4.png" },
    { title: "Delhi", description: "India", image: "/img/fiestro-destination-5.png" },
    { title: "Kochi", description: "Kerala", image: "/img/fiestro-destination-5.png" },
  ];

  const cities = data?.cities && data.cities.length > 0 ? data.cities : defaultCities;

  // Exact mobile tab city order matching Image 2
  const preferredCityOrder = ["Jaipur", "Udaipur", "Pushkar", "Jaisalmer", "Delhi", "Mussoorie", "Kochi"];
  const mobileTabCities =
    data?.cities && data.cities.length > 0
      ? Array.from(new Set([...preferredCityOrder, ...data.cities.map((c) => c.title)]))
      : preferredCityOrder;

  return (
    <section className="top-bottom-space popular-venues-section bg-white">
      <div className="container-width">
        <h2 className="venue-section-title">{sectionTitle}</h2>

        {/* Desktop View (>= 768px): 6-card grid with active state & pin tag */}
        <div className="d-none d-md-flex row g-4 justify-content-center">
          {cities.map((city, idx) => {
            const isActive = activeCity?.toLowerCase() === city.title?.toLowerCase();
            return (
              <div key={idx} className="col-6 col-md-4 col-lg-2">
                <div
                  className={`venue-card${isActive ? " active" : ""}`}
                  onClick={() => onSelectCity?.(city.title)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      onSelectCity?.(city.title);
                    }
                  }}
                  title={`View top venues in ${city.title}`}
                >
                  <div className="venue-card-tag">
                    <i className="bi bi-geo-alt-fill text-white" style={{ fontSize: "18px" }}></i>
                  </div>
                  <img
                    src={city.image || "/img/fiestro-destination-5.png"}
                    alt={city.title}
                    className="venue-card-img"
                  />
                  <div className="venue-card-overlay">
                    <h4>{city.title}</h4>
                    <p>{city.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile View (< 768px): Horizontal City Tabs Bar matching Image 2 */}
        <div className="d-block d-md-none popular-venues-mobile-tabs-container">
          <div className="popular-venues-mobile-tabs-scroll">
            <div className="popular-venues-tabs-nav">
              {mobileTabCities.map((cityName, idx) => {
                const isActive = activeCity?.trim().toLowerCase() === cityName.trim().toLowerCase();
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`popular-venues-tab-btn popular-venue-tab-btn${isActive ? " active" : ""}`}
                    onClick={(e) => {
                      onSelectCity?.(cityName);
                      e.currentTarget.scrollIntoView({
                        behavior: "smooth",
                        inline: "center",
                        block: "nearest",
                      });
                    }}
                  >
                    {cityName}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
