"use client";

import { useState, useEffect, useRef } from "react";
import { FeaturedPlatformItem } from "@/services/pagesService";

interface FeaturedPlatformsSectionProps {
  title?: string;
  platforms?: FeaturedPlatformItem[];
}

const CANONICAL_FEATURED_PLATFORMS: FeaturedPlatformItem[] = [
  { id: 1, name: "WedMeGood", rating: "4.8", iconSrc: "/img/features-1.svg" },
  { id: 2, name: "WeddingWire", rating: "4.8", iconSrc: "/img/features-2.svg" },
  { id: 3, name: "WeddingSutra", rating: "4.8", iconSrc: "/img/features-3.svg" },
  { id: 4, name: "Venue Look", rating: "4.8", iconSrc: "/img/features-4.svg" },
];

function getSafeImageUrl(rawUrl?: string): string {
  if (!rawUrl || typeof rawUrl !== "string" || rawUrl.trim() === "") {
    return "";
  }
  const trimmed = rawUrl.trim();
  // Route external URLs via /api/image-proxy to ensure SVGs get viewBox and CORS headers
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return `/api/image-proxy?url=${encodeURIComponent(trimmed)}`;
  }
  return trimmed;
}

function StarIcon({
  fillPercentage = 100,
  gradId,
}: {
  fillPercentage?: number;
  gradId?: string;
}) {
  const isFull = fillPercentage >= 80;
  const isEmpty = fillPercentage <= 15;
  const isPartial = !isFull && !isEmpty;
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill={isFull ? "#FFB800" : isEmpty ? "#E5E7EB" : `url(#${gradId})`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "inline-block", flexShrink: 0 }}
      aria-hidden="true"
    >
      {isPartial && gradId && (
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset={`${fillPercentage}%`} stopColor="#FFB800" />
            <stop offset={`${fillPercentage}%`} stopColor="#E5E7EB" />
          </linearGradient>
        </defs>
      )}
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function RatingStars({ rating, prefix }: { rating: number; prefix: string }) {
  return (
    <div
      className="d-flex align-items-center justify-content-center gap-1 mb-2"
      aria-label={`Rating: ${rating} out of 5 stars`}
    >
      {[0, 1, 2, 3, 4].map((index) => {
        const starValue = rating - index;
        const fill = Math.max(0, Math.min(100, Math.round(starValue * 100)));
        return (
          <StarIcon
            key={index}
            fillPercentage={fill}
            gradId={`${prefix}-star-${index}`}
          />
        );
      })}
    </div>
  );
}

function FeaturedLogoImage({
  src,
  alt,
  fallback,
}: {
  src: string;
  alt: string;
  fallback: string;
}) {
  const [currentSrc, setCurrentSrc] = useState(src || fallback);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setCurrentSrc(src || fallback);
    setHasError(false);
  }, [src, fallback]);

  const displaySrc = hasError || !currentSrc ? fallback : currentSrc;

  return (
    <img
      src={displaySrc}
      alt={alt}
      loading="lazy"
      className="featured-logo-badge-img"
      style={{
        maxWidth: "42px",
        maxHeight: "42px",
        width: "auto",
        height: "auto",
        objectFit: "contain",
        display: "block",
      }}
      onError={() => {
        if (!hasError && currentSrc !== fallback) {
          setHasError(true);
        }
      }}
    />
  );
}

function PlatformCard({
  platform,
  idx,
  prefix,
}: {
  platform: {
    id: number | string;
    name: string;
    rating: string;
    image: string;
    fallback: string;
  };
  idx: number;
  prefix: string;
}) {
  const parsed = parseFloat(platform.rating);
  const numRating = !isNaN(parsed) && parsed > 0 ? parsed : 4.8;
  const displayRating = platform.rating || numRating.toFixed(1);

  return (
    <div className="featured-platform-card p-4 text-center h-100 d-flex flex-column align-items-center justify-content-center">
      {/* Soft circular badge container matching screenshot */}
      <div className="featured-icon-circle mx-auto mb-3 d-flex align-items-center justify-content-center">
        <FeaturedLogoImage
          src={platform.image}
          alt={platform.name || `Featured Brand ${idx + 1}`}
          fallback={platform.fallback}
        />
      </div>

      {/* Platform Name */}
      <h3 className="featured-platform-name mb-2">{platform.name}</h3>

      {/* 5-Star Rating */}
      <RatingStars rating={numRating} prefix={`${prefix}-${idx}`} />

      {/* Rating Score */}
      <span className="featured-rating-text">{displayRating}</span>
    </div>
  );
}

