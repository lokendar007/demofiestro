"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

export interface JodhpurTabItem {
  title: string;
  desc: string;
  imageSrc?: string;
  image?: string;
  icon?: string;
  subtitle?: string;
}

export interface JodhpurWhyChooseSectionProps {
  title?: string;
  subtitle?: string;
  items?: JodhpurTabItem[];
  options?: JodhpurTabItem[];
  imageSrc?: string;
  sideImage?: string;
  sideGraphic?: string;
  imageAlt?: string;
  isUAE?: boolean;
  variant?: "default" | "uae";
  cardFirstOnMobile?: boolean;
  tabsFirstOnMobile?: boolean;
  reverseLayout?: boolean;
  containerClass?: string;
}

const defaultJodhpurTitle = "Why Choose Jodhpur for a Destination Wedding?";
const defaultJodhpurSubtitle =
  "Known as the 'Blue City' and the 'Sun City', Jodhpur offers imperial grandeur, majestic fort vistas, 5-star palace venues, and authentic Marwari hospitality for an unforgettable royal destination wedding.";

const defaultItems: JodhpurTabItem[] = [
  {
    title: "Blue City & Desert Backdrops",
    desc: "Surrounded by the majestic Mehrangarh Fort, blue-painted streets, and the golden landscapes of Rajasthan, Jodhpur provides breathtaking settings for wedding ceremonies, receptions, and unforgettable pre-wedding celebrations.",
    imageSrc: "/img/jodhpur-tab-1.png",
  },
  {
    title: "Imperial Palaces & Heritage Estates",
    desc: "Host lavish nuptials at world-famous heritage palaces offering imperial grandeur, vast courtyard mandaps, royal ballrooms, and opulent suites for an unforgettable royal experience.",
    imageSrc: "/img/jaisalmer-killa.png",
  },
  {
    title: "Authentic Marwari Royalty & Culture",
    desc: "Delight your wedding guests with royal Marwari feasts, gourmet traditional thalis, acoustic folk music, live Shehnai performances, and royal Ghoomar dancers.",
    imageSrc: "/img/mussorie-img-anout-card.png",
  },
  {
    title: "Regal Hospitality & Starlit Sangeet Evenings",
    desc: "Experience grand traditional welcomes with live Manganiyar folk music, royal procession entries, and lavish sangeet celebrations under the starlit Mehrangarh night sky.",
    imageSrc: "/img/jodhpur-tab-1.png",
  },
];

const uaeDefaultTitle = "Why Choose UAE for Your Destination Wedding?";
const uaeDefaultSubtitle =
  "Known for its ultra-luxury beachfront resorts, futuristic skylines, opulent royal palaces, and warm Arabian hospitality, UAE provides an extraordinary backdrop for a magical and unforgettable destination wedding.";

const uaeDefaultItems: JodhpurTabItem[] = [
  {
    title: "Ultra-Luxury 5-Star Resorts & Palaces",
    desc: "Home to world-famous iconic venues like Atlantis The Palm, Emirates Palace Mandarin Oriental, and Ritz-Carlton, offering regal grandeur for lavish multi-day wedding celebrations.",
    imageSrc: "/img/burj-al-arab-tab.png",
  },
  {
    title: "Iconic Beachfront & Skyline Backdrops",
    desc: "Breathtaking wedding venues along the pristine Arabian Gulf shores paired with spectacular futuristic city skylines and sunset backdrops.",
    imageSrc: "/img/burj-al-arab-tab.png",
  },
  {
    title: "Royal Arabian Desert Dune Ceremonies",
    desc: "Magical golden desert wedding mandaps, starlit sangeet galas, and authentic Bedouin-style luxury experiences surrounded by rolling dunes.",
    imageSrc: "/img/burj-al-arab-tab.png",
  },
  {
    title: "World-Class Hospitality & Nightlife",
    desc: "Treat your guests to Michelin-starred dining, private yacht after-parties, and unmatched international hospitality across Dubai and Abu Dhabi.",
    imageSrc: "/img/burj-al-arab-tab.png",
  },
];

