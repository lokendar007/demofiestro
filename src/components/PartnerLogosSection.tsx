"use client";

import { useMemo, useState, useEffect } from "react";

export interface PartnerItem {
  title?: string;
  image?: string;
  icon?: string;
  iconImage?: string;
  description?: string;
}

export interface PartnerLogosSectionProps {
  title?: string;
  partners?: PartnerItem[];
}

const DEFAULT_PARTNER_LOGOS: Array<{ title: string; image: string }> = [
  { title: "WedMeGood", image: "/img/featured-1.png" },
  { title: "WeddingSutra", image: "/img/featured-2.png" },
  { title: "WeddingWire", image: "/img/featured-3.png" },
  { title: "TripAdvisor", image: "/img/featured-4.png" },
  { title: "ShaadiSaga", image: "/img/featured-5.png" },
];

function getSafeImageUrl(rawUrl?: string): string {
  if (!rawUrl || typeof rawUrl !== "string" || rawUrl.trim() === "") {
    return "";
  }
  const trimmed = rawUrl.trim();
  // If external URL (http / https), route via /api/image-proxy so SVGs get viewBox and CORS is handled
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return `/api/image-proxy?url=${encodeURIComponent(trimmed)}`;
  }
  return trimmed;
}

function PartnerLogo({
  src,
  alt,
  fallback,
}: {
  src: string;
  alt: string;
  fallback: string;
}) {
  const [currentSrc, setCurrentSrc] = useState<string>(src || fallback);
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    setCurrentSrc(src || fallback);
    setHasError(false);
  }, [src, fallback]);

  const displaySrc = hasError || !currentSrc ? fallback : currentSrc;

  return (
    <img
      src={displaySrc}
      alt={alt || "Brand Partner"}
      loading="lazy"
      style={{
        height: "38px",
        maxHeight: "38px",
        maxWidth: "160px",
        width: "auto",
        objectFit: "contain",
        display: "block",
        opacity: 0.9,
        transition: "transform 0.25s ease, opacity 0.25s ease",
      }}
      onError={() => {
        if (!hasError && currentSrc !== fallback) {
          setHasError(true);
        }
      }}
    />
  );
}

export default function PartnerLogosSection({
  title,
  partners,
}: PartnerLogosSectionProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Normalize partners from CMS. If user uploaded image, prioritize it over static defaults
  const partnerList = useMemo(() => {
    if (partners && Array.isArray(partners) && partners.length > 0) {
      return partners.map((p, idx) => {
        const fallback = DEFAULT_PARTNER_LOGOS[idx % DEFAULT_PARTNER_LOGOS.length];
        const uploadedImg = p.image || p.iconImage || p.icon;
        const finalImg = uploadedImg && uploadedImg.trim() !== ""
          ? getSafeImageUrl(uploadedImg)
          : fallback.image;

        return {
          title: p.title || fallback.title,
          image: finalImg,
          fallbackImage: fallback.image,
        };
      });
    }
    return DEFAULT_PARTNER_LOGOS.map((p) => ({
      title: p.title,
      image: p.image,
      fallbackImage: p.image,
    }));
  }, [partners]);

  // Clone 4x for continuous seamless infinite loop
  const marqueeItems = useMemo(() => {
    return [...partnerList, ...partnerList, ...partnerList, ...partnerList];
  }, [partnerList]);

  const sectionTitle = title || "Featured In";

  return (
    <section
      className="top-bottom-space py-5 position-relative"
      aria-label="Featured In and Partner Logos"
      style={{ overflow: "hidden" }}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes partnerLogosMarquee {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-50%);
              }
            }
            .partner-logos-marquee-track {
              display: flex;
              align-items: center;
              width: max-content;
              animation: partnerLogosMarquee 28s linear infinite;
              will-change: transform;
            }
            .partner-logos-marquee-track.paused {
              animation-play-state: paused !important;
            }
            .partner-logo-badge {
              flex-shrink: 0;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 0 34px;
              height: 52px;
            }
            .partner-logo-badge:hover img {
              transform: scale(1.08);
              opacity: 1 !important;
            }
          `,
        }}
      />

      <div className="container-width">
        {sectionTitle && (
          <div className="text-center mb-4">
            <h3
              style={{
                fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                fontSize: "24px",
                fontWeight: 400,
                color: "#232323",
                letterSpacing: "0.5px",
              }}
            >
              {sectionTitle}
            </h3>
          </div>
        )}

        <div
          className="position-relative overflow-hidden w-100"
          style={{ padding: "12px 0", minHeight: "65px" }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
        >
          {/* Subtle edge fade overlays */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              bottom: 0,
              width: "50px",
              background: "linear-gradient(to right, #ffffff, rgba(255, 255, 255, 0))",
              zIndex: 3,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              bottom: 0,
              width: "50px",
              background: "linear-gradient(to left, #ffffff, rgba(255, 255, 255, 0))",
              zIndex: 3,
              pointerEvents: "none",
            }}
          />

          <div className={`partner-logos-marquee-track ${isHovered ? "paused" : ""}`}>
            {marqueeItems.map((item, idx) => (
              <div key={idx} className="partner-logo-badge">
                <PartnerLogo
                  src={item.image}
                  alt={item.title}
                  fallback={item.fallbackImage}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
