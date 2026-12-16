"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";

export interface AgraFeatureItem {
  title: string;
  desc: string;
  image?: string;
  icon?: string;
  iconSrc?: string;
  iconImage?: string;
}

export interface TajMahalWhyChooseSectionProps {
  title?: string;
  subtitle?: string;
  features?: AgraFeatureItem[];
  imageSrc?: string;
  imageAlt?: string;
  visibleCards?: 1 | 2;
}

const defaultFeatures: AgraFeatureItem[] = [
  {
    title: "Timeless Mughal Architecture",
    desc: "From magnificent marble monuments to beautifully landscaped gardens, Agra provides breathtaking backdrops for every wedding function. Its blend of history, elegance, and romance creates a truly one-of-a-kind celebration.",
  },
  {
    title: "World-Class Heritage Luxury Resorts",
    desc: "Experience imperial hospitality at 5-star heritage hotels offering Taj-facing lawns, opulent ballrooms, traditional royal dining, and world-class guest concierges.",
  },
  {
    title: "Seamless Delhi NCR Highway Connectivity",
    desc: "Located just 2 hours from Delhi NCR via the 6-lane Yamuna Expressway, making travel effortless for domestic and international wedding guests.",
  },
  {
    title: "Bespoke Royal Feasts & Guest Hospitality",
    desc: "Delight your wedding guests with royal Mughlai banquets, live Sitar & Shehnai recitals, luxury airport transfers, and dedicated 24/7 guest concierges.",
  },
];

