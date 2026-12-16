"use client";

import { useRef, useState, useEffect } from "react";

export interface CardGroupItem {
  title: string;
  desc: string;
  image?: string;
  icon?: string;
  iconSrc?: string;
  iconImage?: string;
}

export interface CardStyleGroup1Props {
  title?: string;
  subtitle?: string;
  items?: CardGroupItem[];
  showBeachBanner?: boolean;
  beachBannerImage?: string;
}

const defaultItems: CardGroupItem[] = [
  {
    title: "Beachfront Wedding Venues",
    desc: "Exchange your vows against the backdrop of the Arabian Sea, where golden sands, gentle waves, and breathtaking sunsets create a naturally romantic setting for unforgettable wedding celebrations.",
  },
  {
    title: "Portuguese Heritage Villas",
    desc: "Celebrate in historic colonial villas, heritage forts, and sprawling tropical lawns that offer romantic old-world charm, exquisite architecture, and lush green gardens.",
  },
  {
    title: "Luxury Beach Resorts",
    desc: "Host your guests at world-class 5-star luxury beach resorts featuring private pools, ocean-facing suites, fine dining restaurants, and vibrant beach clubs.",
  },
  {
    title: "Sunset Cocktail & Sangeet",
    desc: "Host unforgettable sunset cocktail parties, beach sangeet celebrations, and late-night afterparties with top celebrity DJs and live acoustic bands under starry skies.",
  },
  {
    title: "Gourmet Coastal Dining",
    desc: "Treat your guests to authentic Goan seafood delicacies, gourmet Portuguese cuisine, live food counters, and bespoke international wedding buffets.",
  },
  {
    title: "Seamless Flight Connectivity",
    desc: "Conveniently connected by Dabolim and MOPA International Airports with direct daily flights from major Indian cities and international hubs for hassle-free guest arrivals.",
  },
];

