"use client";

import { useRef } from "react";
import Image from "next/image";

export interface RoyalThemeItem {
  title: string;
  image: string;
}

export interface RoyalThemeTypesSectionProps {
  title?: string;
  subtitle?: string;
  themes?: RoyalThemeItem[];
}

const defaultThemes: RoyalThemeItem[] = [
  {
    title: "Rajput Wedding",
    image: "/img/fiestro-destination-5.png",
  },
  {
    title: "Royal Heritage Wedding",
    image: "/img/wedding-gallery-1.png",
  },
  {
    title: "Grand Fort Wedding",
    image: "/img/fiestro-destination-3.png",
  },
  {
    title: "Lakeside Royal Wedding",
    image: "/img/wedding-gallery-2.png",
  },
  {
    title: "Vintage Palace Wedding",
    image: "/img/udaipur-forest-img.png",
  },
];

export default function RoyalThemeTypesSection({
  title = "Types of Wedding We Plan In Royal Theme",
  subtitle = "From timeless heritage celebrations to contemporary palace weddings, explore our carefully curated royal wedding themes designed to match your vision, personality, and dream destination.",
  themes = defaultThemes,
}: RoyalThemeTypesSectionProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const handleScrollLeft = () => {
    if (scrollRef.current) {
      const containerWidth = scrollRef.current.clientWidth;
      scrollRef.current.scrollBy({ left: -containerWidth, behavior: "smooth" });
    }
  };

  const handleScrollRight = () => {
    if (scrollRef.current) {
      const containerWidth = scrollRef.current.clientWidth;
      scrollRef.current.scrollBy({ left: containerWidth, behavior: "smooth" });
    }
  };

  return (
    <section className="py-5 bg-white royal-theme-types-section">
      <style>{`
        .royal-theme-card-wrapper {
          width: calc((100% - 48px) / 3);
          flex-shrink: 0;
        }
        @media (max-width: 991px) {
          .royal-theme-card-wrapper {
            width: calc((100% - 24px) / 2);
          }
        }
        @media (max-width: 575px) {
          .royal-theme-card-wrapper {
            width: 100%;
          }
        }

        .royal-theme-card {
          position: relative;
          height: 240px;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .royal-theme-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 32px rgba(0, 0, 0, 0.12);
        }
      `}</style>

      <div className="container">
        {/* Section Title (32px, Book/400, #252525, Centered) */}
        <h2
          className="text-center mb-3"
          style={{
            fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
            fontWeight: 400,
            fontSize: "32px",
            lineHeight: "100%",
            color: "#252525",
          }}
        >
          {title}
        </h2>

        {/* Subtitle (14px, Jost, #4E5152, Centered) */}
        <p
          className="text-center mb-5 mx-auto"
          style={{
            fontFamily: "Jost, sans-serif",
            fontWeight: 400,
            fontSize: "14px",
            lineHeight: "22px",
            color: "#4E5152",
            maxWidth: "760px",
          }}
        >
          {subtitle}
        </p>

        {/* 3 Visible Cards per View on Desktop */}
        <div
          ref={scrollRef}
          className="d-flex gap-4 overflow-x-auto pb-4 pt-1 flex-nowrap"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            scrollBehavior: "smooth",
          }}
        >
          {themes.map((item, idx) => (
            <div key={idx} className="royal-theme-card-wrapper">
              <div className="royal-theme-card">
                {/* Background Image */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                  className="transition-all"
                />

                {/* Dark Bottom Gradient Overlay */}
                <div
                  className="position-absolute bottom-0 start-0 w-100 p-4 text-center d-flex align-items-end justify-content-center"
                  style={{
                    height: "60%",
                    background:
                      "linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0) 100%)",
                  }}
                >
                  {/* Title (24px, Futura LT, Weight 400, White, Centered) */}
                  <h3
                    className="m-0 text-white"
                    style={{
                      fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                      fontWeight: 400,
                      fontSize: "24px",
                      lineHeight: "100%",
                    }}
                  >
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Arrow Navigation Buttons */}
        <div className="d-flex align-items-center justify-content-center gap-3 mt-4 pt-2">
          <button
            onClick={handleScrollLeft}
            aria-label="Previous Slide"
            className="btn bg-white border rounded-circle shadow-sm d-flex align-items-center justify-content-center transition-all"
            style={{
              width: "44px",
              height: "44px",
              borderColor: "#E5E7EB",
              cursor: "pointer",
            }}
          >
            <i className="bi bi-chevron-left text-dark fs-6"></i>
          </button>
          <button
            onClick={handleScrollRight}
            aria-label="Next Slide"
            className="btn bg-white border rounded-circle shadow-sm d-flex align-items-center justify-content-center transition-all"
            style={{
              width: "44px",
              height: "44px",
              borderColor: "#E5E7EB",
              cursor: "pointer",
            }}
          >
            <i className="bi bi-chevron-right text-dark fs-6"></i>
          </button>
        </div>
      </div>
    </section>
  );
}
