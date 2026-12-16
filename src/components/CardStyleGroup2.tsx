"use client";

import { useRef, useState } from "react";

export interface CardGroup2Item {
  title: string;
  desc: string;
  subtitle?: string;
  icon?: string;
  image?: string;
  iconSrc?: string;
  iconImage?: string;
}

export interface CardStyleGroup2Props {
  title?: string;
  subtitle?: string;
  items?: CardGroup2Item[];
  showBanner?: boolean;
  bannerImg?: string;
}

const defaultItems: CardGroup2Item[] = [
  {
    title: "Lakefront Palace Venues",
    desc: "Host iconic royal weddings at world-famous lake palaces, island resorts, and historic palace courtyards along Lake Pichola and Fateh Sagar Lake.",
  },
  {
    title: "Heritage Mewari Hospitality",
    desc: "Experience authentic royal Marwari & Mewari hospitality, traditional royal thali dining, live shehnai performances, and bespoke guest management.",
  },
  {
    title: "5-Star Luxury Resorts",
    desc: "Choose from world-renowned 5-star luxury heritage hotels offering royal courtyards, grand ballrooms, lakeside lawns, and opulent royal suites.",
  },
  {
    title: "Boat Mandap Ceremonies",
    desc: "Arrive in grand royal style with floral-decorated lake boats, floating mandaps, and glowing sunset water reflections for a magical wedding experience.",
  },
  {
    title: "Ideal Winter Climate",
    desc: "Enjoy pleasant sunny afternoons and cool breezy lakefront nights from October through March, perfect for outdoor sangeets and cocktail receptions.",
  },
  {
    title: "Seamless Flight Connectivity",
    desc: "Conveniently accessible via Maharana Pratap Airport (UDR) in Dabok with direct daily flights from Delhi, Mumbai, Bengaluru, and Jaipur.",
  },
];

