"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { HomeTopVenuesSection } from "@/services/pagesService";

export interface VenueCardItem {
  img: string;
  name: string;
  slug?: string;
  rating?: number;
  rooms?: string;
  capacity?: string;
}

interface TopVenuesSectionProps {
  showHeading?: boolean;
  isSlider?: boolean;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  centerHeading?: boolean;
  showViewAll?: boolean;
  data?: HomeTopVenuesSection;
  activeCity?: string;
  venuesList?: VenueCardItem[];
  isLoading?: boolean;
  hideHeadingOnMobile?: boolean;
}

export default function TopVenuesSection({
  showHeading = true,
  isSlider = true,
  title,
  subtitle,
  centerHeading = false,
  showViewAll = true,
  data,
  activeCity = "Jaipur",
  venuesList,
  isLoading = false,
  hideHeadingOnMobile = false,
}: TopVenuesSectionProps) {
  const [activeDot, setActiveDot] = useState<number>(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const [activeMobileDot, setActiveMobileDot] = useState<number>(0);

  useEffect(() => {
    setActiveMobileDot(0);
    if (mobileScrollRef.current) {
      mobileScrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  }, [activeCity]);

  const defaultVenues: VenueCardItem[] = [
    {
      img: "/img/fiestro-destination-5.png",
      name: "Rambagh Palace, Jaipur",
      slug: "rambagh-palace-jaipur",
      rating: 4.0,
      rooms: "100+",
      capacity: "2500",
    },
    {
      img: "/img/fiestro-destination-5.png",
      name: "Rambagh Palace, Jaipur",
      slug: "rambagh-palace-jaipur",
      rating: 4.0,
      rooms: "100+",
      capacity: "2500",
    },
    {
      img: "/img/fiestro-destination-3.png",
      name: "Rambagh Palace, Jaipur",
      slug: "rambagh-palace-jaipur",
      rating: 4.0,
      rooms: "100+",
      capacity: "2500",
    },
    {
      img: "/img/fiestro-destination-4.png",
      name: "Rambagh Palace, Jaipur",
      slug: "rambagh-palace-jaipur",
      rating: 4.0,
      rooms: "100+",
      capacity: "2500",
    },
    {
      img: "/img/fiestro-destination-5.png",
      name: "Rambagh Palace, Jaipur",
      slug: "rambagh-palace-jaipur",
      rating: 4.0,
      rooms: "100+",
      capacity: "2500",
    },
    {
      img: "/img/fiestro-destination-3.png",
      name: "Rambagh Palace, Jaipur",
      slug: "rambagh-palace-jaipur",
      rating: 4.0,
      rooms: "100+",
      capacity: "2500",
    },
  ];

  const venues: VenueCardItem[] =
    venuesList && venuesList.length > 0
      ? venuesList
      : data?.venues && data.venues.length > 0
        ? data.venues.map((v) => ({
          img: v.image || "/img/fiestro-destination-5.png",
          name: v.title || `Top Venue, ${activeCity}`,
          slug: v.linkUrl?.replace(/^\/venues\//, "") || "rambagh-palace-jaipur",
          rating: typeof v.rating === "number" ? v.rating : (!isNaN(Number(v.rating)) && Number(v.rating) > 0 ? Number(v.rating) : 4.0),
          rooms: v.rooms_count || "100+",
          capacity: v.capacity_text || "2500",
        }))
        : defaultVenues;

  const displayVenues = isSlider ? venues : venues.slice(0, 4);

  const [desktopPages, setDesktopPages] = useState<number>(0);

  const calculateDesktopPages = () => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (maxScroll <= 10) {
        setDesktopPages(0);
        return;
      }
      const card = container.firstElementChild as HTMLElement;
      const step = card ? card.offsetWidth + 24 : container.scrollWidth / displayVenues.length;
      const pages = Math.min(displayVenues.length, Math.round(maxScroll / step) + 1);
      setDesktopPages(Math.max(1, pages));
    }
  };

  useEffect(() => {
    calculateDesktopPages();
    const handleResize = () => calculateDesktopPages();
    window.addEventListener("resize", handleResize);
    const timer = setTimeout(calculateDesktopPages, 120);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
  }, [displayVenues]);

  const handleDotClick = (idx: number) => {
    setActiveDot(idx);
    if (scrollRef.current) {
      const container = scrollRef.current;
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (maxScroll <= 0) return;
      const card = container.firstElementChild as HTMLElement;
      const step = card ? card.offsetWidth + 24 : container.scrollWidth / displayVenues.length;
      const isLast = idx === desktopPages - 1;
      const targetScroll = isLast ? maxScroll : Math.min(maxScroll, step * idx);
      container.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const scrollPosition = container.scrollLeft;
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (maxScroll <= 10 || desktopPages <= 1) {
        setActiveDot(0);
        return;
      }
      if (scrollPosition >= maxScroll - 12) {
        setActiveDot(desktopPages - 1);
        return;
      }
      const card = container.firstElementChild as HTMLElement;
      const step = card ? card.offsetWidth + 24 : container.scrollWidth / displayVenues.length;
      const dotIndex = Math.min(
        desktopPages - 1,
        Math.max(0, Math.round(scrollPosition / step))
      );
      setActiveDot(dotIndex);
    }
  };

  const getMobileCardStep = (container: HTMLElement) => {
    const card = container.firstElementChild as HTMLElement;
    if (!card) return 1;
    const nextCard = card.nextElementSibling as HTMLElement;
    if (nextCard) {
      return nextCard.offsetLeft - card.offsetLeft;
    }
    return card.offsetWidth + 16;
  };

  const handleMobileScroll = () => {
    if (mobileScrollRef.current) {
      const container = mobileScrollRef.current;
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (maxScroll <= 0) {
        setActiveMobileDot(0);
        return;
      }
      if (container.scrollLeft >= maxScroll - 10) {
        setActiveMobileDot(displayVenues.length - 1);
        return;
      }
      const cardStep = getMobileCardStep(container);
      const dotIndex = Math.min(
        displayVenues.length - 1,
        Math.max(0, Math.round(container.scrollLeft / cardStep))
      );
      setActiveMobileDot(dotIndex);
    }
  };

  const handleMobileDotClick = (idx: number) => {
    setActiveMobileDot(idx);
    if (mobileScrollRef.current) {
      const container = mobileScrollRef.current;
      const cardStep = getMobileCardStep(container);
      const maxScroll = container.scrollWidth - container.clientWidth;
      const targetScroll = Math.min(maxScroll, cardStep * idx);
      container.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
    }
  };

  const renderVenueCard = (venue: VenueCardItem, idx: number) => {
    const rawRating = Number(venue.rating);
    const venueRating = !isNaN(rawRating) && rawRating > 0 ? rawRating : 4.0;
    const roomsVal = venue.rooms || "100+";
    const capVal = venue.capacity || "2500";

    return (
      <div key={idx} className="venue-detail-card h-100">
        <div className="venue-detail-img-wrapper">
          <img
            src={venue.img}
            alt={venue.name}
            className="venue-detail-img"
          />
        </div>
        <div className="venue-detail-body d-flex flex-column justify-content-between">
          <div>
            <h3 className="venue-detail-name">{venue.name}</h3>
            <div className="venue-detail-rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <i
                  key={star}
                  className={`bi bi-star-fill ${star <= Math.floor(venueRating) ? "venue-star" : "venue-star-empty"} me-1`}
                ></i>
              ))}
              <span className="venue-rating-badge">{venueRating.toFixed(1)}</span>
            </div>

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
                  <span className="venue-spec-val">{roomsVal}</span>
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
                  <span className="venue-spec-val">{capVal}</span>
                </div>
              </div>
            </div>
          </div>

          <Link
            href={`/venues/${venue.slug || "rambagh-palace-jaipur"}`}
            className="venue-explore-btn mt-3 text-decoration-none"
          >
            Explore Venue <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </div>
    );
  };

  return (
    <section className="top-bottom-space top-venues-section spacing-margin">
      <div className="container-width">
        {showHeading && (
          centerHeading ? (
            <>
              <h2
                className={`text-center ${subtitle ? "mb-3" : "mb-5"}`}
                style={{
                  fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                  fontWeight: 400,
                  fontSize: "32px",
                  lineHeight: "44px",
                  color: "#232323",
                }}
              >
                {title || "Similar Hotel & Venues"}
              </h2>
              {subtitle && (
                <p
                  className="text-center mb-5 mx-auto"
                  style={{
                    fontFamily: "Jost, sans-serif",
                    fontWeight: 400,
                    fontSize: "14px",
                    lineHeight: "22px",
                    color: "#4E5152",
                    maxWidth: "860px",
                  }}
                >
                  {subtitle}
                </p>
              )}
            </>
          ) : (
            <div className={`align-items-center justify-content-between mb-4 ${hideHeadingOnMobile ? "d-none d-md-flex" : "d-flex"}`}>
              <h2 className="top-venues-title m-0">
                {title || (
                  <>
                    Top Venues in <span style={{ color: "var(--fiestro-orange)" }}>{activeCity}</span>
                  </>
                )}
              </h2>
              {showViewAll && (
                <Link
                  href={data?.view_all_link || `/venues?city=${encodeURIComponent(activeCity)}`}
                  className="view-all-link"
                >
                  View all
                </Link>
              )}
            </div>
          )
        )}

        {isLoading ? (
          <div className="py-5 text-center text-muted">
            <div className="spinner-border spinner-border-sm text-warning me-2" role="status"></div>
            Loading top venues in {activeCity}...
          </div>
        ) : (
          <>
            {/* Desktop View (>= 768px) */}
            <div className="d-none d-md-block">
              {isSlider ? (
                /* Scrollable Row of Cards for City Pages */
                <>
                  <div
                    ref={scrollRef}
                    onScroll={handleScroll}
                    className="top-venues-scroll-row"
                  >
                    {displayVenues.map((venue, idx) => (
                      <div key={idx} className="top-venues-card-col">
                        {renderVenueCard(venue, idx)}
                      </div>
                    ))}
                  </div>
                  {desktopPages > 1 && (
                    <div className="top-venues-pagination">
                      {Array.from({ length: desktopPages }).map((_, dotIdx) => (
                        <span
                          key={dotIdx}
                          className={`top-venues-dot ${activeDot === dotIdx ? "active" : ""}`}
                          onClick={() => handleDotClick(dotIdx)}
                          title={`Page ${dotIdx + 1}`}
                        ></span>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                /* Static 4-Card Grid for Home Page / Venue Detail Desktop */
                <div className="row g-4">
                  {displayVenues.map((venue, idx) => (
                    <div key={idx} className="col-12 col-sm-6 col-lg-3">
                      {renderVenueCard(venue, idx)}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile View: Horizontal Slider with Peeking Next Card and Centered Dots (< 768px) */}
            <div className="d-block d-md-none">
              <div
                ref={mobileScrollRef}
                onScroll={handleMobileScroll}
                className="top-venues-mobile-scroller"
              >
                {displayVenues.map((venue, idx) => (
                  <div key={idx} className="top-venues-mobile-card-col">
                    {renderVenueCard(venue, idx)}
                  </div>
                ))}
              </div>

              {/* Centered Mobile Dots Pagination (1 dot per card, no extra, no less) */}
              {displayVenues.length > 1 && (
                <div className="d-flex align-items-center justify-content-center gap-2 pt-3">
                  {displayVenues.map((_, dotIdx) => {
                    const isActive = activeMobileDot === dotIdx;
                    return (
                      <button
                        key={dotIdx}
                        onClick={() => handleMobileDotClick(dotIdx)}
                        aria-label={`Venue Slide ${dotIdx + 1}`}
                        style={{
                          width: isActive ? "26px" : "6px",
                          height: "6px",
                          borderRadius: isActive ? "3px" : "50%",
                          backgroundColor: isActive ? "#F26633" : "#D9D9D9",
                          border: "none",
                          transition: "all 0.3s ease",
                          cursor: "pointer",
                          padding: 0,
                          outline: "none",
                        }}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
