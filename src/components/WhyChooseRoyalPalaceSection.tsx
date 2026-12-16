"use client";

import { useRef, useEffect, useMemo, useCallback } from "react";
import Image from "next/image";

export interface WhyChooseRoyalPalaceFeature {
  title: string;
  description?: string;
  desc?: string;
  text?: string;
  image?: string;
  img?: string;
  image_url?: string;
}

export interface WhyChooseRoyalPalaceSectionProps {
  title?: string;
  subtitle?: string;
  description?: string;
  features?: WhyChooseRoyalPalaceFeature[];
  autoScrollInterval?: number;
}

const defaultFeatures: WhyChooseRoyalPalaceFeature[] = [
  {
    title: "Majestic Heritage Venues",
    desc: "Exchange vows in centuries-old palaces and forts featuring intricate architecture, royal courtyards, and breathtaking interiors.",
    image: "/img/delhi-gate.png",
  },
  {
    title: "Unmatched Luxury Experience",
    desc: "Exchange vows in centuries-old palaces and forts featuring intricate architecture, royal courtyards, and breathtaking interiors.",
    image: "/img/jaisalmer-killa.png",
  },
  {
    title: "Grand Royal Décor",
    desc: "Exchange vows in centuries-old palaces and forts featuring intricate architecture, royal courtyards, and breathtaking interiors.",
    image: "/img/wedding-gallery-2.png",
  },
  {
    title: "Picture-Perfect Backdrops",
    desc: "Exchange vows in centuries-old palaces and forts featuring intricate architecture, royal courtyards, and breathtaking interiors.",
    image: "/img/wedding-gallery-3.png",
  },
  {
    title: "Royal Catering & Feast",
    desc: "Indulge in royal culinary heritage with authentic dishes prepared by world-class master chefs.",
    image: "/img/fiestro-destination-4.png",
  },
  {
    title: "VIP Hospitality & Services",
    desc: "Experience royal treatment with dedicated concierge, vintage car entries, and traditional welcome processions.",
    image: "/img/udaipur-forest-img.png",
  },
];

