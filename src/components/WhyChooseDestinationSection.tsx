"use client";

import { useState } from "react";
import Image from "next/image";

export interface FeatureItem {
  title: string;
  desc: string;
  image?: string;
  icon?: string;
  iconImage?: string;
  iconSrc?: string;
}

export type WhyChooseFeatureItem = FeatureItem;

export interface WhyChooseDestinationSectionProps {
  title?: string;
  subtitle?: string;
  features?: FeatureItem[];
  leafVariant?: "corbett" | "palm" | "none";
}

const defaultFeatures: FeatureItem[] = [
  {
    title: "Luxury Jungle Resorts",
    desc: "From premium wildlife resorts to elegant nature retreats, features exceptional venues that blend modern luxury with the tranquility of the wilderness, making them perfect for intimate weddings and grand multi-day celebrations.",
  },
  {
    title: "World-Class Dining & Hospitality",
    desc: "Experience unmatched hospitality in pristine jungle surroundings with world-class dining, luxury spa amenities, and exclusive private cottages for your wedding guests.",
  },
  {
    title: "Exotic Wilderness Backdrops",
    desc: "Surrounded by lush green forests and majestic mountain slopes, offering incredible natural backdrops for pre-wedding photography and outdoor sangeet nights.",
  },
  {
    title: "Scenic Mandaps & Riverside Ceremonies",
    desc: "Exchange vows along scenic outdoor mandaps framed by lush greenery and soothing sounds of nature for a truly magical wedding experience.",
  },
  {
    title: "Seamless Highway & Rail Connectivity",
    desc: "Conveniently accessible for guests traveling from Delhi NCR, Jaipur, and northern cities, providing seamless transportation and guest management.",
  },
  {
    title: "Bespoke Safari & Bonfire Celebrations",
    desc: "Bespoke jungle safari experiences, bonfire musical nights, and eco-friendly wedding setups designed to create unforgettable memories.",
  },
];

