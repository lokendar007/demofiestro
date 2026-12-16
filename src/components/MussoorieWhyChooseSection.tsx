"use client";

import { useRef, useState, useEffect } from "react";

export interface MussoorieFeatureItem {
  title: string;
  desc: string;
  image?: string;
}

export interface MussoorieWhyChooseSectionProps {
  title?: string;
  subtitle?: string;
  features?: MussoorieFeatureItem[];
  imageSrc?: string;
  imageAlt?: string;
  cardsToShow?: 1 | 2;
  leftColClass?: string;
  rightColClass?: string;
  cardFirstOnMobile?: boolean;
}

const defaultFeatures: MussoorieFeatureItem[] = [
  {
    title: "Mountain View Wedding Venues",
    desc: "Celebrate your special day amidst the breathtaking Himalayan foothills, where mist-covered mountains, lush forests, and panoramic valley views create a naturally romantic setting for an unforgettable destination wedding.",
  },
  {
    title: "Colonial Heritage Estates",
    desc: "Host lavish wedding functions at historic British-era heritage hotels and luxury mountain estates offering majestic architecture, classic elegance, and sprawling scenic lawns.",
  },
  {
    title: "Pleasant Year-Round Weather",
    desc: "Enjoy crisp mountain air, pleasant summer breezes, and enchanting winter chill that make Mussoorie an ideal hill station destination for outdoor nuptials and sundowner cocktail nights.",
  },
  {
    title: "Intimate Luxury & Serenity",
    desc: "Escape the city bustle to create an exclusive multi-day wedding celebration with private valley-facing luxury suites, bonfire dinners, and intimate acoustic music evenings.",
  },
  {
    title: "Exquisite Hill Hospitality",
    desc: "Indulge your guests with warm Garhwali hospitality, gourmet multi-cuisine banquets, live pahadi food counters, and royal dining experiences.",
  },
  {
    title: "Convenient Dehradun Access",
    desc: "Located just 60 km from Jolly Grant Airport in Dehradun and 35 km from Dehradun Railway Station, offering seamless flight and train connectivity from major metros.",
  },
];

