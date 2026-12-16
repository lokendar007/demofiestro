"use client";

import { useState, useRef } from "react";
import Image from "next/image";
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
  imageAlt?: string;
}

export interface HowToReachSectionProps {
  title?: string;
  subtitle?: string;
  options?: ReachOption[];
  variant?: "image" | "icon";
}

const defaultOptions: ReachOption[] = [
  {
    title: "By Air",
    desc: "Jaipur International Airport connects the city with major destinations including Delhi, Mumbai, Bengaluru, Hyderabad, Kolkata, and Chennai. Multiple daily flights operated by leading airlines make air travel the most convenient option for wedding guests, especially those traveling from distant cities.",
    imageSrc: "/img/by-air.png",
    imageAlt: "By Air Travel",
  },
  {
    title: "By Train",
    desc: "Jaipur International Airport connects the city with major destinations including Delhi, Mumbai, Bengaluru, Hyderabad, Kolkata, and Chennai. Multiple daily flights operated by leading airlines make air travel the most convenient option for wedding guests, especially those traveling from distant cities.",
    imageSrc: "/img/by-train.png",
    imageAlt: "By Train Travel",
  },
  {
    title: "By Bus",
    desc: "Jaipur International Airport connects the city with major destinations including Delhi, Mumbai, Bengaluru, Hyderabad, Kolkata, and Chennai. Multiple daily flights operated by leading airlines make air travel the most convenient option for wedding guests, especially those traveling from distant cities.",
    imageSrc: "/img/by-bus.png",
    imageAlt: "By Bus Travel",
  },
];

function isValidImageSrc(src?: string): boolean {
  if (!src || typeof src !== "string") return false;
  const trimmed = src.trim();
  if (
    trimmed.startsWith("bi-") ||
    trimmed.startsWith("fa-") ||
    trimmed.startsWith("ri-") ||
    trimmed.startsWith("icon-")
  ) {
    return false;
  }
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:") ||
    /\.(png|jpg|jpeg|webp|svg|gif)($|\?)/i.test(trimmed)
  ) {
    return true;
  }
  return false;
}

function isSvg(url?: string): boolean {
  if (!url) return false;
  const lower = url.toLowerCase();
  return (
    lower.includes(".svg") ||
    lower.includes("image/svg+xml") ||
    lower.trim().startsWith("<svg")
  );
}

