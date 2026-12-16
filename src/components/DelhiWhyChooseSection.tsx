"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";

export interface DelhiFeatureItem {
  title: string;
  desc: string;
  image?: string;
  icon?: string;
  iconImage?: string;
  iconSrc?: string;
}

export interface DelhiWhyChooseSectionProps {
  title?: string;
  subtitle?: string;
  features?: DelhiFeatureItem[];
  imageSrc?: string;
  imageAlt?: string;
}

const defaultFeatures: DelhiFeatureItem[] = [
  {
    title: "Iconic Hotels & Grand Banquets",
    desc: "Delhi is home to world-renowned luxury hotels, premium banquets, and exclusive event venues that combine sophisticated interiors, exceptional hospitality, and world-class amenities for unforgettable wedding celebrations.",
  },
  {
    title: "Unmatched Global & Domestic Connectivity",
    desc: "Indira Gandhi International Airport (DEL) offers direct nonstop flights from every major domestic city and global capital for effortless guest arrival.",
  },
  {
    title: "Gourmet Culinary Feasts & Artisan Talent",
    desc: "Delight your wedding guests with world-class gourmet catering, authentic Mughlai & Punjabi royal feasts, and India's finest celebrity wedding designers.",
  },
  {
    title: "Bespoke Farmhouses & Heritage Estates",
    desc: "Host grand celebrations at sprawling Chattarpur farmhouses, imperial heritage courtyards, and lush outdoor wedding lawns.",
  },
];