export default function WhyChooseRoyalPalaceSection({
  title = "Why Choose a Royal Palace Wedding?",
  subtitle,
  description,
  features,
  autoScrollInterval = 3500,
}: WhyChooseRoyalPalaceSectionProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const isHoveredRef = useRef(false);

  // Normalize incoming features supporting dynamic CMS data
  const normalizedFeatures = useMemo(() => {
    const list = Array.isArray(features) && features.length > 0 ? features : defaultFeatures;
    const fallbackImgs = [
      "/img/delhi-gate.png",
      "/img/jaisalmer-killa.png",
      "/img/wedding-gallery-2.png",
      "/img/wedding-gallery-3.png",
      "/img/fiestro-destination-4.png",
      "/img/udaipur-forest-img.png",
    ];

    return list.map((item, idx) => {
      const fallbackItem = defaultFeatures[idx % defaultFeatures.length];
      const cardTitle = item.title || fallbackItem.title;
      const cardDesc =
        item.desc || item.description || (item as any).text || fallbackItem.desc || "";
      const cardImage =
        item.image ||
        (item as any).img ||
        (item as any).image_url ||
        fallbackImgs[idx % fallbackImgs.length];

      return {
        title: cardTitle,
        desc: cardDesc,
        image: cardImage,
      };
    });
  }, [features]);

  // Ensure there are at least 4 items so desktop view (4 visible cards) is always completely filled
  const baseItems = useMemo(() => {
    if (!normalizedFeatures || normalizedFeatures.length === 0) return defaultFeatures;
    let list = [...normalizedFeatures];
    while (list.length < 4) {
      list = [...list, ...normalizedFeatures];
    }
    return list;
  }, [normalizedFeatures]);

  // Generate 5 cloned sets for continuous seamless infinite looping forward and backward
  const displayItems = useMemo(() => {
    if (baseItems.length <= 1) {
      return baseItems.map((item, idx) => ({ ...item, _loopKey: `wc-single-${idx}` }));
    }
    return [0, 1, 2, 3, 4].flatMap((setIdx) =>
      baseItems.map((item, idx) => ({
        ...item,
        _loopKey: `wc-set-${setIdx}-${idx}`,
      }))
    );
  }, [baseItems]);

  const getStepAndSetWidth = useCallback(() => {
    const container = scrollRef.current;
    const count = baseItems.length;
    if (!container || container.children.length < count + 1) {
      return { cardStep: 0, setWidth: 0 };
    }
    const card0 = container.children[0] as HTMLElement;
    const card1 = container.children[1] as HTMLElement;
    const cardCount = container.children[count] as HTMLElement;
    if (!card0) return { cardStep: 0, setWidth: 0 };

    const cardStep = card1 ? card1.offsetLeft - card0.offsetLeft : card0.offsetWidth + 20;
    const setWidth = cardCount ? cardCount.offsetLeft - card0.offsetLeft : cardStep * count;
    return { cardStep, setWidth };
  }, [baseItems.length]);

  // Center container in Set 2 (middle set) on load and on resize
  useEffect(() => {
    if (baseItems.length <= 1) return;

    const initPosition = () => {
      const container = scrollRef.current;
      if (!container) return;
      const { setWidth } = getStepAndSetWidth();
      if (setWidth <= 0) return;
      if (container.scrollLeft === 0) {
        container.scrollLeft = 2 * setWidth;
      }
    };

    const timer1 = setTimeout(initPosition, 60);
    const timer2 = setTimeout(initPosition, 250);
    const timer3 = setTimeout(initPosition, 600);
    window.addEventListener("resize", initPosition);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      window.removeEventListener("resize", initPosition);
    };
  }, [baseItems.length, getStepAndSetWidth]);

  // Handle continuous smooth sliding in either direction with silent boundary repositioning
  const scroll = useCallback(
    (direction: "left" | "right") => {
      const container = scrollRef.current;
      if (!container) return;
      const { cardStep, setWidth } = getStepAndSetWidth();
      if (cardStep <= 0 || setWidth <= 0) return;

      if (direction === "right") {
        if (container.scrollLeft >= 3 * setWidth - 5) {
          container.scrollLeft -= setWidth;
        }
        container.scrollBy({ left: cardStep, behavior: "smooth" });
      } else {
        if (container.scrollLeft <= setWidth + 5) {
          container.scrollLeft += setWidth;
        }
        container.scrollBy({ left: -cardStep, behavior: "smooth" });
      }
    },
    [getStepAndSetWidth]
  );

  // Auto scroll every interval in an infinite loop (pauses when hovered or touched)
  useEffect(() => {
    if (baseItems.length <= 1) return;

    const interval = setInterval(() => {
      if (!isHoveredRef.current) {
        scroll("right");
      }
    }, autoScrollInterval);

    return () => clearInterval(interval);
  }, [baseItems.length, autoScrollInterval, scroll]);

  // Handle manual touch swipe recentering
  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;
    const { setWidth } = getStepAndSetWidth();
    if (setWidth <= 0) return;

    if (container.scrollLeft >= 3.5 * setWidth) {
      container.scrollLeft -= setWidth;
    } else if (container.scrollLeft <= 0.5 * setWidth) {
      container.scrollLeft += setWidth;
    }
  };

  const sectionDescription = subtitle || description;

  return (
    <section className="top-bottom-space why-choose-royal-palace-section">
      <style>{`
        .why-royal-scroll-container {
          display: flex !important;
          gap: 20px !important;
          overflow-x: auto !important;
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
          padding: 10px 4px 16px 4px !important;
          user-select: none;
        }
        .why-royal-scroll-container::-webkit-scrollbar {
          display: none !important;
        }
        .why-royal-card {
          flex: 0 0 calc((100% - 60px) / 4) !important;
          width: calc((100% - 60px) / 4) !important;
          min-width: 250px !important;
          height: 380px !important;
          border-radius: 22px !important;
          position: relative !important;
          overflow: hidden !important;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08) !important;
          transition: transform 0.35s ease, box-shadow 0.35s ease !important;
        }
        .why-royal-card:hover {
          transform: translateY(-4px) !important;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15) !important;
        }
        .why-royal-card img {
          transition: transform 0.55s cubic-bezier(0.25, 1, 0.5, 1) !important;
        }
        .why-royal-card:hover img {
          transform: scale(1.06) !important;
        }
        @media (max-width: 1199px) {
          .why-royal-card {
            flex: 0 0 calc((100% - 40px) / 3) !important;
            width: calc((100% - 40px) / 3) !important;
            min-width: 250px !important;
            height: 360px !important;
          }
        }
        @media (max-width: 991px) {
          .why-royal-card {
            flex: 0 0 calc((100% - 20px) / 2) !important;
            width: calc((100% - 20px) / 2) !important;
            min-width: 240px !important;
            height: 350px !important;
          }
        }
        @media (max-width: 640px) {
          .why-royal-scroll-container {
            gap: 14px !important;
            padding: 6px 12px 14px 12px !important;
            margin: 0 -12px !important;
          }
          .why-royal-card {
            flex: 0 0 calc(100vw - 80px) !important;
            width: calc(100vw - 80px) !important;
            max-width: 320px !important;
            min-width: 260px !important;
            height: 370px !important;
          }
        }
        .btn-slider-arrow {
          width: 48px !important;
          height: 48px !important;
          border-radius: 50% !important;
          border: 1.5px solid #ECECEC !important;
          background: #ffffff !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05) !important;
          transition: all 0.25s ease !important;
          cursor: pointer !important;
          padding: 0 !important;
          outline: none !important;
        }
        .btn-slider-arrow:hover {
          background: #F9FAFB !important;
          border-color: #D1D5DB !important;
          transform: scale(1.05) !important;
        }
        .btn-slider-arrow:active {
          transform: scale(0.95) !important;
        }
      `}</style>

      <div className="container-width">
        {/* Section Header */}
        <div className="text-center mb-4" style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h2
            className="mb-3"
            style={{
              fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
              fontSize: "36px",
              fontWeight: 400,
              color: "#232323",
            }}
          >
            {title}
          </h2>
          {sectionDescription && (
            <p
              className="text-slate-600 mb-4"
              style={{
                fontFamily: "var(--font-jost), Jost, sans-serif",
                fontSize: "14px",
                lineHeight: "22px",
              }}
            >
              {sectionDescription}
            </p>
          )}
        </div>

        {/* Scrollable Track with Hover & Touch Detection */}
        <div
          className="position-relative w-100"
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
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="why-royal-scroll-container"
            style={{
              display: "flex",
              gap: "20px",
              overflowX: "auto",
              padding: "10px 4px 16px 4px",
              scrollbarWidth: "none",
            }}
          >
            {displayItems.map((item: any, idx: number) => (
              <div
                key={item._loopKey || idx}
                className="why-royal-card"
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "22px",
                  height: "380px",
                  flexShrink: 0,
                  boxShadow: "0 6px 20px rgba(0, 0, 0, 0.08)",
                }}
              >
                <Image
                  src={item.image || "/img/delhi-gate.png"}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 85vw, (max-width: 991px) 50vw, (max-width: 1199px) 33vw, 25vw"
                  style={{ objectFit: "cover" }}
                  priority={idx < 4}
                  onError={(e) => {
                    const fallback =
                      defaultFeatures[idx % defaultFeatures.length]?.image ||
                      "/img/delhi-gate.png";
                    (e.currentTarget as HTMLImageElement).src = fallback;
                  }}
                />
                <div
                  className="position-absolute bottom-0 start-0 w-100 p-4 text-start d-flex flex-column justify-content-end"
                  style={{
                    height: "70%",
                    background:
                      "linear-gradient(to top, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.45) 55%, rgba(0, 0, 0, 0) 100%)",
                    zIndex: 2,
                    boxSizing: "border-box",
                  }}
                >
                  <h3
                    className="mb-2 text-white"
                    style={{
                      fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                      fontWeight: 500,
                      fontSize: "19px",
                      lineHeight: "24px",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="m-0 text-white"
                    style={{
                      fontFamily: "var(--font-jost), Jost, sans-serif",
                      fontWeight: 400,
                      fontSize: "12.5px",
                      lineHeight: "17px",
                      opacity: 0.9,
                    }}
                  >
                    {item.desc || item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Slider Arrows (Matching Image 2 Reference) */}
          <div className="d-flex align-items-center justify-content-center gap-3 mt-4 pt-1">
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Previous Slide"
              className="btn-slider-arrow"
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                border: "1.5px solid #ECECEC",
                backgroundColor: "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 14px rgba(0, 0, 0, 0.05)",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <Image
                src="/img/left-arrow.svg"
                alt="Previous"
                width={22}
                height={22}
                style={{ display: "inline-block" }}
              />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Next Slide"
              className="btn-slider-arrow"
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                border: "1.5px solid #ECECEC",
                backgroundColor: "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 14px rgba(0, 0, 0, 0.05)",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <Image
                src="/img/right-arrow.svg"
                alt="Next"
                width={22}
                height={22}
                style={{ display: "inline-block" }}
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
