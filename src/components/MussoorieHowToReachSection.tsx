"use client";

import { useRef, useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export interface ReachOption {
  title: string;
  desc: string;
  subtitle?: string;
  imageSrc?: string;
  image?: string;
  icon?: string;
  iconSrc?: string;
  iconImage?: string;
}

export interface MussoorieHowToReachSectionProps {
  title?: string;
  subtitle?: string;
  options?: ReachOption[];
  imageSrc?: string;
  imageAlt?: string;
  reverseLayout?: boolean;
  paddingClass?: "pl-80" | "pr-80";
  fallbackImageSrc?: string;
}

const defaultOptions: ReachOption[] = [
  {
    title: "By Bus",
    desc: "Mussoorie is well-connected by smooth mountain roads (NH707A & Mussoorie Road) with regular luxury Volvo sleeper buses, private cabs, and self-drive cars operating daily from Delhi, Chandigarh, Dehradun, and Haridwar.",
  },
  {
    title: "By Train",
    desc: "Dehradun Railway Station (DDN), located 35 km from Mussoorie, is the nearest railhead. High-speed Shatabdi Express, Vande Bharat Express, and Jan Shatabdi connect Dehradun directly with New Delhi and major cities.",
  },
  {
    title: "By Air",
    desc: "Jolly Grant Airport in Dehradun (DED) is the closest airport, situated approximately 60 km from Mussoorie. It operates frequent daily direct flights from Delhi, Mumbai, Bengaluru, Hyderabad, and Ahmedabad.",
  },
];

function isRemoteOrFile(u?: string): boolean {
  if (!u || typeof u !== "string") return false;
  const s = u.trim();
  return (
    s.startsWith("http://") ||
    s.startsWith("https://") ||
    s.startsWith("/") ||
    s.startsWith("data:") ||
    /\.(png|jpg|jpeg|webp|svg|gif)$/i.test(s)
  );
}

function getSvgMarkup(val?: string): string | null {
  if (!val || typeof val !== "string") return null;
  const trimmed = val.trim();
  const svgIndex = trimmed.search(/<svg[\s>]/i);
  if (svgIndex !== -1) {
    return trimmed.slice(svgIndex);
  }
  return null;
}

function isPhotoFile(val?: string): boolean {
  if (!val || typeof val !== "string") return false;
  return /\/(by-air|by-train|by-bus|mountains|udaipur-palace|jodhpur-tab|wedding-|fiestro-)/i.test(val);
}

function renderReachIcon(
  item: ReachOption,
  getIconFallback: (title: string) => React.ReactNode
) {
  // 1. Raw inline SVG markup (from icon, iconSrc, or image)
  const rawSvg =
    getSvgMarkup(item.icon) ||
    getSvgMarkup(item.iconSrc) ||
    getSvgMarkup(item.image);

  if (rawSvg) {
    return (
      <span
        style={{
          display: "inline-flex",
          width: 24,
          height: 24,
          alignItems: "center",
          justifyContent: "center",
          color: "#ffffff",
          lineHeight: 1,
        }}
        dangerouslySetInnerHTML={{ __html: rawSvg }}
      />
    );
  }

  // 2. Bootstrap / FontAwesome / Remix icon class
  const iconClass = (item.icon || item.iconSrc || "").trim();
  if (
    iconClass &&
    (iconClass.startsWith("bi-") ||
      iconClass.startsWith("bi ") ||
      iconClass.includes("fa-") ||
      iconClass.startsWith("ri-"))
  ) {
    const fullClass = iconClass.startsWith("bi ")
      ? iconClass
      : iconClass.startsWith("bi-")
        ? `bi ${iconClass}`
        : iconClass;
    return <i className={`${fullClass} text-white`} style={{ fontSize: "22px" }} />;
  }

  // 3. Explicit icon image URL (SVG or PNG icon passed via icon, iconSrc, iconImage)
  const explicitIcon =
    (item.icon && isRemoteOrFile(item.icon) ? item.icon.trim() : null) ||
    (item.iconSrc && isRemoteOrFile(item.iconSrc) ? item.iconSrc.trim() : null) ||
    (item.iconImage && isRemoteOrFile(item.iconImage) ? item.iconImage.trim() : null);

  if (explicitIcon) {
    return (
      <img
        src={explicitIcon}
        alt={item.title || "Icon"}
        style={{
          width: "24px",
          height: "24px",
          objectFit: "contain",
          display: "block",
          filter: "brightness(0) invert(1)",
        }}
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
    );
  }

  // 4. If image / imageSrc is an SVG file URL
  const isSvgUrl = (url?: string) => Boolean(url && /\.svg($|\?)/i.test(url.trim()));
  const svgImgUrl =
    (item.imageSrc && isSvgUrl(item.imageSrc) ? item.imageSrc.trim() : null) ||
    (item.image && isSvgUrl(item.image) ? item.image.trim() : null);

  if (svgImgUrl) {
    return (
      <img
        src={svgImgUrl}
        alt={item.title || "Icon"}
        style={{ width: "24px", height: "24px", objectFit: "contain", display: "block" }}
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
    );
  }

  // 5. If item has image/imageSrc that is not a full-bleed photo
  const otherImg =
    (item.imageSrc && isRemoteOrFile(item.imageSrc) && !isPhotoFile(item.imageSrc) ? item.imageSrc.trim() : null) ||
    (item.image && isRemoteOrFile(item.image) && !isPhotoFile(item.image) ? item.image.trim() : null);

  if (otherImg) {
    return (
      <img
        src={otherImg}
        alt={item.title || "Icon"}
        style={{ width: "24px", height: "24px", objectFit: "contain", display: "block" }}
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
    );
  }

  // 6. Fallback to keyword-based clean white SVG icon
  return getIconFallback(item.title);
}

function NotchedReachCard({
  item,
  getIcon,
}: {
  item: ReachOption;
  getIcon: (title: string) => React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    if (!containerRef.current) return;
    const updateSize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setDimensions({
            width: Math.round(rect.width),
            height: Math.round(rect.height),
          });
        }
      }
    };
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const w = dimensions.width || 420;
  const h = dimensions.height || 240;
  const rCorner = 24;

  // Exact 1:1 mathematical match to reference design:
  // Starts from top edge at x = 72.85, y = 0
  // Top convex fillet: A 12 12 0 0 0 61.45 15.75
  // Concave arc around badge: A 36.25 36.25 0 0 1 15.75 61.45
  // Left convex fillet: A 12 12 0 0 0 0 72.85
  // Left edge down: L 0 (h - rCorner)
  // Bottom-left corner: A rCorner rCorner 0 0 0 rCorner h
  // Bottom edge: L (w - rCorner) h
  // Bottom-right corner: A rCorner rCorner 0 0 0 w (h - rCorner)
  // Right edge: L w rCorner
  // Top-right corner: A rCorner rCorner 0 0 0 (w - rCorner) 0
  // Top edge: L 72.85 0
  // Z
  const pathD = `M ${w - rCorner} 0 L 72.85 0 A 12 12 0 0 0 61.45 15.75 A 36.25 36.25 0 0 1 15.75 61.45 A 12 12 0 0 0 0 72.85 L 0 ${h - rCorner} A ${rCorner} ${rCorner} 0 0 0 ${rCorner} ${h} L ${w - rCorner} ${h} A ${rCorner} ${rCorner} 0 0 0 ${w} ${h - rCorner} L ${w} ${rCorner} A ${rCorner} ${rCorner} 0 0 0 ${w - rCorner} 0 Z`;

  return (
    <div className="mussoorie-reach-card-notch-container" ref={containerRef}>
      {/* SVG Background with Top-Left Deep Concave Notch Cutout */}
      <svg
        className="mussoorie-reach-card-bg-svg"
        viewBox={`0 0 ${w} ${h}`}
        style={{ opacity: dimensions.width > 0 ? 1 : 0, transition: "opacity 0.15s ease" }}
      >
        <path className="mussoorie-reach-card-path" d={pathD} />
      </svg>

      {/* Orange Circle Icon Badge sitting inside Deep Notch */}
      <div className="mussoorie-reach-badge-circle">
        {renderReachIcon(item, getIcon)}
      </div>

      {/* Card Content inside Notch Card */}
      <div className="mussoorie-reach-card-body">
        <h3 className="mussoorie-reach-card-title">{item.title}</h3>
        {item.subtitle && (
          <span
            className="mussoorie-reach-card-subtitle d-block text-muted mb-1"
            style={{ fontSize: "12px", fontWeight: 500 }}
          >
            {item.subtitle}
          </span>
        )}
        <p className="mussoorie-reach-card-desc">{item.desc}</p>
      </div>
    </div>
  );
}