export default function CardStyleGroup2({
  title = "Why Choose Udaipur for a Destination Wedding?",
  subtitle = "Known as the 'City of Lakes' and the 'Venice of the East', Udaipur is one of the world's most romantic wedding destinations. Majestic lake palaces, historic Mewari architecture, glowing sunset waters, and royal hospitality create an enchanting fairytale setting for your dream destination wedding.",
  items = defaultItems,
  showBanner = true,
  bannerImg = "/img/udaipur-forest-img.png",
}: CardStyleGroup2Props) {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [activeDot, setActiveDot] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const isRemoteOrFile = (u?: string) => {
    if (!u || typeof u !== "string") return false;
    const s = u.trim();
    return (
      s.startsWith("http://") ||
      s.startsWith("https://") ||
      s.startsWith("/") ||
      s.startsWith("data:") ||
      /\.(png|jpg|jpeg|webp|svg|gif)$/i.test(s)
    );
  };

  const renderIcon = (item: CardGroup2Item, idx: number) => {
    // 1. Raw inline SVG markup
    const rawCandidates = [item.icon, item.iconSrc, item.iconImage, item.image];
    for (const raw of rawCandidates) {
      if (typeof raw === "string" && raw.trim()) {
        const str = raw.trim();
        const svgIndex = str.search(/<svg[\s>]/i);
        if (svgIndex !== -1) {
          const cleanSvg = str
            .slice(svgIndex)
            .replace(/fill="(?!none)[^"]*"/gi, 'fill="#ffffff"')
            .replace(/stroke="(?!none)[^"]*"/gi, 'stroke="#ffffff"');
          return (
            <span
              style={{
                display: "inline-flex",
                width: 26,
                height: 26,
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
              }}
              dangerouslySetInnerHTML={{ __html: cleanSvg }}
            />
          );
        }
      }
    }

    // Helper to get fallback SVG by transport keyword from reference design
    const getKeywordSvg = () => {
      const t = (item.title || "").toLowerCase();
      const k = (item.icon || item.image || item.iconSrc || item.iconImage || "").toLowerCase();
      const d = (item.desc || "").toLowerCase();

      if (
        t.includes("bus") ||
        t.includes("road") ||
        t.includes("drive") ||
        k.includes("bus") ||
        d.includes("bus") ||
        d.includes("coaches")
      ) {
        return (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="13" rx="3" />
            <path d="M3 10h18" />
            <circle cx="7" cy="14" r="1.5" fill="#ffffff" />
            <circle cx="17" cy="14" r="1.5" fill="#ffffff" />
            <path d="M6 17v2" />
            <path d="M18 17v2" />
          </svg>
        );
      }
      if (
        t.includes("train") ||
        t.includes("rail") ||
        k.includes("train") ||
        d.includes("train") ||
        d.includes("railway")
      ) {
        return (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="3" width="16" height="13" rx="2" />
            <path d="M4 10h16" />
            <circle cx="8" cy="13.5" r="1" fill="#ffffff" />
            <circle cx="16" cy="13.5" r="1" fill="#ffffff" />
            <path d="m7 19-2 2" />
            <path d="m17 19 2 2" />
          </svg>
        );
      }
      if (
        t.includes("air") ||
        t.includes("flight") ||
        t.includes("plane") ||
        k.includes("air") ||
        k.includes("plane") ||
        d.includes("airport") ||
        d.includes("flight")
      ) {
        return (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="#ffffff">
            <path d="M22 16.5v-2.3l-8.5-5.3V3.5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v5.4L2 14.2v2.3l8.5-2.6V19.5l-2.2 1.6V23l3.7-1 3.7 1v-1.9l-2.2-1.6v-5.6l8.5 2.6z" transform="rotate(45 12 12)" />
          </svg>
        );
      }
      return null;
    };

    // 2. Check if item has a direct uploaded image/SVG URL (e.g. from S3 or local uploads)
    const urlCandidates = [
      item.iconImage && isRemoteOrFile(item.iconImage) ? item.iconImage.trim() : null,
      item.icon && isRemoteOrFile(item.icon) ? item.icon.trim() : null,
      item.iconSrc && isRemoteOrFile(item.iconSrc) ? item.iconSrc.trim() : null,
      item.image && isRemoteOrFile(item.image) ? item.image.trim() : null,
    ].filter(Boolean) as string[];

    // Check if any candidate is an explicit SVG file
    const svgFile = urlCandidates.find((u) => u.toLowerCase().includes(".svg") || u.toLowerCase().includes("image/svg+xml"));
    if (svgFile) {
      return (
        <img
          src={svgFile}
          alt={item.title || "Feature Icon"}
          className="w-full h-full object-contain"
          style={{ width: "26px", height: "26px", display: "block", filter: "brightness(0) invert(1)" }}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      );
    }

    // Check if an explicit icon file was uploaded (exclude generic large gallery/background photos)
    const iconFile = urlCandidates.find(
      (u) =>
        !u.includes("wedding-gallery-") &&
        !u.includes("fiestro-destination-") &&
        !u.includes("mountains") &&
        !u.includes("udaipur-") &&
        !u.includes("beach-img") &&
        !u.includes("/by-air.png") &&
        !u.includes("/by-train.png") &&
        !u.includes("/by-bus.png")
    );
    if (iconFile) {
      return (
        <img
          src={iconFile}
          alt={item.title || "Feature Icon"}
          className="w-full h-full object-contain"
          style={{ width: "26px", height: "26px", display: "block", filter: "brightness(0) invert(1)" }}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      );
    }

    // 3. Fallback to reference design transport vector SVGs (By Bus, By Train, By Air)
    const kwSvg = getKeywordSvg();
    if (kwSvg) return kwSvg;

    // 4. Check Bootstrap / icon class (e.g. bi-stars, fa-heart)
    const rawClass = (item.icon || item.iconSrc || "").trim();
    if (
      rawClass &&
      (rawClass.startsWith("bi-") ||
        rawClass.startsWith("bi ") ||
        rawClass.includes("fa-") ||
        rawClass.startsWith("ri-"))
    ) {
      const fullClass = rawClass.startsWith("bi ")
        ? rawClass
        : rawClass.startsWith("bi-")
          ? `bi ${rawClass}`
          : rawClass;
      return <i className={`${fullClass} text-white`} style={{ fontSize: "24px" }} />;
    }

    const icons = [
      <svg key="0" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-1.1 0-2 .9-2 2v7c0 .6.4 1 1 1h2" /><circle cx="7.5" cy="17.5" r="2.5" /><circle cx="16.5" cy="17.5" r="2.5" /><path d="M16 10H3" /></svg>,
      <svg key="1" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="3" width="16" height="13" rx="2" /><path d="M4 11h16" /><circle cx="8" cy="15" r="1" /><circle cx="16" cy="15" r="1" /><path d="m8 19-3 3" /><path d="m16 19 3 3" /></svg>,
      <svg key="2" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3.5c-.5-.5-2.5 0-4 1.5L13.5 8.5 5.3 6.7c-.5-.1-.9.1-1.2.5l-.6.8c-.2.3-.2.8.1 1.1l4.6 4.6-2.5 2.5-2.3-.6c-.3-.1-.7 0-.9.3l-.4.5c-.2.3-.1.7.2 1l2.5 2.5c.3.3.7.4 1 .2l.5-.4c.3-.2.4-.6.3-.9l-.6-2.3 2.5-2.5 4.6 4.6c.3.3.8.3 1.1.1l.8-.6c.4-.3.6-.7.5-1.2Z" /></svg>,
      <svg key="3" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-5-4 5-6-7zm3 16h14v2H5v-2z" /></svg>,
      <svg key="4" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>,
      <svg key="5" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
    ];
    return icons[idx % icons.length];
  };

  const handleDotClick = (dotIndex: number) => {
    setActiveDot(dotIndex);
    if (sliderRef.current) {
      const container = sliderRef.current;
      const targetCard = container.children[dotIndex] as HTMLElement;
      if (targetCard) {
        container.scrollTo({
          left: targetCard.offsetLeft - container.offsetLeft,
          behavior: "smooth",
        });
      } else {
        const firstCard = container.children[0] as HTMLElement;
        if (firstCard) {
          const gap = 20;
          const cardStep = firstCard.offsetWidth + gap;
          container.scrollTo({
            left: dotIndex * cardStep,
            behavior: "smooth",
          });
        }
      }
    }
  };

  const handleScroll = () => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const children = Array.from(container.children) as HTMLElement[];
      if (children.length > 0) {
        const scrollLeft = container.scrollLeft;
        let closestIdx = 0;
        let minDiff = Infinity;
        children.forEach((child, idx) => {
          const diff = Math.abs(child.offsetLeft - container.offsetLeft - scrollLeft);
          if (diff < minDiff) {
            minDiff = diff;
            closestIdx = idx;
          }
        });
        setActiveDot(closestIdx);
      }
    }
  };

  return (
    <section className="card-group2-section top-bottom-space">
      <div className="container-width">
        {/* Title & Subtitle */}
        <h2 className="mussoorie-section-title">{title}</h2>
        <p className="mussoorie-section-subtitle">{subtitle}</p>

        {/* 3-Column Card Slider */}
        <div
          className="card-group2-slider mt-4"
          ref={sliderRef}
          onScroll={handleScroll}
        >
          {items.map((item, idx) => (
            <div key={idx} className="card-group2-col">
              <div
                className={`card-group2-item ${activeCard === idx ? "active" : ""}`}
                onMouseEnter={() => setActiveCard(idx)}
                onMouseLeave={() => setActiveCard(null)}
                onClick={() => {
                  setActiveCard(activeCard === idx ? null : idx);
                  handleDotClick(idx);
                }}
              >
                {/* Header Row: Square 52x52 Gradient Icon + 20px SemiBold Title */}
                <div className="d-flex align-items-center mb-3">
                  <div className="card-group2-icon-box">
                    {renderIcon(item, idx)}
                  </div>
                  <div className="ms-3 flex-grow-1 overflow-hidden">
                    <h3 className="card-group2-title mb-0">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <span
                        className="card-group2-subtitle d-block text-muted mt-1"
                        style={{ fontSize: "12px", fontWeight: 500 }}
                      >
                        {item.subtitle}
                      </span>
                    )}
                  </div>
                </div>

                {/* Body Text: 12px Regular #4E5152 */}
                <p className="card-group2-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots: Hidden on Web / Desktop, 1 dot per card on Mobile */}
        {items.length > 1 && (
          <div className="why-fiestro-dots card-group2-pagination d-flex d-md-none justify-content-center mt-4">
            {items.map((_, dotIdx) => (
              <span
                key={dotIdx}
                className={`why-fiestro-dot card-group2-dot ${activeDot === dotIdx ? "active" : ""}`}
                onClick={() => handleDotClick(dotIdx)}
                title={`Card ${dotIdx + 1}`}
                role="button"
                aria-label={`Go to card ${dotIdx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Bottom Landscape Banner */}
      {showBanner && bannerImg && (
        <div className="container-fluid px-0 mt-5 pt-3">
          <div className="why-fiestro-banner-wrapper">
            {/* Standard img tag avoids Next.js Image optimizer 400 errors for external S3 URLs */}
            <img
              src={bannerImg}
              alt={title || "Landscape Banner"}
              className="why-fiestro-banner-img w-100"
              style={{
                width: "100%",
                height: "auto",
                // maxHeight: "450px",
                objectFit: "cover",
                display: "block",
              }}
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.src.endsWith("/img/udaipur-forest-img.png")) {
                  target.src = "/img/udaipur-forest-img.png";
                }
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