export default function CardStyleGroup1({
  title = "Why Choose Goa for a Destination Wedding?",
  subtitle = "Goa is India's most iconic beach wedding destination, offering pristine shorelines, luxury resorts, Portuguese-inspired architecture, and breathtaking sunsets. Whether you're planning an intimate beachfront ceremony or a lavish multi-day celebration, Goa provides the perfect blend of romance, luxury, and unforgettable coastal experiences.",
  items = defaultItems,
  showBeachBanner = true,
  beachBannerImage,
}: CardStyleGroup1Props) {
  const [activeDot, setActiveDot] = useState<number>(0);
  const [canScroll, setCanScroll] = useState<boolean>(false);
  const [scrollDotsCount, setScrollDotsCount] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const isSvg = (url?: string): boolean => {
    if (!url || typeof url !== "string") return false;
    const lower = url.toLowerCase();
    return (
      lower.includes(".svg") ||
      lower.includes("image/svg+xml") ||
      lower.trim().startsWith("<svg")
    );
  };

  const isImageUrl = (val?: string): boolean => {
    if (!val || typeof val !== "string") return false;
    const s = val.trim();
    return (
      s.startsWith("http://") ||
      s.startsWith("https://") ||
      s.startsWith("/") ||
      s.startsWith("data:") ||
      /\.(png|jpg|jpeg|webp|svg|gif)($|\?)/i.test(s)
    );
  };

  const renderBadgeIcon = (card: CardGroupItem, idx: number) => {
    const rawCandidates = [
      (card as any).iconImage,
      card.iconSrc,
      card.icon,
      card.image,
    ].filter((v): v is string => typeof v === "string" && v.trim().length > 0);

    // 1. Check raw inline SVG markup
    for (const raw of rawCandidates) {
      const str = raw.trim();
      const svgIndex = str.search(/<svg[\s>]/i);
      if (svgIndex !== -1) {
        const cleanSvg = str
          .slice(svgIndex)
          .replace(/fill="(?!none)[^"]*"/gi, 'fill="#ffffff"')
          .replace(/stroke="(?!none)[^"]*"/gi, 'stroke="#ffffff"');
        return (
          <span
            className="card-group-1-svg-icon is-svg"
            style={{
              display: "inline-flex",
              width: 26,
              height: 26,
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              filter: "brightness(0) invert(1)",
            }}
            dangerouslySetInnerHTML={{ __html: cleanSvg }}
          />
        );
      }
    }

    // 2. If it's a bootstrap icon class like "bi-airplane" or "bi-airplane"
    const biVal = rawCandidates.find(
      (c) => c.startsWith("bi-") || c.startsWith("bi ")
    );
    if (biVal) {
      const cls = biVal.startsWith("bi ") ? biVal : `bi ${biVal}`;
      return (
        <i
          className={cls}
          style={{ fontSize: "24px", color: "#ffffff", lineHeight: 1 }}
        />
      );
    }

    // 3. Direct image / SVG URL
    const validUrls = rawCandidates.filter((v) => isImageUrl(v));
    const svgUrl = validUrls.find((u) => isSvg(u));
    const chosenUrl =
      svgUrl ||
      validUrls.find(
        (u) =>
          !u.includes("wedding-gallery-") &&
          !u.includes("fiestro-destination-") &&
          !u.includes("beach-img") &&
          !u.includes("blogs/content")
      ) ||
      validUrls[0];

    if (chosenUrl) {
      const svg = isSvg(chosenUrl);
      return (
        <img
          src={chosenUrl}
          alt={card.title}
          className={`card-group-1-icon-img ${svg ? "is-svg" : ""}`}
          style={{
            width: "26px",
            height: "26px",
            objectFit: "contain",
            filter: "brightness(0) invert(1)",
          }}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      );
    }

    // 4. Keyword-based contextual icons (palaces, farmhouses, hotels, culture, transport)
    const titleLow = (card.title || "").toLowerCase();
    if (
      titleLow.includes("hotel") ||
      titleLow.includes("resort") ||
      titleLow.includes("palace") ||
      titleLow.includes("venue") ||
      titleLow.includes("farmhouse")
    ) {
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ color: "#ffffff" }}
        >
          <path d="M3 21h18" />
          <path d="M5 21V7l7-4 7 4v14" />
          <path d="M9 10h1" />
          <path d="M9 14h1" />
          <path d="M14 10h1" />
          <path d="M14 14h1" />
          <path d="M10 21v-4h4v4" />
        </svg>
      );
    }
    if (
      titleLow.includes("culture") ||
      titleLow.includes("music") ||
      titleLow.includes("entertainment") ||
      titleLow.includes("dance") ||
      titleLow.includes("feast")
    ) {
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ color: "#ffffff" }}
        >
          <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
        </svg>
      );
    }
    if (
      titleLow.includes("connect") ||
      titleLow.includes("flight") ||
      titleLow.includes("airport") ||
      titleLow.includes("travel")
    ) {
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ color: "#ffffff" }}
        >
          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3.5c-.5-.5-2.5 0-4 1.5L13.5 8.5 5.3 6.7c-.5-.1-.9.1-1.2.5l-.6.8c-.2.3-.2.8.1 1.1l4.6 4.6-2.5 2.5-2.3-.6c-.3-.1-.7 0-.9.3l-.4.5c-.2.3-.1.7.2 1l2.5 2.5c.3.3.7.4 1 .2l.5-.4c.3-.2.4-.6.3-.9l-.6-2.3 2.5-2.5 4.6 4.6c.3.3.8.3 1.1.1l.8-.6c.4-.3.6-.7.5-1.2Z" />
        </svg>
      );
    }
    if (
      titleLow.includes("beach") ||
      titleLow.includes("sea") ||
      titleLow.includes("ocean")
    ) {
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ color: "#ffffff" }}
        >
          <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
          <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
          <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        </svg>
      );
    }

    // Default icon: diamond / luxury jewel
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ color: "#ffffff" }}
      >
        <path d="M6 3h12l4 6-10 12L2 9l4-6Z" />
        <path d="M11 3 8 9l4 12 4-12-3-6" />
        <path d="M2 9h20" />
      </svg>
    );
  };

  // Show dots whenever the slider can actually scroll (always on mobile, desktop only when items overflow)

  const getCardStep = (container: HTMLElement) => {
    const card = container.firstElementChild as HTMLElement;
    if (!card) return 1;
    const nextCard = card.nextElementSibling as HTMLElement;
    if (nextCard) {
      return nextCard.offsetLeft - card.offsetLeft;
    }
    return card.offsetWidth + 20;
  };

  const calculateDots = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const maxScroll = container.scrollWidth - container.clientWidth;
    if (maxScroll <= 8) {
      setCanScroll(false);
      setScrollDotsCount(0);
      return;
    }
    setCanScroll(true);
    const step = getCardStep(container);
    if (step > 0) {
      const stops = Math.min(items.length, Math.round(maxScroll / step) + 1);
      setScrollDotsCount(Math.max(1, stops));
    } else {
      setScrollDotsCount(items.length);
    }
  };

  useEffect(() => {
    calculateDots();
    const handleResize = () => calculateDots();
    window.addEventListener("resize", handleResize);
    const timer = setTimeout(calculateDots, 120);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  const isDownRef = useRef<boolean>(false);
  const startXRef = useRef<number>(0);
  const scrollLeftRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);

  // Mouse Wheel support: converts vertical scroll wheel into smooth horizontal scroll over cards
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const onWheel = (e: WheelEvent) => {
      // If user is performing native horizontal gesture (trackpad deltaX), let browser handle it
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const maxScroll = slider.scrollWidth - slider.clientWidth;
      if (maxScroll <= 8) return;

      // Scroll right on wheel down if not at end
      if (e.deltaY > 0 && slider.scrollLeft < maxScroll - 5) {
        e.preventDefault();
        slider.scrollLeft += e.deltaY;
      } else if (e.deltaY < 0 && slider.scrollLeft > 5) {
        // Scroll left on wheel up if not at start
        e.preventDefault();
        slider.scrollLeft += e.deltaY;
      }
    };

    slider.addEventListener("wheel", onWheel, { passive: false });
    return () => slider.removeEventListener("wheel", onWheel);
  }, []);

  // Mouse Drag-to-Scroll handlers (Click & Drag left/right with mouse)
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !sliderRef.current) return;
    isDownRef.current = true;
    isDraggingRef.current = false;
    startXRef.current = e.pageX - sliderRef.current.offsetLeft;
    scrollLeftRef.current = sliderRef.current.scrollLeft;

    sliderRef.current.style.scrollBehavior = "auto";
    sliderRef.current.style.cursor = "grabbing";
    sliderRef.current.style.userSelect = "none";
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDownRef.current || !sliderRef.current) return;
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.15;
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
    container.style.cursor = "grab";
    container.style.removeProperty("user-select");

    setTimeout(() => {
      isDraggingRef.current = false;
    }, 60);
  };

  // Card click: on right side scroll to right, on left side go left
  const handleCardClick = (idx: number, e: React.MouseEvent<HTMLDivElement>) => {
    if (isDraggingRef.current) return;
    const container = sliderRef.current;
    if (!container) return;

    const card = e.currentTarget;
    const containerRect = container.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const containerCenter = containerRect.left + containerRect.width / 2;
    const cardCenter = cardRect.left + cardRect.width / 2;
    const step = getCardStep(container);

    // If card center is to the right of container center -> scroll right
    if (cardCenter > containerCenter + 24) {
      container.scrollBy({ left: step, behavior: "smooth" });
    } else if (cardCenter < containerCenter - 24) {
      // If card center is to the left of container center -> scroll left
      container.scrollBy({ left: -step, behavior: "smooth" });
    } else {
      // If clicked near center: check if cut off or advance right if possible
      if (cardRect.right > containerRect.right - 20) {
        container.scrollBy({ left: step, behavior: "smooth" });
      } else if (cardRect.left < containerRect.left + 20) {
        container.scrollBy({ left: -step, behavior: "smooth" });
      } else {
        // Default forward progression
        container.scrollBy({ left: step, behavior: "smooth" });
      }
    }
  };

  const handleScroll = () => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const maxScroll = container.scrollWidth - container.clientWidth;
    if (maxScroll <= 8 || scrollDotsCount <= 1) {
      setActiveDot(0);
      return;
    }
    if (container.scrollLeft >= maxScroll - 12) {
      setActiveDot(scrollDotsCount - 1);
      return;
    }
    const step = getCardStep(container);
    const dotIndex = Math.min(
      scrollDotsCount - 1,
      Math.max(0, Math.round(container.scrollLeft / step))
    );
    setActiveDot(dotIndex);
  };

  const handleDotClick = (dotIndex: number) => {
    setActiveDot(dotIndex);
    if (sliderRef.current) {
      const container = sliderRef.current;
      const step = getCardStep(container);
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (maxScroll <= 0) return;
      const isLast = dotIndex === scrollDotsCount - 1;
      const targetScroll = isLast ? maxScroll : Math.min(maxScroll, step * dotIndex);
      sliderRef.current.scrollTo({ left: targetScroll, behavior: "smooth" });
    }
  };

  return (
    <section className="card-group-1-section top-bottom-space">
      <div className="container-width">
        {/* Section Heading & Subtitle */}
        <h2 className="card-group-1-title">{title}</h2>
        <p className="card-group-1-subtitle">{subtitle}</p>

        {/* Cards Slider Row */}
        <div
          className="card-group-1-slider"
          ref={sliderRef}
          onScroll={handleScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          onClickCapture={(e) => {
            if (isDraggingRef.current) {
              e.stopPropagation();
              e.preventDefault();
            }
          }}
        >
          {items.map((card, idx) => (
            <div
              key={idx}
              className="card-group-1-col"
              onClick={(e) => handleCardClick(idx, e)}
            >
              <div className="card-group-1-wrapper">
                {/* Floating Double Stacked Icon Badge Above Card */}
                <div className="stacked-icon-badge">
                  <div className="stacked-icon-badge-bg"></div>
                  <div className="stacked-icon-badge-main">
                    {renderBadgeIcon(card, idx)}
                  </div>
                </div>

                {/* White Card Box Below Badge */}
                <div className="card-group-1-item">
                  <h3 className="card-group-1-card-title">{card.title}</h3>
                  <p className="card-group-1-card-desc">{card.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Dots: only when items > 4 and slider can scroll */}
        {canScroll && scrollDotsCount > 1 && (
          <div className="why-fiestro-dots mt-4 mb-4">
            {Array.from({ length: scrollDotsCount }).map((_, dotIdx) => (
              <span
                key={dotIdx}
                className={`why-fiestro-dot ${activeDot === dotIdx ? "active" : ""}`}
                onClick={() => handleDotClick(dotIdx)}
                title={`Page ${dotIdx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Full-width Beach Landscape Graphic Banner at bottom */}
      {showBeachBanner && (
        <div className="w-100 p-0 m-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={beachBannerImage || "/img/beach-img.png"}
            alt={title || "Destination Wedding Banner"}
            className="card-group-1-beach-banner"
            loading="eager"
          />
        </div>
      )}
    </section>
  );
}