export default function FeaturedPlatformsSection({
  title = "Featured On",
  platforms,
}: FeaturedPlatformsSectionProps) {
  const [activeDot, setActiveDot] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const displayPlatforms = (
    platforms && Array.isArray(platforms) && platforms.length > 0
      ? platforms
      : CANONICAL_FEATURED_PLATFORMS
  ).map((p, idx) => {
    const canonical =
      CANONICAL_FEATURED_PLATFORMS[idx % CANONICAL_FEATURED_PLATFORMS.length];
    const rawImg = p.iconSrc || canonical.iconSrc;
    return {
      id: p.id || idx + 1,
      name: p.name || canonical.name,
      rating: p.rating || canonical.rating || "4.8",
      image: getSafeImageUrl(rawImg),
      fallback: canonical.iconSrc,
    };
  });

  const handleScroll = () => {
    if (!sliderRef.current) return;
    const { scrollLeft, clientWidth } = sliderRef.current;
    if (clientWidth > 0) {
      const newIndex = Math.round(scrollLeft / clientWidth);
      setActiveDot(
        Math.min(Math.max(0, newIndex), displayPlatforms.length - 1)
      );
    }
  };

  const handleDotClick = (dotIndex: number) => {
    setActiveDot(dotIndex);
    if (!sliderRef.current) return;
    const clientWidth = sliderRef.current.clientWidth;
    sliderRef.current.scrollTo({
      left: dotIndex * clientWidth,
      behavior: "smooth",
    });
  };

  const getColClass = (total: number) => {
    if (total === 4) return "col-12 col-sm-6 col-lg-3";
    if (total === 5) return "col-12 col-sm-6 col-md-4 col-lg";
    if (total === 3) return "col-12 col-sm-4 col-lg-4";
    return "col-12 col-sm-6 col-md-4 col-lg-3";
  };

  const colClass = getColClass(displayPlatforms.length);

  return (
    <section className="featured-section py-2 py-md-3" aria-label="Featured Media Platforms">
      <h2 className="featured-title text-center mb-4 mb-md-5">
        {title || "Featured On"}
      </h2>

      {/* Desktop & Tablet Grid (>= 768px): Shows full responsive cards */}
      <div className="row g-3 g-lg-4 justify-content-center d-none d-md-flex">
        {displayPlatforms.map((platform, idx) => (
          <div key={platform.id || idx} className={colClass}>
            <PlatformCard platform={platform} idx={idx} prefix="desktop" />
          </div>
        ))}
      </div>

      {/* Mobile Slider (< 768px): Smooth swipeable snap track with dots */}
      <div className="d-md-none mobile-featured-slider">
        <div
          className="mobile-featured-track"
          ref={sliderRef}
          onScroll={handleScroll}
        >
          {displayPlatforms.map((platform, idx) => (
            <div key={platform.id || idx} className="mobile-featured-slide">
              <div className="featured-platform-card-mobile-wrapper mx-auto">
                <PlatformCard platform={platform} idx={idx} prefix="mobile" />
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Dots for Mobile */}
        {displayPlatforms.length > 1 && (
          <div className="d-flex justify-content-center align-items-center gap-2 mt-4">
            {displayPlatforms.map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                className={`slider-dot-btn ${activeDot === dotIdx ? "active" : ""}`}
                onClick={() => handleDotClick(dotIdx)}
                aria-label={`Go to slide ${dotIdx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
