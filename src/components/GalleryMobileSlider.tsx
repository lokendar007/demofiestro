"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { GalleryAlbumSummary } from "@/services/galleryService";

export interface GallerySliderItem {
  id?: number | string;
  slug: string;
  title: string;
  cover_image?: string | null;
  [key: string]: any;
}

interface GalleryMobileSliderProps {
  albums: GallerySliderItem[];
}

export default function GalleryMobileSlider({ albums }: GalleryMobileSliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState<number>(0);

  const handleScroll = () => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      const cardWidth = card ? card.offsetWidth + 14 : 1;
      const dotIndex = Math.min(
        albums.length - 1,
        Math.max(0, Math.round(container.scrollLeft / cardWidth))
      );
      setActiveDot(dotIndex);
    }
  };

  const handleDotClick = (idx: number) => {
    setActiveDot(idx);
    if (scrollRef.current) {
      const container = scrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      const cardWidth = card ? card.offsetWidth + 14 : 1;
      container.scrollTo({
        left: cardWidth * idx,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="mobile-gallery-section">
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="mobile-gallery-slider"
      >
        {albums.map((item, idx) => (
          <div key={item.id || idx} className="mobile-gallery-card-col">
            <Link href={`/gallery/${item.slug}`} className="text-decoration-none">
              <div className="mobile-gallery-card">
                <Image
                  src={item.cover_image || "/img/wedding-gallery-1.png"}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 85vw, 380px"
                  className="mobile-gallery-card-img"
                  priority={idx === 0}
                />
                <div className="mobile-gallery-card-overlay">
                  <h3 className="mobile-gallery-card-title">{item.title}</h3>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Pagination Dots */}
      {albums.length > 1 && (
        <div className="mobile-gallery-pagination">
          {albums.map((_, dotIdx) => {
            const isActive = activeDot === dotIdx;
            return (
              <button
                key={dotIdx}
                type="button"
                onClick={() => handleDotClick(dotIdx)}
                aria-label={`Gallery slide ${dotIdx + 1}`}
                className={`gallery-dot ${isActive ? "active" : ""}`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