export default function TajMahalWhyChooseSection({
  title = "Why Choose Agra for a Destination Wedding?",
  subtitle = "Known as the city of the Taj Mahal, Agra offers timeless Mughal grandeur, magnificent marble architecture, luxury heritage resorts, and world-class hospitality for an unforgettable romantic destination wedding.",
  features = defaultFeatures,
  imageSrc = "/img/taj-mahal.png",
  imageAlt = "Taj Mahal Destination Wedding",
  visibleCards = 1,
}: TajMahalWhyChooseSectionProps) {
  const [activeCard, setActiveCard] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const totalDots = visibleCards === 2 ? Math.max(1, features.length - 1) : features.length;

  const isSvg = (url?: string): boolean => {
    if (!url) return false;
    const lower = url.toLowerCase();
    return (
      lower.includes(".svg") ||
      lower.includes("image/svg+xml") ||
      lower.trim().startsWith("<svg")
    );
  };

  const getIcon = (idx: number) => {
    const icons = [
      <svg key="0" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#ffffff" }}>
        <path d="M4 21V8h3v3h3V8h4v3h3V8h3v13H4z" />
        <path d="M9 14v2" />
        <path d="M15 14v2" />
      </svg>,
      <svg key="1" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#ffffff" }}>
        <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
        <path d="M3 21h18" />
        <path d="M9 7h1" />
        <path d="M9 11h1" />
        <path d="M9 15h1" />
        <path d="M14 7h1" />
        <path d="M14 11h1" />
        <path d="M14 15h1" />
      </svg>,
      <svg key="2" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#ffffff" }}>
        <path d="M4 19h16" />
        <path d="M4 15h16" />
        <path d="M12 3v18" />
        <path d="m8 7 4-4 4 4" />
      </svg>,
      <svg key="3" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#ffffff" }}>
        <path d="m2 4 3 12h14l3-12-6 7-4-5-4 5-6-7z" />
        <path d="M5 20h14" />
      </svg>,
    ];
    return icons[idx % icons.length];
  };

  const renderIcon = (item: AgraFeatureItem, idx: number) => {
    const rawCandidates = [
      item.iconImage,
      item.iconSrc,
      item.icon,
      item.image,
    ].filter((v): v is string => typeof v === "string" && v.trim().length > 0);

    // 1. Raw inline SVG markup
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
            className="taj-card-svg-icon is-svg"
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

    // 2. Bootstrap icon
    const biVal = rawCandidates.find(
      (c) => c.startsWith("bi-") || c.startsWith("bi ")
    );
    if (biVal) {
      const cls = biVal.startsWith("bi ") ? biVal : `bi ${biVal}`;
      return (
        <i
          className={cls}
          style={{ fontSize: "22px", color: "#ffffff", lineHeight: 1 }}
        />
      );
    }

    // 3. Direct image / SVG URL
    const validUrls = rawCandidates.filter(
      (v) =>
        v.startsWith("http://") ||
        v.startsWith("https://") ||
        v.startsWith("/") ||
        v.startsWith("data:") ||
        /\.(png|jpg|jpeg|webp|svg|gif)($|\?)/i.test(v)
    );
    const svgUrl = validUrls.find((u) => isSvg(u));
    const chosenUrl =
      svgUrl ||
      validUrls.find(
        (u) =>
          !u.includes("wedding-gallery-") &&
          !u.includes("taj-mahal") &&
          !u.includes("jaisalmer-killa") &&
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
          className={`taj-card-icon-img ${svg ? "is-svg" : ""}`}
          style={{
            width: "28px",
            height: "28px",
            objectFit: "contain",
            borderRadius: "4px",
            filter: "brightness(0) invert(1)",
          }}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      );
    }

    // 4. Default icons
    return getIcon(idx);
  };

  const handleDotClick = (index: number) => {
    setActiveCard(index);
    if (containerRef.current) {
      const container = containerRef.current;
      const targetCard = container.children[index] as HTMLElement;
      if (targetCard) {
        if (typeof window !== "undefined" && window.innerWidth <= 991) {
          container.scrollTo({
            left: targetCard.offsetLeft - container.offsetLeft,
            behavior: "smooth",
          });
        } else {
          container.scrollTo({
            top: targetCard.offsetTop - container.offsetTop,
            behavior: "smooth",
          });
        }
      }
    }
  };

  const handleScroll = () => {
    if (containerRef.current) {
      const container = containerRef.current;
      const cards = Array.from(container.children) as HTMLElement[];
      if (!cards.length) return;

      if (typeof window !== "undefined" && window.innerWidth <= 991) {
        const scrollLeft = container.scrollLeft;
        let closestIdx = 0;
        let minDiff = Infinity;
        cards.forEach((card, i) => {
          const diff = Math.abs((card.offsetLeft - container.offsetLeft) - scrollLeft);
          if (diff < minDiff) {
            minDiff = diff;
            closestIdx = i;
          }
        });
        setActiveCard(closestIdx);
      } else {
        const scrollTop = container.scrollTop;
        let closestIdx = 0;
        let minDiff = Infinity;
        cards.forEach((card, i) => {
          const diff = Math.abs((card.offsetTop - container.offsetTop) - scrollTop);
          if (diff < minDiff) {
            minDiff = diff;
            closestIdx = i;
          }
        });
        setActiveCard(closestIdx);
      }
    }
  };

  return (
    <section className="taj-why-choose-section top-bottom-space">
      <div className="container-width-1">
        {/* Section Title & Subtitle */}
        <h2 className="jodhpur-section-title text-center">{title}</h2>
        <p className="jodhpur-section-subtitle text-center">{subtitle}</p>

        <div className="row align-items-center g-4 mt-3">
          {/* Left Column: 1 Card Stack + Vertical Pagination Dots */}
          <div className="col-12 col-lg-6 pl-80">
            <div className="taj-cards-wrapper d-flex align-items-center gap-3">
              {/* Vertical Scrollable Container */}
              <div
                className={`taj-cards-container flex-grow-1 ${visibleCards === 2 ? "show-2-cards" : ""}`}
                ref={containerRef}
                onScroll={handleScroll}
              >
                {features.map((item, idx) => (
                  <div
                    key={idx}
                    className={`taj-feature-card ${activeCard === idx ? "active" : ""}`}
                    onClick={() => handleDotClick(idx)}
                  >
                    {/* Orange Gradient Icon Box */}
                    <div className="taj-card-icon-box">
                      {renderIcon(item, idx)}
                    </div>

                    {/* Title */}
                    <h3 className="taj-card-title">{item.title}</h3>

                    {/* Description */}
                    <p className="taj-card-desc">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Vertical Dots */}
              <div className="taj-vertical-dots ms-2">
                {Array.from({ length: totalDots }).map((_, dotIdx) => (
                  <span
                    key={dotIdx}
                    className={`taj-vertical-dot ${activeCard === dotIdx ? "active" : ""}`}
                    onClick={() => handleDotClick(dotIdx)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Taj Mahal Cutout Image */}
          <div className="col-12 col-lg-6 text-center">
            <div className="taj-img-wrapper">
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={800}
                height={600}
                unoptimized
                className="img-fluid taj-mahal-img"
                priority
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "/img/taj-mahal.png";
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
