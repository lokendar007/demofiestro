"use client";

import { useEffect, useRef, useState } from "react";

interface ServiceCard {
  title: string;
  desc: string;
  image?: string;
  icon?: string;
}

export interface WhyChooseFiestroSectionProps {
  data?: {
    title?: string;
    subtitle?: string;
    features?: {
      title?: string;
      desc?: string;
      description?: string;
      image?: string;
      icon?: string;
    }[];
  };
}

function isImageUrl(val?: string): boolean {
  if (!val || typeof val !== "string") return false;
  const s = val.trim();
  return (
    s.startsWith("http://") ||
    s.startsWith("https://") ||
    s.startsWith("data:") ||
    s.startsWith("/") ||
    /\.(png|jpg|jpeg|webp|svg|gif)$/i.test(s)
  );
}

export default function WhyChooseFiestroSection({ data }: WhyChooseFiestroSectionProps = {}) {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [activeDot, setActiveDot] = useState<number>(0);
  const [scrollDotsCount, setScrollDotsCount] = useState<number>(0);
  const [canScroll, setCanScroll] = useState<boolean>(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const defaultCards: ServiceCard[] = [
    {
      title: "End-to-End Wedding Planning",
      desc: "From venue selection and guest management to décor, entertainment, hospitality, and logistics, we manage every aspect of your wedding journey, ensuring a seamless celebration.",
    },
    {
      title: "Venue Selection & Booking",
      desc: "Helping you discover and secure the perfect royal palace, luxury heritage resort, or grand banquet hall in Jaipur tailored to your style and guest list.",
    },
    {
      title: "Customized Decor & Design",
      desc: "Transforming venues with extraordinary floral setups, royal palace themes, intricate drapery, and contemporary aesthetic lighting for magical celebrations.",
    },
    {
      title: "Guest Hospitality & Logistics",
      desc: "Managing airport transfers, hotel check-ins, welcome hampers, and personalized guest assistance to ensure your guests experience royal warmth.",
    },
    {
      title: "Entertainment & Artist Management",
      desc: "Curating top folk performers, celebrity artists, DJs, live bands, and traditional Rajasthani cultural troupes to keep your celebrations vibrant.",
    },
    {
      title: "Food & Catering Management",
      desc: "Crafting bespoke royal dining menus featuring authentic Rajasthani delicacies, gourmet international cuisines, and exquisite live food counters.",
    },
  ];

  const cards: ServiceCard[] = (data?.features && data.features.length > 0)
    ? data.features.map(f => {
      // Prioritize Card Icon Image (iconImage, icon if URL, imageSrc) over cover image
      const rawIconImg =
        ((f as any).iconImage && isImageUrl((f as any).iconImage) ? (f as any).iconImage.trim() : null) ||
        (f.icon && isImageUrl(f.icon) ? f.icon.trim() : null) ||
        ((f as any).icon_image && isImageUrl((f as any).icon_image) ? (f as any).icon_image.trim() : null) ||
        ((f as any).imageSrc && isImageUrl((f as any).imageSrc) ? (f as any).imageSrc.trim() : null) ||
        (f.image && isImageUrl(f.image) ? f.image.trim() : null);

      return {
        title: f.title || "",
        desc: f.desc || f.description || "",
        image: rawIconImg || undefined,
        icon: f.icon,
      };
    })
    : defaultCards;

  const sectionTitle = data?.title || "Why Choose Fiestro for Your Wedding Planning?";
  const sectionSubtitle = data?.subtitle || "Planning a destination wedding requires expertise, creativity, and flawless execution. At Fiestro Events, we specialize in creating unforgettable wedding experiences at India's most stunning destinations. From royal palaces and luxury resorts to beachfront venues and mountain retreats, our team handles every detail with precision and care.";

  const getCardStep = (container: HTMLElement) => {
    const card = container.firstElementChild as HTMLElement;
    if (!card) return 1;
    const nextCard = card.nextElementSibling as HTMLElement;
    if (nextCard) {
      return nextCard.offsetLeft - card.offsetLeft;
    }
    return card.offsetWidth + 20;
  };

  const calculateDots = () => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (maxScroll <= 8) {
        setCanScroll(false);
        setScrollDotsCount(0);
        return;
      }
      setCanScroll(true);
      const step = getCardStep(container);
      if (step > 0) {
        // Calculate the exact number of distinct scroll positions from 0 to maxScroll
        const stops = Math.min(cards.length, Math.round(maxScroll / step) + 1);
        setScrollDotsCount(Math.max(1, stops));
      } else {
        setScrollDotsCount(cards.length);
      }
    }
  };

  useEffect(() => {
    calculateDots();
    const handleResize = () => calculateDots();
    window.addEventListener("resize", handleResize);
    const timer = setTimeout(calculateDots, 120);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
  }, [cards]);

  const handleScroll = () => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (maxScroll <= 8 || scrollDotsCount <= 1) {
        setActiveDot(0);
        return;
      }
      if (container.scrollLeft >= maxScroll - 12) {
        setActiveDot(scrollDotsCount - 1);
        return;
      }
      const step = getCardStep(container);
      const dotIndex = Math.min(
        scrollDotsCount - 1,
        Math.max(0, Math.round(container.scrollLeft / step))
      );
      setActiveDot(dotIndex);
    }
  };

  const handleDotClick = (dotIndex: number) => {
    setActiveDot(dotIndex);
    if (sliderRef.current) {
      const container = sliderRef.current;
      const step = getCardStep(container);
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (maxScroll <= 0) return;
      const isLast = dotIndex === scrollDotsCount - 1;
      const targetScroll = isLast ? maxScroll : Math.min(maxScroll, step * dotIndex);
      sliderRef.current.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="top-bottom-space why-fiestro-section">
      <div className="container-width">
        {/* Section Title & Subtitle */}
        <h2 className="why-fiestro-title">
          {sectionTitle}
        </h2>
        {sectionSubtitle && (
          <p className="why-fiestro-subtitle">
            {sectionSubtitle}
          </p>
        )}

        {/* Cards Slider Row */}
        <div
          className="why-fiestro-slider-row"
          ref={sliderRef}
          onScroll={handleScroll}
        >
          {cards.map((item, idx) => (
            <div key={idx} className="why-fiestro-card-col">
              <div
                className={`why-fiestro-card ${activeCard === idx ? "active" : ""}`}
                onMouseEnter={() => setActiveCard(idx)}
                onMouseLeave={() => setActiveCard(null)}
                onClick={() => setActiveCard(activeCard === idx ? null : idx)}
              >
                <div className="why-fiestro-icon-wrapper">
                  {item.icon && typeof item.icon === "string" && item.icon.trim().startsWith("<svg") ? (
                    <span
                      style={{
                        display: "inline-flex",
                        width: "22px",
                        height: "22px",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                      dangerouslySetInnerHTML={{ __html: item.icon }}
                    />
                  ) : item.icon && item.icon.startsWith("bi-") ? (
                    <i
                      className={`bi ${item.icon}`}
                      style={{ fontSize: "20px" }}
                    ></i>
                  ) : item.image ? (
                    <img
                      src={encodeURI(item.image)}
                      alt={item.title}
                      style={{
                        width: "22px",
                        height: "22px",
                        objectFit: "contain",
                      }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/img/delhi-gate.png";
                      }}
                    />
                  ) : (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                      <path d="M9 18h6" />
                      <path d="M10 22h4" />
                    </svg>
                  )}
                </div>
                <h3 className="why-fiestro-card-title">{item.title}</h3>
                <p className="why-fiestro-card-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Dots Pagination: ONLY show when content can actually scroll, with exact number of scroll stops */}
        {canScroll && scrollDotsCount > 1 && (
          <div className="why-fiestro-dots">
            {Array.from({ length: scrollDotsCount }).map((_, dotIdx) => (
              <span
                key={dotIdx}
                className={`why-fiestro-dot ${activeDot === dotIdx ? "active" : ""}`}
                onClick={() => handleDotClick(dotIdx)}
                title={`Page ${dotIdx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
