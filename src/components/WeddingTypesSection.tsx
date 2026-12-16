"use client";

import { useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { HomeTypesOfWeddingSection } from "@/services/pagesService";

interface WeddingTypesSectionProps {
  data?: HomeTypesOfWeddingSection;
  autoScrollInterval?: number;
}

export default function WeddingTypesSection({
  data,
  autoScrollInterval = 2500,
}: WeddingTypesSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);

  const sectionTitle = data?.title || "Types Of Wedding";
  const sectionSubtitle =
    data?.description ||
    "Discover different types of weddings across India and worldwide, including destination weddings, palace weddings, beach weddings, mountain weddings, heritage weddings, and intimate celebrations tailored to every couple's dream.";

  const defaultTypes = [
    {
      type: "royal",
      cursive: "Royal Palace",
      serif: "Wedding",
      img: "/img/fiestro-destination-5.png",
    },
    {
      type: "beach",
      cursive: "Beach",
      serif: "Wedding",
      img: "/img/fiestro-destination-3.png",
    },
    {
      type: "mountain",
      cursive: "Mountain",
      serif: "Wedding",
      img: "/img/fiestro-destination-4.png",
    },
    {
      type: "heritage",
      cursive: "Heritage",
      serif: "Wedding",
      img: "/img/fiestro-destination-5.png",
    },
    {
      type: "lakeside",
      cursive: "Lakeside",
      serif: "Wedding",
      img: "/img/fiestro-destination-3.png",
    },
  ];

  const weddingTypes =
    data?.wedding_types && data.wedding_types.length > 0
      ? data.wedding_types.map((w, idx) => ({
        type: `type-${idx}`,
        cursive: w.title?.split(" ")[0] || "Destination",
        serif: w.title?.split(" ").slice(1).join(" ") || "Wedding",
        img: w.image || "/img/fiestro-destination-5.png",
        linkUrl: (w as any).linkUrl || (w as any).link,
      }))
      : defaultTypes;

  // Generate 5 cloned sets for continuous infinite looping forward and backward
  const displayWeddingTypes = useMemo(() => {
    if (!weddingTypes || weddingTypes.length <= 1) {
      return weddingTypes;
    }
    return [0, 1, 2, 3, 4].flatMap((setIdx) =>
      weddingTypes.map((w, idx) => ({
        ...w,
        _loopKey: `wt-set-${setIdx}-${idx}`,
      }))
    );
  }, [weddingTypes]);

  // Center container in Set 2 on load and on resize
  useEffect(() => {
    if (weddingTypes.length <= 1) return;

    const initPosition = () => {
      const container = scrollRef.current;
      if (!container) return;
      const count = weddingTypes.length;
      const card0 = container.children[0] as HTMLElement;
      const cardSet = container.children[count] as HTMLElement;
      if (!card0 || !cardSet) return;
      const setWidth = cardSet.offsetLeft - card0.offsetLeft;
      if (setWidth <= 0) return;
      container.scrollLeft = 2 * setWidth;
    };

    const timer = setTimeout(initPosition, 50);
    window.addEventListener("resize", initPosition);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", initPosition);
    };
  }, [weddingTypes.length]);

  // Auto scroll at specified interval (default 3.5s) in an infinite loop (seamless forward progression)
  useEffect(() => {
    if (weddingTypes.length <= 1) return;

    const interval = setInterval(() => {
      if (!isHoveredRef.current && scrollRef.current && scrollRef.current.children.length > 0) {
        const container = scrollRef.current;
        const count = weddingTypes.length;
        const card0 = container.children[0] as HTMLElement;
        const card1 = container.children[1] as HTMLElement;
        const cardSet = container.children[count] as HTMLElement;
        if (!card0) return;

        const cardWidth = card1 ? card1.offsetLeft - card0.offsetLeft : card0.offsetWidth + 24;
        const setWidth = cardSet ? cardSet.offsetLeft - card0.offsetLeft : cardWidth * count;

        // If at or past Set 3, silently jump back by setWidth to Set 2 before animating
        if (container.scrollLeft >= 3 * setWidth - 5) {
          container.scrollLeft -= setWidth;
        }

        container.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    }, autoScrollInterval);

    return () => clearInterval(interval);
  }, [weddingTypes.length, autoScrollInterval]);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current && scrollRef.current.children.length > 0) {
      const container = scrollRef.current;
      const count = weddingTypes.length;
      const card0 = container.children[0] as HTMLElement;
      const card1 = container.children[1] as HTMLElement;
      const cardSet = container.children[count] as HTMLElement;
      if (!card0) return;

      const cardWidth = card1 ? card1.offsetLeft - card0.offsetLeft : card0.offsetWidth + 24;
      const setWidth = cardSet ? cardSet.offsetLeft - card0.offsetLeft : cardWidth * count;

      if (direction === "right") {
        if (container.scrollLeft >= 3 * setWidth - 5) {
          container.scrollLeft -= setWidth;
        }
        container.scrollBy({ left: cardWidth, behavior: "smooth" });
      } else {
        if (container.scrollLeft <= setWidth + 5) {
          container.scrollLeft += setWidth;
        }
        container.scrollBy({ left: -cardWidth, behavior: "smooth" });
      }
    }
  };

  return (
    <section className="top-bottom-space wedding-types-section">
      <div className="container-width ">
        <h2 className="wedding-types-title">{sectionTitle}</h2>
        <p className="wedding-types-subtitle">{sectionSubtitle}</p>

        <div
          className="position-relative"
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
          <div ref={scrollRef} className="wedding-types-scroll-container">
            {displayWeddingTypes.map((wedding: any, idx: number) => {
              const cardImage = (
                <img
                  src={wedding.img}
                  alt={`${wedding.cursive} ${wedding.serif}`}
                  className="wedding-type-img"
                />
              );

              return wedding.linkUrl ? (
                <Link
                  key={wedding._loopKey || idx}
                  href={wedding.linkUrl}
                  className={`wedding-type-card wedding-type-${wedding.type} text-decoration-none d-block`}
                >
                  {cardImage}
                </Link>
              ) : (
                <div key={wedding._loopKey || idx} className={`wedding-type-card wedding-type-${wedding.type}`}>
                  {cardImage}
                </div>
              );
            })}
          </div>

          {/* Navigation controls */}
          <div className="slider-controls">
            <button
              className="slider-btn"
              onClick={() => scroll("left")}
              aria-label="Scroll left"
            >
              <img src="/img/left-arrow.svg" alt="Previous" width={24} height={24} />
            </button>
            <button
              className="slider-btn"
              onClick={() => scroll("right")}
              aria-label="Scroll right"
            >
              <img src="/img/right-arrow.svg" alt="Next" width={24} height={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
