"use client";

import { useRef } from "react";
import Image from "next/image";

export interface GalleryCardItem {
  id?: string;
  image: string;
  alt?: string;
}

export interface CorporateEventGallerySectionProps {
  title?: string;
  items?: GalleryCardItem[];
}

const defaultItems: GalleryCardItem[] = [
  {
    image: "/img/wedding-gallery-1.png",
    alt: "Corporate Conference Auditorium",
  },
  {
    image: "/img/wedding-gallery-2.png",
    alt: "Corporate Speaker on Stage",
  },
  {
    image: "/img/fiestro-destination-3.png",
    alt: "Corporate Networking Event",
  },
  {
    image: "/img/fiestro-destination-4.png",
    alt: "Corporate Product Launch",
  },
  {
    image: "/img/fiestro-destination-5.png",
    alt: "Corporate Gala Dinner",
  },
];

export default function CorporateEventGallerySection({
  title = "Our Corporate Event Gallery",
  items = defaultItems,
}: CorporateEventGallerySectionProps) {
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
    <section className="py-5 bg-white corporate-event-gallery-section">
      <style>{`
        .corp-gallery-card-wrapper {
          width: calc((100% - 48px) / 3);
          flex-shrink: 0;
        }
        @media (max-width: 991px) {
          .corp-gallery-card-wrapper {
            width: calc((100% - 24px) / 2);
          }
        }
        @media (max-width: 575px) {
          .corp-gallery-card-wrapper {
            width: 100%;
          }
        }

        .corp-gallery-card {
          position: relative;
          height: 360px;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .corp-gallery-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 32px rgba(0, 0, 0, 0.12);
        }

        .corp-gallery-arrow-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.45);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s ease, background-color 0.2s ease;
          cursor: pointer;
        }

        .corp-gallery-card:hover .corp-gallery-arrow-btn {
          transform: scale(1.08);
          background: rgba(242, 102, 51, 0.9);
        }
      `}</style>

      <div className="container">
        {/* Section Heading (32px, Book/400, #252525, Centered) */}
        <h2
          className="text-center mb-5"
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
          {items.map((item, idx) => (
            <div key={idx} className="corp-gallery-card-wrapper">
              <div className="corp-gallery-card">
                {/* Background Image */}
                <Image
                  src={item.image}
                  alt={item.alt || `Gallery Image ${idx + 1}`}
                  fill
                  sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                  className="transition-all"
                />

                {/* Dark Bottom Gradient Overlay */}
                <div
                  className="position-absolute bottom-0 start-0 w-100 p-4 d-flex align-items-end justify-content-end"
                  style={{
                    height: "40%",
                    background:
                      "linear-gradient(to top, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0) 100%)",
                  }}
                >
                  {/* Up-Right Arrow Button */}
                  <div className="corp-gallery-arrow-btn">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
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
