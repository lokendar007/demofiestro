"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import { HomeServicesSection } from "@/services/pagesService";

interface ServicesSectionProps {
  data?: HomeServicesSection;
}

function isValidImageSrc(src?: string): boolean {
  if (!src || typeof src !== "string") return false;
  const trimmed = src.trim();
  if (
    trimmed.startsWith("bi-") ||
    trimmed.startsWith("bi ") ||
    trimmed.startsWith("fa-") ||
    trimmed.startsWith("fa ") ||
    trimmed.startsWith("ri-") ||
    trimmed.startsWith("icon-")
  ) {
    return false;
  }
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:image/")
  ) {
    return true;
  }
  return false;
}

export default function ServicesSection({ data }: ServicesSectionProps) {
  const sectionTitle = data?.title || "Comprehensive Wedding & Event Planning Services";
  const sectionSubtitle =
    data?.description ||
    "Fiestro Events offers complete wedding planning, destination wedding management, corporate event planning, venue selection, décor design, entertainment coordination, hospitality management, and bespoke celebration experiences across India and international destinations. Our expert team ensures every event is flawlessly planned and beautifully executed.";
  const buttonText = data?.button_text || "Talk to Our Event Experts";
  const buttonLink = data?.button_link || "/contact-us";

  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const [activeMobileDot, setActiveMobileDot] = useState<number>(0);

  const defaultServicesList = [
    {
      title: "Destination Weddings",
      desc: "Plan unforgettable celebrations at stunning locations with complete destination wedding planning, venue selection, guest management, décor, and hospitality services.",
      svg: (
        <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor" style={{ display: "inline-block", verticalAlign: "middle" }}>
          <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0M2.04 4.326c.325 1.329 2.532 2.54 3.717 3.19.48.263.793.434.743.484q-.121.12-.242.234c-.416.396-.787.749-.758 1.266.035.634.618.824 1.214 1.017.577.188 1.168.38 1.286.983.082.417-.075.988-.22 1.52-.215.782-.406 1.48.22 1.48 1.5-.5 3.798-3.186 4-5 .138-1.243-2-2-3.5-2.5-.478-.16-.755.081-.99.284-.172.15-.322.279-.51.216-.445-.148-2.5-2-1.5-2.5.78-.39.952-.171 1.227.182.078.099.163.208.273.318.609.304.662-.132.723-.633.039-.322.081-.671.277-.867.434-.434 1.265-.791 2.028-1.12.712-.306 1.365-.587 1.579-.88A7 7 0 1 1 2.04 4.327Z"/>
        </svg>
      )
    },
    {
      title: "Wedding Planning",
      desc: "Plan unforgettable celebrations at stunning locations with complete destination wedding planning, venue selection, guest management, décor, and hospitality services.",
      svg: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline-block", verticalAlign: "middle" }}>
          <path d="M12 5c-1-1.5-2.5-1.5-3.5 0L12 8.5l3.5-3.5c-1-1.5-2.5-1.5-3.5 0z" fill="currentColor" />
          <circle cx="8" cy="13" r="2" />
          <circle cx="16" cy="13" r="2" />
          <path d="M4 19a4 4 0 0 1 8 0" />
          <path d="M12 19a4 4 0 0 1 8 0" />
        </svg>
      )
    },
    {
      title: "Corporate Events",
      desc: "Plan unforgettable celebrations at stunning locations with complete destination wedding planning, venue selection, guest management, décor, and hospitality services.",
      svg: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline-block", verticalAlign: "middle" }}>
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      )
    },
    {
      title: "Venue Selection",
      desc: "Plan unforgettable celebrations at stunning locations with complete destination wedding planning, venue selection, guest management, décor, and hospitality services.",
      svg: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline-block", verticalAlign: "middle" }}>
          <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
          <line x1="9" y1="22" x2="9" y2="16" />
          <line x1="15" y1="22" x2="15" y2="16" />
          <line x1="9" y1="16" x2="15" y2="16" />
          <path d="M8 6h2M14 6h2M8 10h2M14 10h2" />
        </svg>
      )
    },
    {
      title: "Wedding Décor & Design",
      desc: "Plan unforgettable celebrations at stunning locations with complete destination wedding planning, venue selection, guest management, décor, and hospitality services.",
      svg: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline-block", verticalAlign: "middle" }}>
          <path d="M4 22V10a8 8 0 0 1 16 0v12" />
          <path d="M4 10c2-1 6-1 8 0s6 1 8 0" />
          <path d="M4 14c2-1 6-1 8 0s6 1 8 0" />
        </svg>
      )
    },
    {
      title: "Entertainment & Hospitality",
      desc: "Plan unforgettable celebrations at stunning locations with complete destination wedding planning, venue selection, guest management, décor, and hospitality services.",
      svg: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline-block", verticalAlign: "middle" }}>
          <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
        </svg>
      )
    },
    {
      title: "Pre-Wedding Photography",
      desc: "Plan unforgettable celebrations at stunning locations with complete destination wedding planning, venue selection, guest management, décor, and hospitality services.",
      svg: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline-block", verticalAlign: "middle" }}>
          <circle cx="12" cy="12" r="10" />
          <line x1="14.31" y1="8" x2="20.05" y2="17.94" />
          <line x1="9.69" y1="8" x2="21.17" y2="8" />
          <line x1="7.38" y1="12" x2="13.12" y2="2.06" />
          <line x1="9.69" y1="16" x2="3.95" y2="6.06" />
          <line x1="14.31" y1="16" x2="2.83" y2="16" />
          <line x1="16.62" y1="12" x2="10.88" y2="21.94" />
        </svg>
      )
    },
    {
      title: "Social Events",
      desc: "Plan unforgettable celebrations at stunning locations with complete destination wedding planning, venue selection, guest management, décor, and hospitality services.",
      svg: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline-block", verticalAlign: "middle" }}>
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    }
  ];

  const getFallbackSvg = (title: string, index: number) => {
    const t = (title || "").toLowerCase();
    if (t.includes("destination") || t.includes("global") || t.includes("world")) {
      return defaultServicesList[0].svg;
    }
    if (t.includes("wedding planning") || t.includes("planning") || t.includes("ring")) {
      return defaultServicesList[1].svg;
    }
    if (t.includes("corporate") || t.includes("business") || t.includes("event")) {
      return defaultServicesList[2].svg;
    }
    if (t.includes("venue") || t.includes("hall") || t.includes("hotel") || t.includes("palace")) {
      return defaultServicesList[3].svg;
    }
    if (t.includes("decor") || t.includes("décor") || t.includes("design") || t.includes("theme")) {
      return defaultServicesList[4].svg;
    }
    if (t.includes("entertainment") || t.includes("hospitality") || t.includes("music") || t.includes("artist")) {
      return defaultServicesList[5].svg;
    }
    if (t.includes("photo") || t.includes("shoot") || t.includes("video") || t.includes("camera")) {
      return defaultServicesList[6].svg;
    }
    if (t.includes("social") || t.includes("party") || t.includes("celebration")) {
      return defaultServicesList[7].svg;
    }
    return defaultServicesList[index % defaultServicesList.length].svg;
  };

  const renderIcon = (service: {
    icon?: string;
    iconImage?: string;
    image?: string;
    svg?: React.ReactNode;
    title: string;
  }) => {
    const iconSrc = service.icon || service.iconImage || service.image;
    if (!iconSrc) {
      return service.svg || null;
    }

    const trimmed = typeof iconSrc === "string" ? iconSrc.trim() : "";

    // Inline SVG markup
    if (trimmed.startsWith("<svg") && trimmed.includes("</svg>")) {
      return (
        <span
          style={{
            width: "26px",
            height: "26px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          dangerouslySetInnerHTML={{ __html: trimmed }}
        />
      );
    }

    // CSS class icon (Bootstrap, FontAwesome, Remix)
    if (
      trimmed.startsWith("bi-") ||
      trimmed.startsWith("bi ") ||
      trimmed.startsWith("fa-") ||
      trimmed.startsWith("fa ") ||
      trimmed.startsWith("ri-")
    ) {
      const iconClass = trimmed.startsWith("bi-") ? `bi ${trimmed}` : trimmed;
      return <i className={iconClass} style={{ fontSize: "1.3rem" }}></i>;
    }

    // Image/SVG URL (supports S3 URLs with spaces)
    if (isValidImageSrc(trimmed)) {
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={encodeURI(trimmed)}
          alt={service.title}
          width={26}
          height={26}
          style={{ width: "26px", height: "26px", objectFit: "contain", display: "block" }}
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = "none";
          }}
        />
      );
    }

    return service.svg || null;
  };

  const servicesList = data?.services && data.services.length > 0
    ? data.services.map((s, idx) => {
        const title =
          s.title ||
          (s as any).name ||
          defaultServicesList[idx % defaultServicesList.length]?.title ||
          `Service ${idx + 1}`;
        const desc =
          s.description ||
          (s as any).desc ||
          (s as any).paragraph ||
          defaultServicesList[idx % defaultServicesList.length]?.desc ||
          "";
        const icon =
          s.icon ||
          s.iconImage ||
          (s as any).icon_url ||
          (s as any).iconUrl ||
          s.image;
        const linkUrl = s.linkUrl || s.link || (s as any).url || (s as any).pageUrl;
        return {
          title,
          desc,
          description: desc,
          icon,
          iconImage: s.iconImage,
          image: s.image,
          linkUrl,
          svg: getFallbackSvg(title, idx),
        };
      })
    : defaultServicesList.map((s) => ({
        ...s,
        description: s.desc,
        icon: undefined,
        iconImage: undefined,
        image: undefined,
        linkUrl: undefined,
      }));

  const handleMobileScroll = () => {
    if (mobileScrollRef.current) {
      const container = mobileScrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      const cardWidth = card ? card.offsetWidth + 14 : 1;
      const dotIndex = Math.min(
        servicesList.length - 1,
        Math.max(0, Math.round(container.scrollLeft / cardWidth))
      );
      setActiveMobileDot(dotIndex);
    }
  };

  const handleMobileDotClick = (idx: number) => {
    setActiveMobileDot(idx);
    if (mobileScrollRef.current) {
      const container = mobileScrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      const cardWidth = card ? card.offsetWidth + 14 : 1;
      container.scrollTo({
        left: cardWidth * idx,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="top-bottom-space services-section">
      <div className="container-width">
        <div className="row justify-content-center mb-4 mb-md-5">
          <div className="col-12 col-lg-10 text-center">
            <h2 className="services-title mb-3">
              {sectionTitle}
            </h2>
            <p className="services-subtitle">
              {sectionSubtitle}
            </p>
          </div>
        </div>

        {/* Desktop View (>= 768px): 8-card grid */}
        <div className="d-none d-md-block">
          <div className="row g-4 justify-content-center mb-5">
            {servicesList.map((service, idx) => (
              <div key={idx} className="col-12 col-md-6 col-lg-3">
                <div className="service-card">
                  <div className="service-icon-box">
                    {renderIcon(service)}
                  </div>
                  <h3 className="service-card-title">
                    {service.linkUrl ? (
                      <Link href={service.linkUrl} className="text-decoration-none text-reset">
                        {service.title}
                      </Link>
                    ) : (
                      service.title
                    )}
                  </h3>
                  <p className="service-card-desc">{service.desc}</p>
                  {service.linkUrl && (
                    <Link href={service.linkUrl} className="service-view-more mt-auto pt-3">
                      <span>View Details</span>
                      <i className="bi bi-arrow-right"></i>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href={buttonLink} className="btn btn-services-cta">
              {buttonText}
            </Link>
          </div>
        </div>

        {/* Mobile View (< 768px): Horizontal Carousel matching design */}
        <div className="d-block d-md-none">
          <div
            ref={mobileScrollRef}
            onScroll={handleMobileScroll}
            className="services-mobile-slider"
          >
            {servicesList.map((service, idx) => (
              <div key={idx} className="services-mobile-card-col">
                <div className="service-card services-mobile-card">
                  <div className="service-icon-box">
                    {renderIcon(service)}
                  </div>
                  <h3 className="service-card-title">
                    {service.linkUrl ? (
                      <Link href={service.linkUrl} className="text-decoration-none text-reset">
                        {service.title}
                      </Link>
                    ) : (
                      service.title
                    )}
                  </h3>
                  <p className="service-card-desc">{service.desc}</p>
                  {service.linkUrl && (
                    <Link href={service.linkUrl} className="service-view-more mt-auto pt-3">
                      <span>View Details</span>
                      <i className="bi bi-arrow-right"></i>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Centered Pagination Dots (Active orange pill + inactive grey circles for all cards) */}
          {servicesList.length > 1 && (
            <div className="services-mobile-pagination">
              {servicesList.map((_, dotIdx) => {
                const isActive = activeMobileDot === dotIdx;
                return (
                  <button
                    key={dotIdx}
                    onClick={() => handleMobileDotClick(dotIdx)}
                    aria-label={`Service Slide ${dotIdx + 1}`}
                    className={`services-dot ${isActive ? "active" : ""}`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