export default function MussoorieHowToReachSection({
  title = "How to Reach Mussoorie for Your Wedding",
  subtitle = "One of the biggest advantages of planning a destination wedding in Mussoorie is its excellent connectivity. The city is easily accessible by air, rail, and road, allowing guests from across India and abroad to travel comfortably.",
  options = defaultOptions,
  imageSrc = "/img/mountains.png",
  imageAlt = "Mountains Cutout",
  reverseLayout = false,
  paddingClass,
  fallbackImageSrc,
}: MussoorieHowToReachSectionProps) {
  const pathname = usePathname();
  const isJodhpur = Boolean(
    pathname?.includes("destination-wedding-planner-in-jodhpur") ||
    pathname?.includes("wedding-planner-in-jodhpur") ||
    pathname?.includes("jodhpur")
  );
  const isVietnam = Boolean(
    pathname?.includes("vietnam")
  );
  const usePl80 = paddingClass
    ? paddingClass === "pl-80"
    : !isJodhpur && (reverseLayout || isVietnam);
  const [activeDot, setActiveDot] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const totalDots = options.length;

  const getIcon = (titleText: string) => {
    const t = (titleText || "").toLowerCase();
    if (t.includes("bus") || t.includes("road") || t.includes("drive") || t.includes("car")) {
      return (
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-1.1 0-2 .9-2 2v7c0 .6.4 1 1 1h2" />
          <circle cx="7.5" cy="17.5" r="2.5" />
          <circle cx="16.5" cy="17.5" r="2.5" />
          <path d="M16 10H3" />
        </svg>
      );
    }
    if (t.includes("train") || t.includes("rail") || t.includes("station")) {
      return (
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="4" y="3" width="16" height="13" rx="2" />
          <path d="M4 11h16" />
          <circle cx="8" cy="15" r="1" />
          <circle cx="16" cy="15" r="1" />
          <path d="m8 19-3 3" />
          <path d="m16 19 3 3" />
        </svg>
      );
    }
    if (
      t.includes("palace") ||
      t.includes("fort") ||
      t.includes("royal") ||
      t.includes("heritage") ||
      t.includes("castle") ||
      t.includes("mewar") ||
      t.includes("chhatri")
    ) {
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m2 4 3 12h14l3-12-6 7-4-5-4 5-6-7zm3 16h14v2H5v-2z" />
        </svg>
      );
    }
    if (
      t.includes("lake") ||
      t.includes("water") ||
      t.includes("boat") ||
      t.includes("sea") ||
      t.includes("river") ||
      t.includes("island") ||
      t.includes("mandap") ||
      t.includes("view") ||
      t.includes("scenic")
    ) {
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
          <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
          <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        </svg>
      );
    }
    if (
      t.includes("hotel") ||
      t.includes("resort") ||
      t.includes("luxury") ||
      t.includes("star") ||
      t.includes("suite")
    ) {
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
    }
    if (
      t.includes("culture") ||
      t.includes("tradition") ||
      t.includes("music") ||
      t.includes("shehnai") ||
      t.includes("folk") ||
      t.includes("dining") ||
      t.includes("thali")
    ) {
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      );
    }
    if (
      t.includes("air") ||
      t.includes("flight") ||
      t.includes("plane") ||
      t.includes("airport") ||
      t.includes("fly")
    ) {
      return (
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3.5c-.5-.5-2.5 0-4 1.5L13.5 8.5 5.3 6.7c-.5-.1-.9.1-1.2.5l-.6.8c-.2.3-.2.8.1 1.1l4.6 4.6-2.5 2.5-2.3-.6c-.3-.1-.7 0-.9.3l-.4.5c-.2.3-.1.7.2 1l2.5 2.5c.3.3.7.4 1 .2l.5-.4c.3-.2.4-.6.3-.9l-.6-2.3 2.5-2.5 4.6 4.6c.3.3.8.3 1.1.1l.8-.6c.4-.3.6-.7.5-1.2Z" />
        </svg>
      );
    }
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    );
  };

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
        const gap = 24;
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
        const gap = 24;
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
      const gap = 24;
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
      const gap = 24;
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

  return (
    <section className="mussoorie-reach-section top-bottom-space">
      <div className="container-width-1">
        {/* Section Title & Subtitle */}
        <h2 className="mussoorie-section-title">{title}</h2>
        <p className="mussoorie-section-subtitle">{subtitle}</p>

        <div className={`row align-items-center g-4 mt-2 ${reverseLayout ? "flex-lg-row-reverse" : ""}`}>
          {/* Column 1: Image */}
          <div className="col-12 col-lg-6 text-center text-lg-start">
            <div className="mussoorie-mountain-wrapper">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageSrc}
                alt={imageAlt}
                className="img-fluid mussoorie-mountain-img w-100"
                loading="eager"
                onError={(e) => {
                  const target = e.currentTarget;
                  const fallback =
                    fallbackImageSrc ||
                    (reverseLayout ? "/img/udaipur-palace.png" : "/img/mountains.png");
                  if (target.src !== fallback && !target.src.endsWith(fallback)) {
                    target.src = fallback;
                  }
                }}
              />
            </div>
          </div>

          {/* Right Column: Reach Option Slider */}
          <div className={`col-12 col-lg-6 ${usePl80 ? "pl-80" : "pr-80"}`}>
            <div className="mussoorie-reach-slider-container position-relative m-0">
              <div
                className="mussoorie-reach-slider"
                ref={sliderRef}
                onScroll={handleScroll}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={endDrag}
                onMouseLeave={endDrag}
                onClickCapture={handleClickCapture}
              >
                {options.map((item, idx) => (
                  <div key={idx} className="mussoorie-reach-card-col">
                    <NotchedReachCard item={item} getIcon={getIcon} />
                  </div>
                ))}
              </div>

              {/* Pagination Dots */}
              <div className={`why-fiestro-dots ${usePl80 ? "justify-content-start ms-2" : "justify-content-end me-3"} mt-4`}>
                {Array.from({ length: totalDots }).map((_, dotIdx) => (
                  <span
                    key={dotIdx}
                    className={`why-fiestro-dot ${activeDot === dotIdx ? "active" : ""}`}
                    onClick={() => handleDotClick(dotIdx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
