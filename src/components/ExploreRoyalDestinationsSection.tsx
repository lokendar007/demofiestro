"use client";

import { useRef, useEffect, useState, useMemo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

export interface DestinationItem {
  title: string;
  image: string;
  link?: string;
  linkUrl?: string;
  pageUrl?: string;
  description?: string;
}

export interface ExploreRoyalDestinationsSectionProps {
  title?: string;
  destinations?: DestinationItem[];
  autoScrollInterval?: number;
}

export default function ExploreRoyalDestinationsSection({
  title = "Explore Royal Wedding Destinations",
  destinations,
  autoScrollInterval = 0,
}: ExploreRoyalDestinationsSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  // Filter valid items from admin (hide if no data/image/text coming)
  const items = useMemo(() => {
    if (!destinations || !Array.isArray(destinations)) return [];
    return destinations
      .filter((d) => d && (d.title?.trim() || d.image?.trim()))
      .map((d) => ({
        title: d.title?.trim() || "",
        image: d.image?.trim() || "/img/dest-jaipur-clean.jpg",
        link:
          d.pageUrl?.trim() ||
          d.linkUrl?.trim() ||
          d.link?.trim() ||
          "/venues",
        description: d.description,
      }));
  }, [destinations]);

  const N = items.length;

  // Clone 5 sets ONLY when N > 4 (for seamless 1-by-1 card scroll)
  const displayItems = useMemo(() => {
    if (N <= 4) return items;
    return [0, 1, 2, 3, 4].flatMap((setIdx) =>
      items.map((item, idx) => ({
        ...item,
        _loopKey: `dest-set-${setIdx}-${idx}`,
      }))
    );
  }, [items, N]);

  // Current index in displayItems (starts in middle set 2 = 2 * N)
  const [currentIndex, setCurrentIndex] = useState(N > 4 ? 2 * N : 0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [cardStep, setCardStep] = useState(0);

  // Measure step (card width + gap) for 1-by-1 scrolling
  const measureStep = useCallback(() => {
    if (!trackRef.current || trackRef.current.children.length < 2) return;
    const card0 = trackRef.current.children[0] as HTMLElement;
    const card1 = trackRef.current.children[1] as HTMLElement;
    if (card0 && card1) {
      const step = card1.offsetLeft - card0.offsetLeft;
      if (step > 0) {
        setCardStep(step);
      }
    }
  }, []);

  useEffect(() => {
    if (N <= 4) return;
    measureStep();
    const timer = setTimeout(measureStep, 100);
    const container = containerRef.current;
    if (!container) return;

    const ro = new ResizeObserver(() => {
      measureStep();
    });
    ro.observe(container);

    return () => {
      clearTimeout(timer);
      ro.disconnect();
    };
  }, [N, measureStep]);

  useEffect(() => {
    if (N > 4) {
      setCurrentIndex(2 * N);
      setIsTransitioning(false);
    }
  }, [N]);

  // 1 by 1 card scroll handlers
  const handleNext = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const handlePrev = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  }, []);

  const handleTransitionEnd = useCallback(() => {
    if (N <= 4) return;
    if (currentIndex >= 3 * N) {
      setIsTransitioning(false);
      setCurrentIndex((prev) => prev - N);
    } else if (currentIndex < N) {
      setIsTransitioning(false);
      setCurrentIndex((prev) => prev + N);
    }
  }, [currentIndex, N]);

  // Touch swipe support for mobile
  const touchStartXRef = useRef(0);
  const touchDeltaXRef = useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchDeltaXRef.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStartXRef.current) return;
    touchDeltaXRef.current = e.touches[0].clientX - touchStartXRef.current;
  };

  const handleTouchEnd = () => {
    const delta = touchDeltaXRef.current;
    touchStartXRef.current = 0;
    touchDeltaXRef.current = 0;

    if (delta < -45) {
      handleNext();
    } else if (delta > 45) {
      handlePrev();
    }
  };

  // If no data coming from admin, hide section completely
  if (N === 0) {
    return null;
  }

  const renderCard = (dest: DestinationItem, key: string | number, countClass: string) => (
    <div key={key} className={`dest-loop-card flex-shrink-0 ${countClass}`}>
      <Link
        href={dest.link || "/venues"}
        className="text-decoration-none d-block position-relative overflow-hidden w-100 h-100 dest-card-inner"
        style={{
          borderRadius: "20px",
          boxShadow: "0 6px 20px rgba(0, 0, 0, 0.08)",
        }}
      >
        <Image
          src={dest.image}
          alt={dest.title}
          fill
          sizes={N === 1 ? "100vw" : N === 2 ? "50vw" : "25vw"}
          style={{ objectFit: "cover" }}
          className="dest-card-img"
        />

        {/* Bottom Dark Gradient Overlay with Title & White Circular Up-Right Arrow */}
        <div
          className="position-absolute bottom-0 start-0 w-100 d-flex align-items-center justify-content-between"
          style={{
            height: "22%",
            background:
              "linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.4) 50%, rgba(0, 0, 0, 0) 100%)",
            padding: "0 18px 16px 18px",
          }}
        >
          <h3
            className="m-0 text-white text-truncate me-2"
            style={{
              fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
              fontSize: "19px",
              fontWeight: 400,
              lineHeight: "1.2",
              letterSpacing: "0.2px",
            }}
            title={dest.title}
          >
            {dest.title}
          </h3>

          <div
            className="bg-white rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 shadow-sm dest-arrow-circle"
            style={{ width: "38px", height: "38px" }}
          >
            <img
              src="/arrow_outward.svg"
              alt=""
              style={{ width: "18px", height: "18px", objectFit: "contain" }}
            />
          </div>
        </div>
      </Link>
    </div>
  );

  return (
    <section className="top-bottom-space explore-royal-destinations-section">
      <style>{`
        /* Dynamic Card Widths based on item count */
        .dest-card-count-1 {
          flex: 0 0 100% !important;
          width: 100% !important;
          height: 380px !important;
        }

        .dest-card-count-2 {
          flex: 0 0 calc((100% - 20px) / 2) !important;
          width: calc((100% - 20px) / 2) !important;
          height: 350px !important;
        }
        @media (max-width: 575px) {
          .dest-card-count-2 {
            flex: 0 0 100% !important;
            width: 100% !important;
            height: 300px !important;
          }
        }

        .dest-card-count-3 {
          flex: 0 0 calc((100% - 32px) / 3) !important;
          width: calc((100% - 32px) / 3) !important;
          height: 350px !important;
        }
        @media (max-width: 991px) and (min-width: 576px) {
          .dest-card-count-3 {
            flex: 0 0 calc((100% - 16px) / 2) !important;
            width: calc((100% - 16px) / 2) !important;
          }
        }
        @media (max-width: 575px) {
          .dest-card-count-3 {
            flex: 0 0 100% !important;
            width: 100% !important;
            height: 300px !important;
          }
        }

        .dest-card-count-4 {
          flex: 0 0 calc((100% - 48px) / 4) !important;
          width: calc((100% - 48px) / 4) !important;
          height: 350px !important;
        }
        @media (max-width: 1199px) and (min-width: 768px) {
          .dest-card-count-4 {
            flex: 0 0 calc((100% - 16px) / 2) !important;
            width: calc((100% - 16px) / 2) !important;
          }
        }
        @media (max-width: 575px) {
          .dest-card-count-4 {
            flex: 0 0 100% !important;
            width: 100% !important;
            height: 300px !important;
          }
        }

        .dest-card-count-multi {
          flex: 0 0 calc((100% - 48px) / 4) !important;
          width: calc((100% - 48px) / 4) !important;
          height: 350px !important;
        }
        @media (max-width: 1199px) and (min-width: 992px) {
          .dest-card-count-multi {
            flex: 0 0 calc((100% - 32px) / 3) !important;
            width: calc((100% - 32px) / 3) !important;
            height: 270px !important;
          }
        }
        @media (max-width: 991px) and (min-width: 640px) {
          .dest-card-count-multi {
            flex: 0 0 calc((100% - 16px) / 2) !important;
            width: calc((100% - 16px) / 2) !important;
            height: 270px !important;
          }
        }
        @media (max-width: 639px) {
          .dest-card-count-multi {
            flex: 0 0 82% !important;
            width: 82% !important;
            height: 310px !important;
          }
        }
      `}</style>
      <div className="container-width">
        {title && (
          <h2
            className="text-center mb-5"
            style={{
              fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
              fontSize: "36px",
              fontWeight: 400,
              color: "#232323",
            }}
          >
            {title}
          </h2>
        )}

        {/* When 4 or fewer cards: Cover section width equally (no slider, no empty space) */}
        {N <= 4 ? (
          <div className="w-100 d-flex flex-wrap flex-sm-nowrap gap-3 justify-content-between">
            {items.map((dest, idx) => renderCard(dest, idx, `dest-card-count-${N}`))}
          </div>
        ) : (
          /* When more than 4 cards: 1 by 1 card scroll with prev/next buttons */
          <>
            <div
              ref={containerRef}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="w-100 overflow-hidden position-relative"
              style={{ touchAction: "pan-y" }}
            >
              <div
                ref={trackRef}
                onTransitionEnd={handleTransitionEnd}
                className="d-flex gap-3 flex-nowrap"
                style={{
                  transform: cardStep > 0 ? `translateX(-${currentIndex * cardStep}px)` : "none",
                  transition: isTransitioning
                    ? "transform 0.45s cubic-bezier(0.25, 1, 0.5, 1)"
                    : "none",
                  willChange: "transform",
                }}
              >
                {displayItems.map((dest, idx) =>
                  renderCard(
                    dest,
                    (dest as any)._loopKey || idx,
                    "dest-card-count-multi"
                  )
                )}
              </div>
            </div>

            {/* Bottom Navigation Buttons: click 1 by 1 card scroll */}
            <div className="d-flex justify-content-center align-items-center gap-3 mt-4 pt-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Destinations"
                className="dest-bottom-nav-btn d-flex align-items-center justify-content-center p-0"
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "50%",
                  backgroundColor: "#ffffff",
                  border: "1.5px solid #ECECEC",
                  boxShadow: "0 2px 10px rgba(0, 0, 0, 0.06)",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <polygon points="6.2,12 12.5,7 12.5,17" fill="#232323" />
                  <rect x="15.5" y="3" width="2.4" height="18" rx="1.2" fill="#232323" />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Destinations"
                className="dest-bottom-nav-btn d-flex align-items-center justify-content-center p-0"
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "50%",
                  backgroundColor: "#ffffff",
                  border: "1.5px solid #ECECEC",
                  boxShadow: "0 2px 10px rgba(0, 0, 0, 0.06)",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="6.1" y="3" width="2.4" height="18" rx="1.2" fill="#232323" />
                  <polygon points="11.5,7 17.8,12 11.5,17" fill="#232323" />
                </svg>
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
