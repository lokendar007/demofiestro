"use client";

import { useRef, useState } from "react";

export interface ServiceFeatureCard {
  icon: string;
  title: string;
  desc: string;
  col1: string[];
  col2: string[];
}

export interface CorporateServicesListSectionProps {
  title?: string;
  subtitle?: string;
  services?: ServiceFeatureCard[];
}

const defaultServices: ServiceFeatureCard[] = [
  {
    icon: "location",
    title: "Venue Selection",
    desc: "Find the perfect venue for your celebration, from banquet halls and luxury hotels to resorts, private villas, rooftop spaces, and outdoor venues that suit your event size and style.",
    col1: ["Banquet Halls", "Farmhouses"],
    col2: ["Hotels & Resorts", "Rooftop Venues"],
  },
  {
    icon: "flower",
    title: "Decoration & Styling",
    desc: "Find the perfect venue for your celebration, from banquet halls and luxury hotels to resorts, private villas, rooftop spaces, and outdoor venues that suit your event size and style.",
    col1: ["Theme Decoration", "Floral Styling"],
    col2: ["Balloon Décor", "Entrance Décor"],
  },
  {
    icon: "speaker",
    title: "Entertainment",
    desc: "Find the perfect venue for your celebration, from banquet halls and luxury hotels to resorts, private villas, rooftop spaces, and outdoor venues that suit your event size and style.",
    col1: ["Live Music", "Kids Entertainment"],
    col2: ["Anchor / Emcee", "Games"],
  },
  {
    icon: "camera",
    title: "Photography",
    desc: "Find the perfect venue for your celebration, from banquet halls and luxury hotels to resorts, private villas, rooftop spaces, and outdoor venues that suit your event size and style.",
    col1: ["Event Photography", "Cinematic Videos"],
    col2: ["Highlight Reels", "Drone Coverage"],
  },
  {
    icon: "hospitality",
    title: "Catering & Hospitality",
    desc: "Find the perfect venue for your celebration, from banquet halls and luxury hotels to resorts, private villas, rooftop spaces, and outdoor venues that suit your event size and style.",
    col1: ["Live Counters", "Custom Menus"],
    col2: ["Guest Logistics", "Buffet Setup"],
  },
];

export default function CorporateServicesListSection({
  title = "End-to-End Corporate Event Management Services",
  subtitle = "Whether you're celebrating a birthday, anniversary, baby shower, housewarming, or private gathering, we provide end-to-end event planning services to ensure every detail is professionally managed from start to finish.",
  services = defaultServices,
}: CorporateServicesListSectionProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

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

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case "location":
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
        );
      case "flower":
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M12 2a4 4 0 0 0-4 4 4 4 0 0 0 4 4 4 4 0 0 0 4-4 4 4 0 0 0-4-4z"></path>
            <path d="M12 14a4 4 0 0 0-4 4 4 4 0 0 0 4 4 4 4 0 0 0 4-4z"></path>
            <path d="M2 12a4 4 0 0 0 4 4 4 4 0 0 0 4-4 4 4 0 0 0-4-4 4 4 0 0 0-4 4z"></path>
            <path d="M14 12a4 4 0 0 0 4 4 4 4 0 0 0 4-4 4 4 0 0 0-4-4 4 4 0 0 0-4 4z"></path>
          </svg>
        );
      case "speaker":
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="2" width="16" height="20" rx="2"></rect>
            <circle cx="12" cy="14" r="4"></circle>
            <line x1="12" y1="6" x2="12.01" y2="6"></line>
          </svg>
        );
      case "camera":
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
            <circle cx="12" cy="13" r="4"></circle>
          </svg>
        );
      default:
        return (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
          </svg>
        );
    }
  };

  return (
    <section className="py-5 bg-white corporate-services-list-section">
      <style>{`
        .corp-service-card-wrapper {
          width: calc((100% - 72px) / 4);
          flex-shrink: 0;
        }
        @media (max-width: 991px) {
          .corp-service-card-wrapper {
            width: calc((100% - 24px) / 2);
          }
        }
        @media (max-width: 575px) {
          .corp-service-card-wrapper {
            width: 100%;
          }
        }

        .corp-service-card {
          background: #ffffff;
          border-radius: 24px;
          padding: 24px 20px;
          display: flex;
          flex-direction: column;
          height: 100%;
          min-height: 342px;
          box-sizing: border-box;
          transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
          border: 1px solid #EAEAEA;
          box-shadow: 0px 2px 16px rgba(0, 0, 0, 0.04);
          cursor: pointer;
        }

        .corp-service-card:hover {
          border: 2px solid #F26633;
          box-shadow: 0px 4px 32px rgba(0, 0, 0, 0.12);
          transform: translateY(-2px);
        }

        .corp-icon-ring {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: linear-gradient(135deg, #FF703D 0%, #EB531C 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          flex-shrink: 0;
        }
      `}</style>

      <div className="container">
        {/* Title (32px, Book/400, #252525, Centered) */}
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

        {/* Subtitle Paragraph (14px, Jost, #4E5152, Centered) */}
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

        {/* Scrollable Services Cards Container (4 visible on desktop) */}
        <div
          ref={scrollRef}
          className="d-flex gap-4 overflow-x-auto pb-4 pt-1 flex-nowrap"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            scrollBehavior: "smooth",
          }}
        >
          {services.map((item, idx) => (
            <div key={idx} className="corp-service-card-wrapper">
              <div className="corp-service-card">
                {/* Top Orange Icon Ring */}
                <div className="corp-icon-ring">{renderIcon(item.icon)}</div>

                {/* Card Title (20px, Futura LT, #232323) */}
                <h3
                  className="mb-2"
                  style={{
                    fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                    fontWeight: 400,
                    fontSize: "20px",
                    lineHeight: "24px",
                    color: "#232323",
                  }}
                >
                  {item.title}
                </h3>

                {/* Card Description (12px, Jost, #4E5152) */}
                <p
                  className="mb-4"
                  style={{
                    fontFamily: "Jost, sans-serif",
                    fontWeight: 400,
                    fontSize: "12px",
                    lineHeight: "18px",
                    color: "#4E5152",
                  }}
                >
                  {item.desc}
                </p>

                {/* 2-Column Sub-features list in Purple (#634CE4) */}
                <div className="mt-auto row g-2">
                  <div className="col-6">
                    {item.col1.map((feat, fIdx) => (
                      <div
                        key={fIdx}
                        className="d-flex align-items-center gap-1 mb-1"
                        style={{
                          fontFamily: "Jost, sans-serif",
                          fontSize: "12px",
                          lineHeight: "18px",
                          color: "#634CE4",
                          whiteSpace: "nowrap",
                        }}
                      >
                        <span style={{ fontSize: "14px", lineHeight: "1" }}>·</span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="col-6">
                    {item.col2.map((feat, fIdx) => (
                      <div
                        key={fIdx}
                        className="d-flex align-items-center gap-1 mb-1"
                        style={{
                          fontFamily: "Jost, sans-serif",
                          fontSize: "12px",
                          lineHeight: "18px",
                          color: "#634CE4",
                          whiteSpace: "nowrap",
                        }}
                      >
                        <span style={{ fontSize: "14px", lineHeight: "1" }}>·</span>
                        <span>{feat}</span>
                      </div>
                    ))}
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