export default function MussoorieWhyChooseSection({
  title = "Why Choose Mussoorie for a Destination Wedding?",
  subtitle = "Goa is India's most iconic beach wedding destination, offering pristine shorelines, luxury resorts, Portuguese-inspired architecture, and breathtaking sunsets. Whether you're planning an intimate beachfront ceremony or a lavish multi-day celebration, Goa provides the perfect blend of romance, luxury, and unforgettable coastal experiences.",
  features = defaultFeatures,
  imageSrc = "/img/mussorie-img-anout-card.png",
  imageAlt = "Why Choose Destination Wedding",
  cardsToShow = 2,
  leftColClass = "col-12 col-lg-7",
  rightColClass = "col-12 col-lg-5 text-center",
  cardFirstOnMobile = false,
}: MussoorieWhyChooseSectionProps) {
  const [activeDot, setActiveDot] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const totalDots = features.length;

  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const isDraggingRef = useRef(false);
  const startDotRef = useRef(0);
  const wheelLockRef = useRef(false);

  const handleDotClick = (dotIndex: number) => {
    setActiveDot(dotIndex);
    if (sliderRef.current) {
      const container = sliderRef.current;
      const firstCard = container.children[0] as HTMLElement;
      if (firstCard) {
        const gap = 20; // 20px gap between cards
        const cardStep = firstCard.offsetWidth + gap;
        container.scrollTo({
          left: dotIndex * cardStep,
          behavior: "smooth",
        });
      }
    }
  };

  const handleScroll = () => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const firstCard = container.children[0] as HTMLElement;
      if (firstCard) {
        const gap = 20;
        const cardStep = firstCard.offsetWidth + gap;
        const currentDot = Math.round(container.scrollLeft / cardStep);
        setActiveDot(Math.max(0, Math.min(currentDot, totalDots - 1)));
      }
    }
  };

  // Mouse Wheel support: converts vertical mouse wheel into smooth horizontal card scroll
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let wheelTimeout: NodeJS.Timeout | null = null;

    const onWheel = (e: WheelEvent) => {
      // If user is performing native horizontal gesture (trackpad deltaX), let browser handle it
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        return;
      }

      const firstCard = slider.children[0] as HTMLElement;
      if (!firstCard) return;
      const gap = 20;
      const cardStep = firstCard.offsetWidth + gap;
      const currentIndex = Math.max(0, Math.min(totalDots - 1, Math.round(slider.scrollLeft / cardStep)));

      // Wheel Down -> Scroll Right to next card
      if (e.deltaY > 15) {
        if (currentIndex < totalDots - 1) {
          e.preventDefault();
          if (!wheelLockRef.current) {
            wheelLockRef.current = true;
            const nextIdx = currentIndex + 1;
            setActiveDot(nextIdx);
            slider.scrollTo({
              left: nextIdx * cardStep,
              behavior: "smooth",
            });
            if (wheelTimeout) clearTimeout(wheelTimeout);
            wheelTimeout = setTimeout(() => {
              wheelLockRef.current = false;
            }, 350);
          }
        }
      } else if (e.deltaY < -15) {
        // Wheel Up -> Scroll Left to previous card
        if (currentIndex > 0) {
          e.preventDefault();
          if (!wheelLockRef.current) {
            wheelLockRef.current = true;
            const prevIdx = currentIndex - 1;
            setActiveDot(prevIdx);
            slider.scrollTo({
              left: prevIdx * cardStep,
              behavior: "smooth",
            });
            if (wheelTimeout) clearTimeout(wheelTimeout);
            wheelTimeout = setTimeout(() => {
              wheelLockRef.current = false;
            }, 350);
          }
        }
      }
    };

    slider.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      slider.removeEventListener("wheel", onWheel);
      if (wheelTimeout) clearTimeout(wheelTimeout);
    };
  }, [totalDots]);

  // Mouse Drag-to-Scroll handlers (Click & Drag left/right with mouse)
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !sliderRef.current) return;
    isDownRef.current = true;
    isDraggingRef.current = false;
    startXRef.current = e.pageX - sliderRef.current.offsetLeft;
    scrollLeftRef.current = sliderRef.current.scrollLeft;
    startDotRef.current = activeDot;

    sliderRef.current.style.scrollBehavior = "auto";
    sliderRef.current.style.scrollSnapType = "none";
    sliderRef.current.style.cursor = "grabbing";
    sliderRef.current.style.userSelect = "none";
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDownRef.current || !sliderRef.current) return;
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = x - startXRef.current;
    if (Math.abs(walk) > 6) {
      isDraggingRef.current = true;
    }
    sliderRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const endDrag = () => {
    if (!isDownRef.current || !sliderRef.current) return;
    isDownRef.current = false;
    const container = sliderRef.current;

    container.style.scrollBehavior = "smooth";
    container.style.scrollSnapType = "x mandatory";
    container.style.cursor = "grab";
    container.style.removeProperty("user-select");

    const firstCard = container.children[0] as HTMLElement;
    if (firstCard) {
      const gap = 20;
      const cardStep = firstCard.offsetWidth + gap;
      const moved = container.scrollLeft - scrollLeftRef.current;

      let targetIdx = startDotRef.current;
      if (moved > 40) {
        // Dragged left -> advance right to next card
        targetIdx = Math.min(totalDots - 1, startDotRef.current + 1);
      } else if (moved < -40) {
        // Dragged right -> advance left to previous card
        targetIdx = Math.max(0, startDotRef.current - 1);
      } else {
        targetIdx = Math.max(0, Math.min(totalDots - 1, Math.round(container.scrollLeft / cardStep)));
      }

      setActiveDot(targetIdx);
      container.scrollTo({
        left: targetIdx * cardStep,
        behavior: "smooth",
      });
    }

    setTimeout(() => {
      isDraggingRef.current = false;
    }, 60);
  };

  const handleClickCapture = (e: React.MouseEvent) => {
    if (isDraggingRef.current) {
      e.stopPropagation();
      e.preventDefault();
    }
  };

  const cardColStyle =
    cardsToShow === 1
      ? { flex: "0 0 100%", minWidth: "100%", maxWidth: "100%" }
      : undefined;

  return (
    <section className="mussoorie-why-choose-section top-bottom-space">
      <div className="container-width-1">
        {/* Section Heading & Subtitle */}
        <h2 className="mussoorie-section-title">{title}</h2>
        <p className="mussoorie-section-subtitle">{subtitle}</p>

        <div className="row align-items-center g-4 mt-2">
          {/* Left Column: Card Slider */}
          <div
            className={`${leftColClass} pl-80 ${
              cardFirstOnMobile ? "order-1 order-lg-1" : "order-2 order-lg-1"
            }`}
          >
            <div
              className={`mussoorie-card-slider ${
                cardsToShow === 1 ? "mussoorie-card-slider-single" : ""
              }`}
              ref={sliderRef}
              onScroll={handleScroll}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={endDrag}
              onMouseLeave={endDrag}
              onClickCapture={handleClickCapture}
            >
              {features.map((item, idx) => {
                return (
                  <div
                    key={idx}
                    className="mussoorie-card-col"
                    style={cardColStyle}
                  >
                    <div
                      className="mussoorie-card-item"
                      onClick={() => handleDotClick(idx)}
                    >
                      {/* Round Orange Mountain Icon Box */}
                      <div className="mussoorie-icon-circle">
                        {item.image ? (
                          item.image.trim().startsWith("<svg") ? (
                            <span
                              style={{
                                display: "inline-flex",
                                width: 24,
                                height: 24,
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#ffffff",
                                filter: "brightness(0) invert(1)",
                              }}
                              dangerouslySetInnerHTML={{ __html: item.image }}
                            />
                          ) : (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={item.image}
                              alt={item.title}
                              style={{
                                width: "24px",
                                height: "24px",
                                objectFit: "contain",
                                display: "block",
                                filter: "brightness(0) invert(1)",
                              }}
                            />
                          )
                        ) : (
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            style={{ color: "#ffffff", stroke: "#ffffff" }}
                          >
                            <path d="M3 20h18L13 6l-3.5 5.5L7 8z" />
                          </svg>
                        )}
                      </div>

                      <h3 className="mussoorie-card-title">{item.title}</h3>
                      <p className="mussoorie-card-desc">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination Dots */}
            <div className="why-fiestro-dots justify-content-center justify-content-lg-start mt-4 ms-0 ms-lg-2">
              {Array.from({ length: totalDots }).map((_, dotIdx) => (
                <span
                  key={dotIdx}
                  className={`why-fiestro-dot ${activeDot === dotIdx ? "active" : ""}`}
                  onClick={() => handleDotClick(dotIdx)}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Landscape Image */}
          <div
            className={`${rightColClass} ${
              cardFirstOnMobile ? "order-2 order-lg-2" : "order-1 order-lg-2"
            }`}
          >
            <div className="mussoorie-img-container ms-lg-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageSrc}
                alt={imageAlt}
                className="img-fluid mussoorie-about-img"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

