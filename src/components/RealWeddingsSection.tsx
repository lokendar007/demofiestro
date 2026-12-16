"use client";

import { useState, useRef } from "react";
import { openPlanEventModal } from "@/components/PlanMyEventModal";

export interface RealWeddingItemData {
  title: string;
  venue?: string;
  location?: string;
  subtitle?: string;
  banner?: string;
  bannerImage?: string;
  avatar?: string;
  avatarImage?: string;
  description: string;
  link?: string;
  linkUrl?: string;
}

interface RealWeddingsSectionProps {
  title?: string;
  subtitle?: string;
  description?: string;
  weddings?: RealWeddingItemData[];
}

export default function RealWeddingsSection({
  title,
  subtitle,
  description,
  weddings,
}: RealWeddingsSectionProps) {
  const [realWeddingsPage, setRealWeddingsPage] = useState<number>(0);
  const realWeddingsScrollRef = useRef<HTMLDivElement>(null);

  const defaultWeddingsData: RealWeddingItemData[] = [
    {
      title: "Vishal & Mini",
      venue: "Fairmont, Jaipur",
      location: "Jaisalmer, Rajasthan",
      subtitle: "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
      banner: "/img/fiestro-destination-3.png",
      avatar: "/img/wedding-gallery-1.png",
      description:
        "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
      link: "/real-weddings/vishal-and-mini",
    },
    {
      title: "Rohit & Bhavya",
      venue: "Fairmont, Jaipur",
      location: "Pushkar, Rajasthan",
      subtitle: "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
      banner: "/img/fiestro-destination-4.png",
      avatar: "/img/wedding-gallery-2.png",
      description:
        "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
      link: "/real-weddings/rohit-and-bhavya",
    },
    {
      title: "Karan & Siya",
      venue: "Fairmont, Jaipur",
      location: "New Delhi",
      subtitle: "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
      banner: "/img/fiestro-destination-5.png",
      avatar: "/img/wedding-gallery-3.png",
      description:
        "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
      link: "/real-weddings/karan-and-siya",
    },
  ];

  const dataToRender = weddings && weddings.length > 0 ? weddings : defaultWeddingsData;

  const handleRealWeddingsScrollDot = (dotIdx: number) => {
    setRealWeddingsPage(dotIdx);
    if (realWeddingsScrollRef.current) {
      const container = realWeddingsScrollRef.current;
      const firstCard = container.children[0] as HTMLElement;
      if (firstCard) {
        const step = firstCard.offsetWidth + 24;
        container.scrollTo({
          left: step * dotIdx,
          behavior: "smooth",
        });
      }
    }
  };

  const handleRealWeddingsSliderScroll = () => {
    if (realWeddingsScrollRef.current) {
      const container = realWeddingsScrollRef.current;
      const firstCard = container.children[0] as HTMLElement;
      if (firstCard) {
        const step = firstCard.offsetWidth + 24;
        const currentIdx = Math.round(container.scrollLeft / step);
        setRealWeddingsPage(currentIdx);
      }
    }
  };

  return (
    <section className="real-weddings-section top-bottom-space">
      <div className="container-width">
        <h2 className="real-weddings-title">{title || "Real Weddings"}</h2>
        {(description || subtitle) && (
          <p className="real-weddings-subtitle mx-auto mb-4 text-center text-muted" style={{ maxWidth: "700px" }}>
            {description || subtitle}
          </p>
        )}

        <div className="real-weddings-slider-wrapper">
          <div
            className="real-weddings-slider"
            ref={realWeddingsScrollRef}
            onScroll={handleRealWeddingsSliderScroll}
          >
            {dataToRender.map((wedding, idx) => {
              const bannerImg = wedding.banner || wedding.bannerImage || "/img/fiestro-destination-3.png";
              const avatarImg = wedding.avatar || wedding.avatarImage || "/img/wedding-gallery-1.png";
              const venueName = wedding.venue || "Fairmont, Jaipur";
              const locationTitle = wedding.location || "Rajasthan";
              const locationSubtitle =
                wedding.subtitle ||
                "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.";
              const storyUrl = wedding.link || wedding.linkUrl || "#";
              const hasStoryUrl =
                Boolean(storyUrl) &&
                storyUrl.trim() !== "" &&
                storyUrl.trim() !== "#" &&
                !storyUrl.trim().startsWith("#inquiry") &&
                !storyUrl.trim().startsWith("#contact");

              return (
                <div key={idx} className="real-wedding-card-col">
                  <div className="real-wedding-card">
                    {/* Banner Image with Location Overlay and Arrow */}
                    <div className="real-wedding-banner">
                      <img src={bannerImg} alt={wedding.title} className="real-wedding-banner-img" />
                      <div className="real-wedding-banner-overlay">
                        <div className="real-wedding-banner-info">
                          <h4 className="real-wedding-location-title">{locationTitle}</h4>
                          <p className="real-wedding-location-desc">{locationSubtitle}</p>
                        </div>
                        {hasStoryUrl ? (
                          <a
                            href={storyUrl}
                            className="real-wedding-banner-btn"
                            aria-label={`View ${wedding.title} wedding`}
                          >
                            <i className="bi bi-arrow-up-right"></i>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openPlanEventModal()}
                            data-open-plan-modal="true"
                            className="real-wedding-banner-btn border-0"
                            aria-label={`Plan event for ${wedding.title}`}
                          >
                            <i className="bi bi-arrow-up-right"></i>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Card Header (Avatar Profile Pic & Venue Name Badge) */}
                    <div className="real-wedding-header">
                      <div className="real-wedding-avatar-wrapper">
                        <img src={avatarImg} alt={wedding.title} className="real-wedding-avatar" />
                      </div>
                      <div className="real-wedding-location-badge">
                        <i className="bi bi-geo-alt-fill"></i>
                        <span>{venueName}</span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="real-wedding-body">
                      <h3 className="real-wedding-couple">{wedding.title}</h3>
                      <p className="real-wedding-desc">{wedding.description}</p>
                      {hasStoryUrl ? (
                        <a href={storyUrl} className="real-wedding-story-link">
                          Read Their Story <i className="bi bi-arrow-right"></i>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openPlanEventModal()}
                          data-open-plan-modal="true"
                          className="real-wedding-story-link bg-transparent border-0 p-0 text-start"
                          style={{ cursor: "pointer" }}
                        >
                          Read Their Story <i className="bi bi-arrow-right"></i>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pagination Dots - On web only show if more than 3 items; on mobile show if > 1 item */}
        {dataToRender.length > 3 ? (
          <div className="real-weddings-pagination">
            {/* Desktop Web: dots for scrollable views */}
            <div className="d-none d-md-flex align-items-center justify-content-center gap-2">
              {Array.from({ length: dataToRender.length - 2 }).map((_, dotIdx) => (
                <span
                  key={dotIdx}
                  className={`real-weddings-dot${dotIdx === realWeddingsPage ? " active" : ""}`}
                  onClick={() => handleRealWeddingsScrollDot(dotIdx)}
                ></span>
              ))}
            </div>
            {/* Mobile: 1 dot per card */}
            <div className="d-flex d-md-none align-items-center justify-content-center gap-2">
              {Array.from({ length: dataToRender.length }).map((_, dotIdx) => (
                <span
                  key={dotIdx}
                  className={`real-weddings-dot${dotIdx === realWeddingsPage ? " active" : ""}`}
                  onClick={() => handleRealWeddingsScrollDot(dotIdx)}
                ></span>
              ))}
            </div>
          </div>
        ) : (
          /* Mobile only when <= 3 items, completely hidden on web */
          dataToRender.length > 1 && (
            <div className="real-weddings-pagination d-flex d-md-none">
              {Array.from({ length: dataToRender.length }).map((_, dotIdx) => (
                <span
                  key={dotIdx}
                  className={`real-weddings-dot${dotIdx === realWeddingsPage ? " active" : ""}`}
                  onClick={() => handleRealWeddingsScrollDot(dotIdx)}
                ></span>
              ))}
            </div>
          )
        )}
      </div>
    </section>
  );
}