export default function JodhpurWhyChooseSection({
  title,
  subtitle,
  items,
  options,
  imageSrc,
  sideImage,
  sideGraphic,
  imageAlt,
  isUAE: propIsUAE,
  variant,
  cardFirstOnMobile = false,
  tabsFirstOnMobile,
  reverseLayout = false,
  containerClass,
}: JodhpurWhyChooseSectionProps) {
  const isCardFirst = Boolean(cardFirstOnMobile || tabsFirstOnMobile);
  const pathname = usePathname();
  const isUAE = Boolean(propIsUAE || variant === "uae" || pathname?.includes("/destination-wedding-in-uae"));
  const isIndonesia = Boolean(pathname?.includes("destination-wedding-in-indonesia"));
  const isRishikesh = Boolean(pathname?.includes("destination-wedding-planner-in-rishikesh"));
  const sectionContainerClass = containerClass || (isRishikesh ? "container-width" : "container-width-1");

  const effectiveTitle = title ?? (isUAE ? uaeDefaultTitle : defaultJodhpurTitle);
  const effectiveSubtitle = subtitle ?? (isUAE ? uaeDefaultSubtitle : defaultJodhpurSubtitle);
  const effectiveItems = items ?? options ?? (isUAE ? uaeDefaultItems : defaultItems);

  // Helper: check if string is a valid image URL/path
  const isImageUrl = (val?: string): boolean => {
    if (!val || typeof val !== "string") return false;
    const s = val.trim();
    return (
      s.startsWith("http://") ||
      s.startsWith("https://") ||
      s.startsWith("/") ||
      s.startsWith("data:") ||
      /\.(png|jpg|jpeg|webp|svg|gif)$/i.test(s)
    );
  };

  const isPhotoUrl = (url?: string): boolean => {
    if (!url || typeof url !== "string") return false;
    const lower = url.toLowerCase().trim();
    if (lower.endsWith(".svg") || lower.includes(".svg")) return false;
    return isImageUrl(url);
  };

  // Main persistent section image (does not change when card hovered or clicked)
  const defaultFallbackImage = isUAE ? "/img/burj-al-arab-tab.png" : "/img/jodhpur-tab-1.png";

  const explicitImage =
    (imageSrc && isImageUrl(imageSrc) ? imageSrc : null) ||
    (sideImage && isImageUrl(sideImage) ? sideImage : null) ||
    (sideGraphic && isImageUrl(sideGraphic) ? sideGraphic : null);

  const itemPhoto = effectiveItems.find((it) => isPhotoUrl(it.imageSrc))?.imageSrc;
  const sectionImage = explicitImage || itemPhoto || defaultFallbackImage;
  const sectionImageAlt = imageAlt || effectiveTitle;

  const [activeCard, setActiveCard] = useState<number>(0);
  const [activeDot, setActiveDot] = useState<number>(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const hasMoreThanFour = effectiveItems.length > 4;
  // If > 4 items: exactly 2 dots for 5 items, 3 dots for 6 items, etc.
  const totalDots = hasMoreThanFour ? Math.max(2, effectiveItems.length - 3) : 0;

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, effectiveItems.length);
  }, [effectiveItems.length]);

  const handleDotClick = (dotIdx: number) => {
    setActiveDot(dotIdx);
    const container = scrollContainerRef.current;
    if (!container || totalDots <= 1) return;
    const maxScroll = container.scrollHeight - container.clientHeight;
    if (maxScroll <= 0) return;

    const targetScrollTop = (dotIdx / (totalDots - 1)) * maxScroll;
    container.scrollTo({
      top: targetScrollTop,
      behavior: "smooth",
    });

    if (dotIdx === 0) {
      setActiveCard(0);
    } else if (dotIdx === totalDots - 1) {
      setActiveCard(effectiveItems.length - 1);
    } else {
      const targetCardIdx = Math.min(
        effectiveItems.length - 1,
        Math.round((dotIdx / (totalDots - 1)) * (effectiveItems.length - 1))
      );
      setActiveCard(targetCardIdx);
    }
  };

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container || totalDots <= 1) return;
    const maxScroll = container.scrollHeight - container.clientHeight;
    if (maxScroll > 0) {
      const progress = container.scrollTop / maxScroll;
      const currentDot = Math.round(progress * (totalDots - 1));
      const clampedDot = Math.max(0, Math.min(currentDot, totalDots - 1));
      if (clampedDot !== activeDot) {
        setActiveDot(clampedDot);
      }
    }
  };

  const isDownRef = useRef(false);
  const startYRef = useRef(0);
  const scrollTopRef = useRef(0);
  const isDraggingRef = useRef(false);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !scrollContainerRef.current) return;
    isDownRef.current = true;
    isDraggingRef.current = false;
    startYRef.current = e.pageY - scrollContainerRef.current.offsetTop;
    scrollTopRef.current = scrollContainerRef.current.scrollTop;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDownRef.current || !scrollContainerRef.current) return;
    const y = e.pageY - scrollContainerRef.current.offsetTop;
    const walk = y - startYRef.current;
    if (Math.abs(walk) > 5) {
      isDraggingRef.current = true;
    }
    scrollContainerRef.current.scrollTop = scrollTopRef.current - walk;
  };

  const endDrag = () => {
    if (!isDownRef.current) return;
    isDownRef.current = false;
    setTimeout(() => {
      isDraggingRef.current = false;
    }, 50);
  };

  const handleClickCapture = (e: React.MouseEvent) => {
    if (isDraggingRef.current) {
      e.stopPropagation();
      e.preventDefault();
    }
  };

  const handleCardInteraction = (idx: number) => {
    if (isDraggingRef.current) return;
    setActiveCard(idx);
    if (totalDots > 1) {
      const mappedDot = idx >= 4 ? totalDots - 1 : 0;
      if (mappedDot !== activeDot) {
        setActiveDot(mappedDot);
      }
    }
  };

  const getIcon = (idx: number, isActive: boolean) => {
    const strokeColor = isActive ? "#ffffff" : "#232323";
    if (isUAE) {
      const uaeIcons = [
        // 1. Hotel / Venue / Skyscraper
        <svg key="uae-0" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.3s ease" }}>
          <path d="M3 21h18" />
          <path d="M5 21V10l5-3 5 3v11" />
          <path d="M15 13h5v8" />
          <path d="M8 15h3v6H8z" />
          <path d="M16 16h2" />
        </svg>,
        // 2. Beachfront / Coastline / Waterfront
        <svg key="uae-1" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.3s ease" }}>
          <path d="M2 18c3-1.5 6-1.5 9 0s6 1.5 9 0" />
          <path d="M2 21c3-1.5 6-1.5 9 0s6 1.5 9 0" />
          <circle cx="12" cy="7" r="4" />
          <path d="M12 1v2M12 11v2M6.3 3.3l1.4 1.4M16.3 13.3l1.4 1.4M1 7h2M21 7h2M3.3 13.7l1.4-1.4M13.3 3.7l1.4-1.4" />
        </svg>,
        // 3. Airport / Direct International Flights
        <svg key="uae-2" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.3s ease" }}>
          <path d="m17.8 19.2-1.8-8.2 3.5-3.5c1.5-1.5 2-3.5.5-5s-3.5-1-5 .5L11.5 6.5 3.3 4.7c-.5-.1-.9.1-1.1.5-.2.5-.1 1 .3 1.3l5.5 4.5-2.5 2.5-2.2-.6c-.4-.1-.8.1-1 .4-.2.4-.1.8.2 1.1l2.5 2.5 2.5 2.5c.3.3.7.4 1.1.2.3-.2.5-.6.4-1l-.6-2.2 2.5-2.5 4.5 5.5c.3.4.8.5 1.3.3.4-.2.6-.6.5-1.1z" />
        </svg>,
        // 4. Arabian Desert Dunes / Palace / Royal Mandap
        <svg key="uae-3" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.3s ease" }}>
          <path d="M12 3c-1.5 3-4.5 5-7 5v12h14V8c-2.5 0-5.5-2-7-5z" />
          <path d="M9 20v-5a3 3 0 0 1 6 0v5" />
          <path d="M12 2v2" />
        </svg>,
        // 5. World-Class Hospitality & Celebration / Sparkles
        <svg key="uae-4" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.3s ease" }}>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>,
      ];
      return uaeIcons[idx % uaeIcons.length];
    }
    const icons = [
      <svg key="0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.3s ease" }}>
        <path d="M4 21V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4h5a2 2 0 0 1 2 2v9" />
        <path d="M9 8h2" />
        <path d="M14 21v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4" />
      </svg>,
      <svg key="1" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.3s ease" }}>
        <path d="m2 4 3 12h14l3-12-6 7-4-5-4 5-6-7z" />
        <path d="M5 20h14" />
      </svg>,
      <svg key="2" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.3s ease" }}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>,
      <svg key="3" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.3s ease" }}>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>,
    ];
    return icons[idx % icons.length];
  };

  const getSvgMarkup = (val?: string): string | null => {
    if (!val || typeof val !== "string") return null;
    const trimmed = val.trim();
    const svgIndex = trimmed.search(/<svg[\s>]/i);
    if (svgIndex !== -1) {
      return trimmed.slice(svgIndex);
    }
    return null;
  };

  const isRemoteOrFile = (u?: string): boolean => {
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

  const isIconLikeFile = (val?: string): boolean => {
    if (!val || typeof val !== "string") return false;
    const lower = val.toLowerCase().trim();
    if (lower.endsWith(".svg") || lower.includes(".svg")) return true;
    if (lower.includes("icon") || lower.includes("glyph") || lower.includes("symbol") || lower.includes("badge")) return true;
    return false;
  };

  const renderIcon = (item: JodhpurTabItem, idx: number, isActive: boolean) => {
    // 1. Raw inline SVG markup
    const rawSvg = getSvgMarkup(item.icon) || getSvgMarkup(item.image);
    if (rawSvg) {
      return (
        <span
          style={{
            display: "inline-flex",
            width: 22,
            height: 22,
            alignItems: "center",
            justifyContent: "center",
            color: isActive ? "#ffffff" : "#232323",
            transition: "color 0.3s ease",
          }}
          dangerouslySetInnerHTML={{ __html: rawSvg }}
        />
      );
    }

    // 2. Icon class (Bootstrap / FontAwesome / Remix)
    const iconClass = (item.icon || "").trim();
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
      return (
        <i
          className={fullClass}
          style={{
            fontSize: "20px",
            color: isActive ? "#ffffff" : "#232323",
            transition: "color 0.3s ease",
          }}
        />
      );
    }

    // 3. Explicit icon image / SVG file URL
    const explicitIconUrl =
      (item.icon && isRemoteOrFile(item.icon) ? item.icon.trim() : null) ||
      (item.image && isRemoteOrFile(item.image) && isIconLikeFile(item.image) ? item.image.trim() : null);

    if (explicitIconUrl) {
      return (
        <img
          src={explicitIconUrl}
          alt={item.title || "Icon"}
          style={{
            width: "24px",
            height: "24px",
            objectFit: "contain",
            filter: isActive ? "brightness(0) invert(1)" : "brightness(0)",
            transition: "filter 0.3s ease",
          }}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      );
    }

    // 4. Default keyword / themed icon
    return getIcon(idx, isActive);
  };

  // If on UAE page, use the specific UAE layout matching Image 2 & 3
  if (isUAE) {
    return (
      <section className="jodhpur-why-choose-section uae-why-choose-section top-bottom-space">
        <div className="container-width-1">
          {/* Section Heading & Subtitle */}
          <h2 className="jodhpur-section-title text-center">{effectiveTitle}</h2>
          <p className="jodhpur-section-subtitle text-center">{effectiveSubtitle}</p>

          <div className={`row align-items-center g-4 mt-3 ${reverseLayout ? "flex-lg-row-reverse" : ""}`}>
            {/* Tabs List Column */}
            <div className={`col-12 col-lg-6 ${isCardFirst ? "order-1" : "order-2"} order-lg-2 uae-tabs-col pr-80`}>
              <div className="d-flex flex-row align-items-center position-relative w-100">
                {/* Vertical Dots on Left (only when > 4 items) */}
                {hasMoreThanFour && (
                  <div className="jodhpur-vertical-dots-wrapper me-3">
                    <div className="jodhpur-vertical-dots">
                      {Array.from({ length: totalDots }).map((_, dotIdx) => (
                        <button
                          key={dotIdx}
                          type="button"
                          className={`jodhpur-vertical-dot ${activeDot === dotIdx ? "active" : ""}`}
                          onClick={() => handleDotClick(dotIdx)}
                          aria-label={`Go to item ${dotIdx + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Vertical scroll container */}
                <div
                  ref={scrollContainerRef}
                  onScroll={hasMoreThanFour ? handleScroll : undefined}
                  onMouseDown={hasMoreThanFour ? handleMouseDown : undefined}
                  onMouseMove={hasMoreThanFour ? handleMouseMove : undefined}
                  onMouseUp={hasMoreThanFour ? endDrag : undefined}
                  onMouseLeave={hasMoreThanFour ? endDrag : undefined}
                  onClickCapture={hasMoreThanFour ? handleClickCapture : undefined}
                  className={`jodhpur-cards-scroll-container flex-grow-1 d-flex flex-column gap-3 ${hasMoreThanFour ? "has-scroll" : ""}`}
                >
                  {effectiveItems.map((item, idx) => {
                    const isActive = activeCard === idx;
                    return (
                      <div
                        key={idx}
                        ref={(el) => {
                          cardRefs.current[idx] = el;
                        }}
                        className={`uae-why-choose-card ${isActive ? "active-tab" : ""}`}
                        onMouseEnter={() => handleCardInteraction(idx)}
                        onClick={() => handleCardInteraction(idx)}
                      >
                        <div className="uae-why-icon-box">
                          {renderIcon(item, idx, isActive)}
                        </div>
                        <div className="uae-why-card-content">
                          <h3 className="uae-why-card-title">{item.title}</h3>
                          <p className="uae-why-card-desc">{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Persistent Image Column */}
            <div className={`col-12 col-lg-6 text-center ${isCardFirst ? "order-2" : "order-1"} order-lg-1 uae-img-col`}>
              <div className="uae-why-img-wrapper">
                <Image
                  src={sectionImage}
                  alt={sectionImageAlt}
                  width={500}
                  height={650}
                  unoptimized
                  className="img-fluid uae-why-img w-100"
                  priority
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = defaultFallbackImage;
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Jodhpur & standard design for all other pages
  return (
    <section className="jodhpur-why-choose-section top-bottom-space">
      <div className={sectionContainerClass}>
        {/* Section Heading & Subtitle */}
        <h2 className="jodhpur-section-title text-center">{effectiveTitle}</h2>
        <p className="jodhpur-section-subtitle text-center">{effectiveSubtitle}</p>

        <div className={`row align-items-center g-4 mt-3 ${reverseLayout ? "flex-lg-row-reverse" : ""}`}>
          {/* Tabs Column */}
          <div className={`col-12 col-lg-6 ${isCardFirst ? "order-1" : "order-2"} order-lg-2 jodhpur-tabs-col ${isIndonesia ? "pr-80" : "ps-lg-4"}`}>
            <div className="d-flex flex-row align-items-center position-relative w-100">
              {/* Vertical Dots on Left (only when > 4 items) */}
              {hasMoreThanFour && (
                <div className="jodhpur-vertical-dots-wrapper me-3">
                  <div className="jodhpur-vertical-dots">
                    {Array.from({ length: totalDots }).map((_, dotIdx) => (
                      <button
                        key={dotIdx}
                        type="button"
                        className={`jodhpur-vertical-dot ${activeDot === dotIdx ? "active" : ""}`}
                        onClick={() => handleDotClick(dotIdx)}
                        aria-label={`Go to item ${dotIdx + 1}`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Vertical scroll container */}
              <div
                ref={scrollContainerRef}
                onScroll={hasMoreThanFour ? handleScroll : undefined}
                onMouseDown={hasMoreThanFour ? handleMouseDown : undefined}
                onMouseMove={hasMoreThanFour ? handleMouseMove : undefined}
                onMouseUp={hasMoreThanFour ? endDrag : undefined}
                onMouseLeave={hasMoreThanFour ? endDrag : undefined}
                onClickCapture={hasMoreThanFour ? handleClickCapture : undefined}
                className={`jodhpur-cards-scroll-container flex-grow-1 d-flex flex-column gap-3 ${hasMoreThanFour ? "has-scroll" : ""}`}
              >
                {effectiveItems.map((item, idx) => {
                  const isActive = activeCard === idx;
                  return (
                    <div
                      key={idx}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      className={`jodhpur-tab-card ${isActive ? "active-tab" : ""}`}
                      onMouseEnter={() => handleCardInteraction(idx)}
                      onClick={() => handleCardInteraction(idx)}
                    >
                      {/* Header Row: Left Icon Badge + Right Title */}
                      <div className="jodhpur-tab-card-header">
                        <div className="jodhpur-tab-icon-box">
                          {renderIcon(item, idx, isActive)}
                        </div>
                        <h3 className="jodhpur-tab-card-title">{item.title}</h3>
                      </div>

                      {/* Paragraph spanning full width below both */}
                      <p className="jodhpur-tab-card-desc">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Persistent Image Column */}
          <div className={`col-12 col-lg-6 text-center ${isCardFirst ? "order-2" : "order-1"} order-lg-1 pe-lg-4`}>
            <div className="jodhpur-tab-img-wrapper">
              <Image
                src={sectionImage}
                alt={sectionImageAlt}
                width={700}
                height={600}
                unoptimized
                className="img-fluid jodhpur-tab-img"
                priority
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = defaultFallbackImage;
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