export default function HowToReachSection({
  title,
  subtitle,
  options = defaultOptions,
  variant = "image",
}: HowToReachSectionProps) {
  const pathname = usePathname();
  const isCorbett = pathname?.includes("jim-corbett");
  const isGoa = pathname?.includes("goa");
  const isJodhpur = pathname?.includes("jodhpur");

  const effectiveTitle =
    title ||
    (isCorbett
      ? "How to Reach Jim Corbett for Your Wedding"
      : isGoa
      ? "How to Reach Goa for Your Wedding"
      : isJodhpur
      ? "How to Reach Jodhpur for Your Wedding"
      : "How to Reach for Your Wedding");

  const effectiveSubtitle =
    subtitle ||
    (isJodhpur
      ? "One of the biggest advantages of planning a destination wedding in Jodhpur is its excellent connectivity. The city is easily accessible by air, rail, and road, allowing guests from across India and abroad to travel comfortably."
      : "One of the biggest advantages of planning a destination wedding in Jaipur is its excellent connectivity. The city is easily accessible by air, rail, and road, allowing guests from across India and abroad to travel comfortably.");

  const [activeDot, setActiveDot] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const handleDotClick = (dotIndex: number) => {
    setActiveDot(dotIndex);
    if (sliderRef.current) {
      const targetCard = sliderRef.current.children[dotIndex] as HTMLElement;
      if (targetCard) {
        targetCard.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "start",
        });
      }
    }
  };

  const handleScroll = () => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const firstCard = container.children[0] as HTMLElement;
      if (firstCard) {
        const cardStep = firstCard.offsetWidth + 16;
        const currentDot = Math.round(container.scrollLeft / cardStep);
        setActiveDot(Math.max(0, Math.min(currentDot, options.length - 1)));
      }
    }
  };

  const getIcon = (itemTitle: string) => {
    const t = itemTitle.toLowerCase();
    if (t.includes("bus") || t.includes("road")) {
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
          <path d="M8 6v6" />
          <path d="M16 6v6" />
          <path d="M4 11V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5" />
          <path d="M4 11h16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6Z" />
          <circle cx="7.5" cy="15.5" r="1.5" />
          <circle cx="16.5" cy="15.5" r="1.5" />
        </svg>
      );
    }
    if (t.includes("train") || t.includes("rail")) {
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
          <rect x="4" y="3" width="16" height="13" rx="2" />
          <path d="M4 11h16" />
          <circle cx="8" cy="15" r="1" />
          <circle cx="16" cy="15" r="1" />
          <path d="m8 19-3 3" />
          <path d="m16 19 3 3" />
        </svg>
      );
    }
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
  };

  const renderIcon = (item: ReachOption, idx: number) => {
    const rawCandidates = [
      item.iconImage,
      item.iconSrc,
      item.imageSrc,
      item.image,
      item.icon,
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
            className="how-to-reach-svg-icon is-svg"
            style={{
              display: "inline-flex",
              width: 24,
              height: 24,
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

    // 2. Direct image / SVG URL
    const validUrls = rawCandidates.filter((v) => isValidImageSrc(v));
    const svgUrl = validUrls.find((u) => isSvg(u));
    const chosenUrl =
      svgUrl ||
      validUrls.find(
        (u) =>
          !u.includes("by-air") &&
          !u.includes("by-train") &&
          !u.includes("by-bus") &&
          !u.includes("wedding-gallery-")
      ) ||
      validUrls[0];

    if (chosenUrl) {
      const svg = isSvg(chosenUrl);
      return (
        <img
          src={chosenUrl}
          alt={item.imageAlt || item.title}
          className={`how-to-reach-icon-img ${svg ? "is-svg" : ""}`}
          style={{
            width: "24px",
            height: "24px",
            objectFit: "contain",
            filter: "brightness(0) invert(1)",
          }}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      );
    }

    // 3. Bootstrap icon class (e.g. bi-airplane, bi-train-front, bi-bus-front)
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

    // 4. Keyword-based contextual SVG
    return getIcon(item.title);
  };

  return (
    <section className="top-bottom-space how-to-reach-section">
      <div className="container-width">
        {/* Section Heading & Subtitle */}
        <h2 className="how-to-reach-title">{effectiveTitle}</h2>
        <p className="how-to-reach-subtitle">{effectiveSubtitle}</p>

        {/* 3 Column Cards Row on Desktop / Slider on Mobile */}
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="row g-4 how-to-reach-row"
        >
          {options.map((item, idx) => {
            const rawImg = item.imageSrc || item.image;
            const titleLower = (item.title || "").toLowerCase();
            const isAir = titleLower.includes("air") || titleLower.includes("flight") || titleLower.includes("plane") || idx === 0;
            const isTrain = titleLower.includes("train") || titleLower.includes("rail") || (!isAir && idx === 1);
            const imgClass = isAir ? "air-img" : isTrain ? "train-img" : "bus-img";
            const fallbackImg = isAir
              ? "/img/by-air.png"
              : isTrain
              ? "/img/by-train.png"
              : "/img/by-bus.png";
            const cardImgSrc = isValidImageSrc(rawImg) ? rawImg! : fallbackImg;

            return (
              <div key={idx} className="col-12 col-md-4 how-to-reach-col">
                <div className={`how-to-reach-card ${variant === "icon" ? "how-to-reach-card-icon-variant" : ""}`}>
                  {variant === "icon" ? (
                    <div className="d-flex flex-column h-100">
                      {/* Orange Icon Box */}
                      <div className="how-to-reach-icon-box mb-4">
                        {renderIcon(item, idx)}
                      </div>
                      <h3 className="how-to-reach-card-title mb-2">{item.title}</h3>
                      <p className="how-to-reach-card-desc mb-0">{item.desc}</p>
                    </div>
                  ) : (
                    <>
                      <div>
                        <h3 className="how-to-reach-card-title">{item.title}</h3>
                        <p className="how-to-reach-card-desc">{item.desc}</p>
                      </div>
                      <div className={`how-to-reach-img-wrapper ${imgClass}-wrapper`}>
                        <Image
                          src={cardImgSrc}
                          alt={item.imageAlt || item.title}
                          width={500}
                          height={260}
                          unoptimized
                          className={`img-fluid how-to-reach-img ${imgClass}`}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Pagination Dots */}
        {options.length > 1 && (
          <div className="how-to-reach-pagination">
            {options.map((_, idx) => (
              <span
                key={idx}
                className={`how-to-reach-dot ${idx === activeDot ? "active" : ""}`}
                onClick={() => handleDotClick(idx)}
                title={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