export default function WhyChooseDestinationSection({
  title = "Why Choose Jim Corbett for a Destination Wedding?",
  subtitle = "Nestled amidst the Himalayan foothills and surrounded by lush forests, Jim Corbett offers a unique blend of natural beauty, luxury resorts, and serene landscapes. Whether you envision a riverside ceremony, an intimate forest wedding, or a grand resort celebration, Jim Corbett creates unforgettable wedding experiences away from the city's hustle.",
  features = defaultFeatures,
  leafVariant = "corbett",
}: WhyChooseDestinationSectionProps) {
  const [openCardIndex, setOpenCardIndex] = useState<number>(0);

  const toggleCard = (index: number) => {
    setOpenCardIndex(openCardIndex === index ? -1 : index);
  };

  const getIcon = (idx: number) => {
    const icons = [
      <svg key="0" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m8 6 4-4 4 4" />
        <path d="M12 2v20" />
        <path d="m4 13 8-7 8 7" />
        <path d="m2 20 10-9 10 9" />
      </svg>,
      <svg key="1" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
        <path d="M3 21h18" />
        <path d="M9 7h1" />
        <path d="M9 11h1" />
        <path d="M9 15h1" />
        <path d="M14 7h1" />
        <path d="M14 11h1" />
        <path d="M14 15h1" />
      </svg>,
      <svg key="2" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>,
      <svg key="3" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </svg>,
      <svg key="4" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
        <circle cx="12" cy="13" r="3" />
      </svg>,
      <svg key="5" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3.5c-.5-.5-2.5 0-4 1.5L13.5 8.5 5.3 6.7c-.5-.1-.9.1-1.2.5l-.6.8c-.2.3-.2.8.1 1.1l4.6 4.6-2.5 2.5-2.3-.6c-.3-.1-.7 0-.9.3l-.4.5c-.2.3-.1.7.2 1l2.5 2.5c.3.3.7.4 1 .2l.5-.4c.3-.2.4-.6.3-.9l-.6-2.3 2.5-2.5 4.6 4.6c.3.3.8.3 1.1.1l.8-.6c.4-.3.6-.7.5-1.2Z" />
      </svg>,
    ];
    return icons[idx % icons.length];
  };

  const isSvg = (url?: string) => {
    if (!url) return false;
    const lower = url.toLowerCase();
    return lower.includes(".svg") || lower.includes("image/svg+xml") || lower.trim().startsWith("<svg");
  };

  const renderIcon = (item: WhyChooseFeatureItem, idx: number) => {
    // 1. Check raw inline SVG markup
    const rawCandidates = [item.icon, item.iconImage, item.iconSrc, item.image];
    for (const raw of rawCandidates) {
      if (typeof raw === "string" && raw.trim()) {
        const str = raw.trim();
        const svgIndex = str.search(/<svg[\s>]/i);
        if (svgIndex !== -1) {
          const cleanSvg = str.slice(svgIndex);
          return (
            <span
              className="is-svg"
              style={{
                display: "inline-flex",
                width: 28,
                height: 28,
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
          className={`corbett-icon-img ${svg ? "is-svg" : ""}`}
          style={{
            width: "28px",
            height: "28px",
            objectFit: svg ? "contain" : "cover",
            borderRadius: "4px",
            ...(svg ? { filter: "brightness(0) invert(1)" } : {}),
          }}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      );
    }

    return getIcon(idx);
  };

  return (
    <section className="top-bottom-space why-corbett-section">
      {/* Corbett Scattered Leaf Variant */}
      {leafVariant === "corbett" && (
        <>
          <div className="corbett-leaf-lt">
            <Image
              src="/img/left-top-leave.png"
              alt="Leaf Top Left"
              width={140}
              height={140}
              className="img-fluid object-fit-contain"
            />
          </div>
          <div className="corbett-leaf-lb">
            <Image
              src="/img/left-bottom-leave.png"
              alt="Leaf Bottom Left"
              width={80}
              height={80}
              className="img-fluid object-fit-contain"
            />
          </div>
          <div className="corbett-leaf-rt">
            <Image
              src="/img/right-top-leave.png"
              alt="Leaf Top Right"
              width={120}
              height={120}
              className="img-fluid object-fit-contain"
            />
          </div>
          <div className="corbett-leaf-rb">
            <Image
              src="/img/right-bottom-leave.png"
              alt="Leaf Bottom Right"
              width={160}
              height={160}
              className="img-fluid object-fit-contain"
            />
          </div>
        </>
      )}

      {/* Palm Tree Frame Variant (For Ranthambore / Goa / Coastal) */}
      {leafVariant === "palm" && (
        <>
          <div className="palm-tree-left">
            <Image
              src="/img/palm-tree.png"
              alt="Palm Tree Frame Left"
              width={250}
              height={550}
              className="img-fluid object-fit-contain"
              priority
            />
          </div>
          <div className="palm-tree-right">
            <Image
              src="/img/palm-tree.png"
              alt="Palm Tree Frame Right"
              width={350}
              height={550}
              className="img-fluid object-fit-contain"
              priority
            />
          </div>
        </>
      )}

      <div className="container relative-z">
        {/* Section Heading & Subtitle */}
        <h2 className="why-corbett-title">{title}</h2>
        <p className="why-corbett-subtitle">{subtitle}</p>

        {/* 2-Column x 3-Row Grid of Cards */}
        <div className="row g-4 justify-content-center">
          {features.map((item, idx) => {
            const isOpen = openCardIndex === idx;
            return (
              <div key={idx} className="col-12 col-md-6">
                <div
                  className={`corbett-card ${isOpen ? "open" : ""}`}
                  onClick={() => toggleCard(idx)}
                >
                  {isOpen ? (
                    /* Expanded Card Layout */
                    <div className="corbett-card-expanded">
                      <div className="corbett-top-row">
                        <div className="corbett-icon-box">
                          {renderIcon(item, idx)}
                        </div>
                        <i className="bi bi-chevron-up corbett-chevron"></i>
                      </div>
                      <h3 className="corbett-card-title expanded">{item.title}</h3>
                      <p className="corbett-card-desc">{item.desc}</p>
                    </div>
                  ) : (
                    /* Collapsed Card Layout */
                    <div className="corbett-card-collapsed">
                      <div className="corbett-icon-box">
                        {renderIcon(item, idx)}
                      </div>
                      <h3 className="corbett-card-title inline">{item.title}</h3>
                      <i className="bi bi-chevron-down corbett-chevron"></i>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
