"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";

export interface PlaceItem {
  title: string;
  desc: string;
  img: string;
}

export interface PlacesToVisitSectionProps {
  title?: string;
  places?: PlaceItem[];
}

export default function PlacesToVisitSection({
  title: propTitle,
  places: propPlaces,
}: PlacesToVisitSectionProps) {
  const pathname = usePathname();
  const isUAE = pathname?.includes("destination-wedding-in-uae");

  const [centerIndex, setCenterIndex] = useState<number>(1);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);

  const jaipurPlaces: PlaceItem[] = [
    {
      title: "Nahargarh Fort",
      desc: "Perched on the edge of the Aravalli Hills, offering breathtaking panoramic views of Jaipur city, perfect for sunset visits and pre-wedding shoots.",
      img: "/img/wedding-gallery-1.png",
    },
    {
      title: "Amber Fort",
      desc: "Experience the grandeur of Rajasthan at Amber Fort, known for its majestic architecture, royal courtyards, and stunning hilltop views. A must-visit landmark for guests exploring Jaipur's rich heritage.",
      img: "/img/wedding-gallery-2.png",
    },
    {
      title: "Jal Mahal",
      desc: "A mesmerizing water palace floating in the middle of Man Sagar Lake, showcasing splendid Rajputana craftsmanship and picturesque evening lights.",
      img: "/img/wedding-gallery-1.png",
    },
    {
      title: "Hawa Mahal",
      desc: "The iconic Palace of Winds with 953 intricate honeycomb windows, offering couples and guests an unforgettable cultural experience in old Jaipur.",
      img: "/img/wedding-gallery-2.png",
    },
    {
      title: "City Palace",
      desc: "A magnificent royal residence featuring ornate courtyards, heritage museums, and breathtaking Rajasthani architectural splendor.",
      img: "/img/wedding-gallery-1.png",
    },
  ];

  const uaePlaces: PlaceItem[] = [
    {
      title: "Burj Khalifa & Downtown",
      desc: "Marvel at the world's tallest skyscraper, spectacular Dubai Fountain displays, and glamorous nightlife perfect for wedding guest outings and photoshoots.",
      img: "/img/dubai-tab-1.png",
    },
    {
      title: "Sheikh Zayed Grand Mosque",
      desc: "An architectural wonder in Abu Dhabi featuring 82 white marble domes, reflective pools, and intricate floral artistry for a regal cultural excursion.",
      img: "/img/wedding-gallery-2.png",
    },
    {
      title: "Palm Jumeirah & Atlantis",
      desc: "The world-famous tree-shaped island surrounded by the Arabian Gulf, iconic luxury resorts, private beaches, and world-class fine dining.",
      img: "/img/wedding-gallery-1.png",
    },
    {
      title: "Dubai Miracle Garden",
      desc: "A breathtaking floral paradise with over 150 million blooming flowers arranged in stunning arches and designs, ideal for romantic visits.",
      img: "/img/wedding-gallery-3.png",
    },
    {
      title: "Al Fahidi Historical District",
      desc: "Step back into old Arabia with traditional wind-tower architecture, art cafes, and scenic abra boat rides along Dubai Creek.",
      img: "/img/wedding-gallery-2.png",
    },
  ];

  const places = propPlaces || (isUAE ? uaePlaces : jaipurPlaces);
  const sectionTitle =
    propTitle ||
    (isUAE
      ? "Places to Visit in UAE During Your Wedding"
      : "Places to Visit in Jaipur During Your Wedding");

  // Cloned places for mobile track to support infinite loop without jumping
  const displayPlaces = useMemo(() => {
    if (!places || places.length <= 1) return places;
    return [0, 1, 2, 3, 4].flatMap((setIdx) =>
      places.map((place, idx) => ({
        ...place,
        _loopKey: `place-set-${setIdx}-${idx}`,
      }))
    );
  }, [places]);

  // Center mobile track at Set 2 on load and on resize
  useEffect(() => {
    if (places.length <= 1) return;

    const initMobilePosition = () => {
      const track = mobileTrackRef.current;
      if (!track) return;
      const count = places.length;
      const card0 = track.children[0] as HTMLElement;
      const cardSet = track.children[count] as HTMLElement;
      if (!card0 || !cardSet) return;
      const setWidth = cardSet.offsetLeft - card0.offsetLeft;
      if (setWidth <= 0) return;
      track.scrollLeft = 2 * setWidth;
    };

    const timer = setTimeout(initMobilePosition, 50);
    window.addEventListener("resize", initMobilePosition);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", initMobilePosition);
    };
  }, [places.length]);

  // Auto scroll every 1.5 seconds (1500ms) with seamless infinite loop
  useEffect(() => {
    if (places.length <= 1) return;

    const interval = setInterval(() => {
      if (isHoveredRef.current) return;

      // 1. Desktop: advance center index in continuous loop
      setCenterIndex((prev) => (prev + 1) % places.length);

      // 2. Mobile: scroll forward in seamless infinite loop
      if (mobileTrackRef.current && mobileTrackRef.current.children.length > 0) {
        const track = mobileTrackRef.current;
        const count = places.length;
        const card0 = track.children[0] as HTMLElement;
        const card1 = track.children[1] as HTMLElement;
        const cardSet = track.children[count] as HTMLElement;
        if (card0) {
          const cardWidth = card1 ? card1.offsetLeft - card0.offsetLeft : card0.offsetWidth + 16;
          const setWidth = cardSet ? cardSet.offsetLeft - card0.offsetLeft : cardWidth * count;

          if (track.scrollLeft >= 3 * setWidth - 5) {
            track.scrollLeft -= setWidth;
          }
          track.scrollBy({ left: cardWidth, behavior: "smooth" });
        }
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [places.length]);

  const handlePrev = () => {
    setCenterIndex((prev) => (prev - 1 + places.length) % places.length);
  };

  const handleNext = () => {
    setCenterIndex((prev) => (prev + 1) % places.length);
  };

  const handleMobilePrev = () => {
    if (mobileTrackRef.current && mobileTrackRef.current.children.length > 0) {
      const track = mobileTrackRef.current;
      const count = places.length;
      const card0 = track.children[0] as HTMLElement;
      const card1 = track.children[1] as HTMLElement;
      const cardSet = track.children[count] as HTMLElement;
      if (!card0) return;

      const cardWidth = card1 ? card1.offsetLeft - card0.offsetLeft : card0.offsetWidth + 16;
      const setWidth = cardSet ? cardSet.offsetLeft - card0.offsetLeft : cardWidth * count;

      if (track.scrollLeft <= setWidth + 5) {
        track.scrollLeft += setWidth;
      }
      track.scrollBy({ left: -cardWidth, behavior: "smooth" });
    }
  };

  const handleMobileNext = () => {
    if (mobileTrackRef.current && mobileTrackRef.current.children.length > 0) {
      const track = mobileTrackRef.current;
      const count = places.length;
      const card0 = track.children[0] as HTMLElement;
      const card1 = track.children[1] as HTMLElement;
      const cardSet = track.children[count] as HTMLElement;
      if (!card0) return;

      const cardWidth = card1 ? card1.offsetLeft - card0.offsetLeft : card0.offsetWidth + 16;
      const setWidth = cardSet ? cardSet.offsetLeft - card0.offsetLeft : cardWidth * count;

      if (track.scrollLeft >= 3 * setWidth - 5) {
        track.scrollLeft -= setWidth;
      }
      track.scrollBy({ left: cardWidth, behavior: "smooth" });
    }
  };

  // Indices for 3 visible cards on Desktop
  const leftIdx = (centerIndex - 1 + places.length) % places.length;
  const rightIdx = (centerIndex + 1) % places.length;

  const visibleCards = [
    { item: places[leftIdx], isCenter: false, index: leftIdx },
    { item: places[centerIndex], isCenter: true, index: centerIndex },
    { item: places[rightIdx], isCenter: false, index: rightIdx },
  ];

  return (
    <section className="top-bottom-space places-section">
      <div className="container-width">
        {/* Section Heading */}
        <h2 className="places-title">{sectionTitle}</h2>

        {/* Desktop 3-Card Slider (md and up) */}
        <div
          className="d-none d-md-block places-slider-container"
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          onTouchStart={() => {
            isHoveredRef.current = true;
          }}
          onTouchEnd={() => {
            isHoveredRef.current = false;
          }}
        >
          <div className="places-slider-grid">
            {visibleCards.map((card, slotIdx) => (
              <div
                key={`${card.index}-${slotIdx}`}
                className={`places-card-wrapper ${card.isCenter ? "active" : ""}`}
                onClick={() => setCenterIndex(card.index)}
              >
                <div className={`places-card ${card.isCenter ? "active" : ""}`}>
                  <img
                    src={card.item.img}
                    alt={card.item.title}
                    className="places-card-img"
                  />
                  <div className="places-card-overlay">
                    <h3 className="places-card-title">{card.item.title}</h3>
                    {card.isCenter && (
                      <p className="places-card-desc">{card.item.desc}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Centered Slider Navigation Controls */}
          <div className="places-slider-controls">
            <button
              className="places-nav-btn"
              onClick={handlePrev}
              aria-label="Previous Place"
            >
              <img src="/img/left-arrow.svg" alt="Previous" width={24} height={24} />
            </button>
            <button
              className="places-nav-btn"
              onClick={handleNext}
              aria-label="Next Place"
            >
              <img src="/img/right-arrow.svg" alt="Next" width={24} height={24} />
            </button>
          </div>
        </div>

        {/* Mobile 1-Card-at-a-Time Slider (below md) */}
        <div
          className="d-md-none places-mobile-slider-container"
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          onTouchStart={() => {
            isHoveredRef.current = true;
          }}
          onTouchEnd={() => {
            isHoveredRef.current = false;
          }}
        >
          <div className="places-mobile-slider-track" ref={mobileTrackRef}>
            {displayPlaces.map((place: any, idx: number) => (
              <div key={place._loopKey || idx} className="places-mobile-card-col">
                <div className="places-card active">
                  <img
                    src={place.img}
                    alt={place.title}
                    className="places-card-img"
                  />
                  <div className="places-card-overlay">
                    <h3 className="places-card-title">{place.title}</h3>
                    <p className="places-card-desc">{place.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Centered Navigation Controls */}
          <div className="places-slider-controls">
            <button
              className="places-nav-btn"
              onClick={handleMobilePrev}
              aria-label="Previous Place"
            >
              <img src="/img/left-arrow.svg" alt="Previous" width={24} height={24} />
            </button>
            <button
              className="places-nav-btn"
              onClick={handleMobileNext}
              aria-label="Next Place"
            >
              <img src="/img/right-arrow.svg" alt="Next" width={24} height={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