export default function DelhiWhyChooseSection({
  title = "Why Choose Delhi for a Destination Wedding?",
  subtitle = "As India's capital city, Delhi NCR combines cosmopolitan luxury, historic Mughal architecture, world-class 5-star hotels, sprawling farmhouses, and unmatched global connectivity for a majestic wedding celebration.",
  features = defaultFeatures,
  imageSrc = "/img/delhi-gate.png",
  imageAlt = "India Gate Delhi Destination Wedding",
}: DelhiWhyChooseSectionProps) {
  const [activeCard, setActiveCard] = useState<number>(0);
  const [isMobileView, setIsMobileView] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobileView(window.innerWidth <= 991);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const visibleCards = isMobileView ? 1 : 2;
  const totalDots = Math.max(1, features.length - visibleCards + 1);

  const getIcon = (idx: number) => {
    const icons = [
      <svg key="0" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" /><path d="M3 21h18" /><path d="M9 7h1" /><path d="M9 11h1" /><path d="M9 15h1" /><path d="M14 7h1" /><path d="M14 11h1" /><path d="M14 15h1" /></svg>,
      <svg key="1" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3.5c-.5-.5-2.5 0-4 1.5L13.5 8.5 5.3 6.7c-.5-.1-.9.1-1.2.5l-.6.8c-.2.3-.2.8.1 1.1l4.6 4.6-2.5 2.5-2.3-.6c-.3-.1-.7 0-.9.3l-.4.5c-.2.3-.1.7.2 1l2.5 2.5c.3.3.7.4 1 .2l.5-.4c.3-.2.4-.6.3-.9l-.6-2.3 2.5-2.5 4.6 4.6c.3.3.8.3 1.1.1l.8-.6c.4-.3.6-.7.5-1.2Z" /></svg>,
      <svg key="2" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-5-4 5-6-7zm3 16h14v2H5v-2z" /></svg>,
      <svg key="3" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18" /><path d="M5 21V7l8-4v18" /><path d="M19 21V11l-6-4" /></svg>,
    ];
    return icons[idx % icons.length];
  };

  const isSvg = (url?: string) => {
    if (!url) return false;
    const lower = url.toLowerCase();
    return lower.includes(".svg") || lower.includes("image/svg+xml") || lower.trim().startsWith("<svg");
  };

  const renderIcon = (item: DelhiFeatureItem, idx: number) => {
    // 1. Check raw inline SVG markup
    const rawCandidates = [item.icon, item.iconImage, item.iconSrc, item.image];
    for (const raw of rawCandidates) {
      if (typeof raw === "string" && raw.trim()) {
        const str = raw.trim();
        const svgIndex = str.search(/<svg[\s>]/i);
        if (svgIndex !== -1) {
          const cleanSvg = str.slice(svgIndex)
            .replace(/fill="(?!none)[^"]*"/gi, 'fill="#ffffff"')
            .replace(/stroke="(?!none)[^"]*"/gi, 'stroke="#ffffff"');
          return (
            <span
              className="delhi-card-svg-icon is-svg"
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
    }

    // 2. Check all URL candidates (preferring explicit icons / SVGs first)
    const validUrls = rawCandidates.filter(
      (v): v is string =>
        typeof v === "string" &&
        v.trim().length > 0 &&
        (v.startsWith("http://") ||
          v.startsWith("https://") ||
          v.startsWith("/") ||
          v.startsWith("data:") ||
          /\.(png|jpg|jpeg|webp|svg|gif)($|\?)/i.test(v))
    );

    // If an SVG URL exists, use it first
    const svgUrl = validUrls.find((u) => isSvg(u));
    // Otherwise use iconImage / iconSrc / icon before a generic gallery background
    const chosenUrl =
      svgUrl ||
      validUrls.find(
        (u) =>
          !u.includes("wedding-gallery-") &&
          !u.includes("fiestro-destination-") &&
          !u.includes("blogs/content")
      ) ||
      validUrls[0];

    if (chosenUrl) {
      const svg = isSvg(chosenUrl);
      return (
        <img
          src={chosenUrl}
          alt={item.title || "Icon"}
          className={`delhi-card-icon-img ${svg ? "is-svg" : ""}`}
          style={{
            width: "28px",
            height: "28px",
            objectFit: svg ? "contain" : "cover",
            borderRadius: "4px",
            filter: "brightness(0) invert(1)",
          }}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      );
    }

    return getIcon(idx);
  };

  const handleDotClick = (index: number) => {
    setActiveCard(index);
    if (containerRef.current) {
      const container = containerRef.current;
      const firstCard = container.children[0] as HTMLElement;
      if (firstCard) {
        if (typeof window !== "undefined" && window.innerWidth <= 991) {
          const gap = 16;
          const cardStep = firstCard.offsetWidth + gap;
          container.scrollTo({
            left: index * cardStep,
            behavior: "smooth",
          });
        } else {
          const gap = 24;
          const cardStep = firstCard.offsetHeight + gap;
          container.scrollTo({
            top: index * cardStep,
            behavior: "smooth",
          });
        }
      }
    }
  };

  const handleScroll = () => {
    if (containerRef.current) {
      const container = containerRef.current;
      const firstCard = container.children[0] as HTMLElement;
      if (firstCard) {
        if (typeof window !== "undefined" && window.innerWidth <= 991) {
          const gap = 16;
          const cardStep = firstCard.offsetWidth + gap;
          if (cardStep > 0) {
            const current = Math.round(container.scrollLeft / cardStep);
            setActiveCard(Math.max(0, Math.min(current, totalDots - 1)));
          }
        } else {
          const gap = 24;
          const cardStep = firstCard.offsetHeight + gap;
          if (cardStep > 0) {
            const current = Math.round(container.scrollTop / cardStep);
            setActiveCard(Math.max(0, Math.min(current, totalDots - 1)));
          }
        }
      }
    }
  };

  return (
    <section className="delhi-why-choose-section top-bottom-space">
      <div className="container-width-1">
        {/* Section Title & Subtitle */}
        <h2 className="jodhpur-section-title text-center">{title}</h2>
        <p className="jodhpur-section-subtitle text-center">{subtitle}</p>

        <div className="row align-items-center g-4 mt-3">
          {/* Left Column: Vertical Cards Stack + Pagination Dots */}
          <div className="col-12 col-lg-6 pl-80">
            <div className="delhi-cards-wrapper d-flex align-items-center gap-3">
              {/* Scrollable Container */}
              <div
                className="delhi-cards-container flex-grow-1"
                ref={containerRef}
                onScroll={handleScroll}
              >
                {features.map((item, idx) => (
                  <div
                    key={idx}
                    className={`delhi-feature-item-group ${activeCard === idx ? "active" : ""}`}
                    onClick={() => handleDotClick(idx)}
                  >
                    {/* Double Layer 3D Orange Badge Icon sitting outside above card */}
                    <div className="delhi-card-icon-wrapper">
                      <div className="delhi-card-icon-badge-bg" />
                      <div className="delhi-card-icon-badge-main">
                        {renderIcon(item, idx)}
                      </div>
                    </div>

                    {/* White Feature Card with Title & Description */}
                    <div className={`delhi-feature-card ${activeCard === idx ? "active" : ""}`}>
                      <h3 className="delhi-card-title">{item.title}</h3>
                      <p className="delhi-card-desc">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Vertical Dots */}
              <div className="delhi-vertical-dots ms-2">
                {Array.from({ length: totalDots }).map((_, dotIdx) => (
                  <span
                    key={dotIdx}
                    className={`delhi-vertical-dot ${activeCard === dotIdx ? "active" : ""}`}
                    onClick={() => handleDotClick(dotIdx)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: India Gate Monument Cutout Image */}
          <div className="col-12 col-lg-6 text-center">
            <div className="delhi-img-wrapper">
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={800}
                height={650}
                unoptimized
                className="img-fluid delhi-gate-img"
                priority
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "/img/delhi-gate.png";
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
