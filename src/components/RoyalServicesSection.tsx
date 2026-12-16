"use client";

import { useRef, useEffect, useState, useMemo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

export interface ServiceItem {
  title: string;
  description?: string;
  desc?: string;
  image?: string;
  link?: string;
  linkUrl?: string;
  pageUrl?: string;
}

export interface RoyalServicesSectionProps {
  title?: string;
  services?: ServiceItem[];
}

export default function RoyalServicesSection({
  title = "Our Royal Wedding Services",
  services,
}: RoyalServicesSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  // Filter valid items from admin (hide if no data)
  const items = useMemo(() => {
    if (!services || !Array.isArray(services)) return [];
    return services
      .filter(
        (s) =>
          s &&
          (s.title?.trim() ||
            s.image?.trim() ||
            s.description?.trim() ||
            s.desc?.trim())
      )
      .map((s) => ({
        title: s.title?.trim() || "",
        description: s.description?.trim() || s.desc?.trim() || "",
        image: s.image?.trim() || "/img/delhi-gate.png",
        link: s.pageUrl?.trim() || s.linkUrl?.trim() || s.link?.trim(),
      }));
  }, [services]);

  const N = items.length;

  // Clone 5 sets ONLY when N > 4 (for seamless 1-by-1 card scroll)
  const displayItems = useMemo(() => {
    if (N <= 4) return items;
    return [0, 1, 2, 3, 4].flatMap((setIdx) =>
      items.map((item, idx) => ({
        ...item,
        _loopKey: `srv-set-${setIdx}-${idx}`,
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

  const renderCard = (
    srv: { title: string; description: string; image: string; link?: string },
    key: string | number,
    countClass: string
  ) => {
    const cardContent = (
      <div
        className="bg-white h-100 d-flex flex-column"
        style={{
          borderRadius: "28px",
          border: "1px solid #ECECEC",
          overflow: "hidden",
        }}
      >
        <div
          className="position-relative w-100"
          style={{ height: "220px" }}
        >
          <Image
            src={srv.image || "/img/delhi-gate.png"}
            alt={srv.title}
            fill
            sizes="(max-width: 639px) 78vw, (max-width: 991px) 50vw, 25vw"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div
          className="d-flex flex-column flex-grow-1"
          style={{ padding: "24px 22px 28px 22px", minHeight: "165px" }}
        >
          <h3
            className="mb-2"
            style={{
              fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
              fontSize: "22px",
              fontWeight: 400,
              color: "#232323",
              lineHeight: "1.25",
            }}
          >
            {srv.title}
          </h3>

          <p
            style={{
              fontFamily: "Jost, sans-serif",
              fontSize: "14px",
              lineHeight: "22px",
              color: "#4E5152",
              margin: 0,
            }}
          >
            {srv.description}
          </p>
        </div>
      </div>
    );

    return (
      <div
        key={key}
        className={`flex-shrink-0 ${countClass} d-flex flex-column`}
        style={{ filter: "drop-shadow(0 6px 18px rgba(0, 0, 0, 0.06))" }}
      >
        {srv.link ? (
          <Link
            href={srv.link}
            className="text-decoration-none text-reset d-block h-100"
          >
            {cardContent}
          </Link>
        ) : (
          cardContent
        )}
      </div>
    );
  };

  return (
    <section className="top-bottom-space royal-services-section">
      <style>{`
        /* Dynamic Card Widths based on item count */
        .service-card-count-1 {
          flex: 0 0 100% !important;
          width: 100% !important;
        }

        .service-card-count-2 {
          flex: 0 0 calc((100% - 16px) / 2) !important;
          width: calc((100% - 16px) / 2) !important;
        }
        @media (max-width: 575px) {
          .service-card-count-2 {
            flex: 0 0 100% !important;
            width: 100% !important;
          }
        }

        .service-card-count-3 {
          flex: 0 0 calc((100% - 32px) / 3) !important;
          width: calc((100% - 32px) / 3) !important;
        }
        @media (max-width: 991px) and (min-width: 576px) {
          .service-card-count-3 {
            flex: 0 0 calc((100% - 16px) / 2) !important;
            width: calc((100% - 16px) / 2) !important;
          }
        }
        @media (max-width: 575px) {
          .service-card-count-3 {
            flex: 0 0 100% !important;
            width: 100% !important;
          }
        }

        .service-card-count-4 {
          flex: 0 0 calc((100% - 48px) / 4) !important;
          width: calc((100% - 48px) / 4) !important;
        }
        @media (max-width: 1199px) and (min-width: 768px) {
          .service-card-count-4 {
            flex: 0 0 calc((100% - 16px) / 2) !important;
            width: calc((100% - 16px) / 2) !important;
          }
        }
        @media (max-width: 575px) {
          .service-card-count-4 {
            flex: 0 0 100% !important;
            width: 100% !important;
          }
        }

        .service-card-count-multi {
          flex: 0 0 calc((100% - 48px) / 4) !important;
          width: calc((100% - 48px) / 4) !important;
        }
        @media (max-width: 1199px) and (min-width: 992px) {
          .service-card-count-multi {
            flex: 0 0 calc((100% - 32px) / 3) !important;
            width: calc((100% - 32px) / 3) !important;
          }
        }
        @media (max-width: 991px) and (min-width: 640px) {
          .service-card-count-multi {
            flex: 0 0 calc((100% - 16px) / 2) !important;
            width: calc((100% - 16px) / 2) !important;
          }
        }
        @media (max-width: 639px) {
          .service-card-count-multi {
            flex: 0 0 78% !important;
            width: 78% !important;
          }
        }

        .service-bottom-nav-btn:hover {
          border-color: #232323 !important;
          background-color: #f8f9fa !important;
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

        {/* When 4 or fewer cards: Cover section width equally (no slider wrapping, no empty space) */}
        {N <= 4 ? (
          <div className="w-100 d-flex flex-wrap flex-sm-nowrap gap-3 justify-content-between align-items-stretch py-2">
            {items.map((srv, idx) =>
              renderCard(srv, idx, `service-card-count-${N}`)
            )}
          </div>
        ) : (
          /* When more than 4 cards: Single track, 4 cards visible, 1 by 1 card scroll with buttons */
          <>
            <div
              ref={containerRef}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="w-100 overflow-hidden position-relative py-2"
              style={{ touchAction: "pan-y" }}
            >
              <div
                ref={trackRef}
                onTransitionEnd={handleTransitionEnd}
                className="d-flex gap-3 flex-nowrap align-items-stretch"
                style={{
                  transform:
                    cardStep > 0
                      ? `translateX(-${currentIndex * cardStep}px)`
                      : "none",
                  transition: isTransitioning
                    ? "transform 0.45s cubic-bezier(0.25, 1, 0.5, 1)"
                    : "none",
                  willChange: "transform",
                }}
              >
                {displayItems.map((srv, idx) =>
                  renderCard(
                    srv,
                    (srv as any)._loopKey || idx,
                    "service-card-count-multi"
                  )
                )}
              </div>
            </div>

            {/* Bottom Navigation Buttons: click 1 by 1 card scroll */}
            <div className="d-flex justify-content-center align-items-center gap-3 mt-4 pt-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Service"
                className="service-bottom-nav-btn d-flex align-items-center justify-content-center p-0"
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
                  <rect
                    x="15.5"
                    y="3"
                    width="2.4"
                    height="18"
                    rx="1.2"
                    fill="#232323"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Service"
                className="service-bottom-nav-btn d-flex align-items-center justify-content-center p-0"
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
                  <rect
                    x="6.1"
                    y="3"
                    width="2.4"
                    height="18"
                    rx="1.2"
                    fill="#232323"
                  />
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
