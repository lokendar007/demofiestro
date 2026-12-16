"use client";

import { useRef, useState } from "react";

export interface ReachOption {
  title: string;
  desc: string;
  imageSrc?: string;
}

export interface JaisalmerHowToReachSectionProps {
  title?: string;
  subtitle?: string;
  options?: ReachOption[];
  sideImageSrc?: string;
}

const defaultOptions: ReachOption[] = [
  {
    title: "By Bus",
    desc: "Jaisalmer is well-connected by smooth national highways with regular luxury Volvo sleeper buses, private cabs, and self-drive cars operating daily from Jaipur, Jodhpur, Bikaner, and Ahmedabad.",
  },
  {
    title: "By Train",
    desc: "Jaisalmer Railway Station (JSM) is well-connected with direct superfast and express trains operating daily from New Delhi, Jaipur, Jodhpur, Bikaner, and Mumbai.",
  },
  {
    title: "By Air",
    desc: "Jaisalmer Airport (JSA) operates direct seasonal flights connecting major Indian metros. Nearby Jodhpur Airport (JDH), located 280 km away, offers frequent daily direct flights from Mumbai, Delhi, Bengaluru, and Ahmedabad.",
  },
];

export default function JaisalmerHowToReachSection({
  title = "How to Reach Jaisalmer for Your Wedding",
  subtitle = "One of the biggest advantages of planning a destination wedding in Jaisalmer is its excellent connectivity. The city is easily accessible by air, rail, and road, allowing guests from across India and abroad to travel comfortably.",
  options = defaultOptions,
  sideImageSrc = "/img/reach-kaisalmer.png",
}: JaisalmerHowToReachSectionProps) {
  const [activeDot, setActiveDot] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const totalDots = options.length;

  const getIcon = (titleText: string) => {
    const t = titleText.toLowerCase();
    if (t.includes("bus")) {
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-1.1 0-2 .9-2 2v7c0 .6.4 1 1 1h2" />
          <circle cx="7.5" cy="17.5" r="2.5" />
          <circle cx="16.5" cy="17.5" r="2.5" />
          <path d="M16 10H3" />
        </svg>
      );
    }
    if (t.includes("train")) {
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="4" y="3" width="16" height="13" rx="2" />
          <path d="M4 11h16" />
          <circle cx="8" cy="15" r="1" />
          <circle cx="16" cy="15" r="1" />
          <path d="m8 19-3 3" />
          <path d="m16 19 3 3" />
        </svg>
      );
    }
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3.5c-.5-.5-2.5 0-4 1.5L13.5 8.5 5.3 6.7c-.5-.1-.9.1-1.2.5l-.6.8c-.2.3-.2.8.1 1.1l4.6 4.6-2.5 2.5-2.3-.6c-.3-.1-.7 0-.9.3l-.4.5c-.2.3-.1.7.2 1l2.5 2.5c.3.3.7.4 1 .2l.5-.4c.3-.2.4-.6.3-.9l-.6-2.3 2.5-2.5 4.6 4.6c.3.3.8.3 1.1.1l.8-.6c.4-.3.6-.7.5-1.2Z" />
      </svg>
    );
  };

  const isClickingRef = useRef<boolean>(false);

  const handleDotClick = (dotIndex: number) => {
    setActiveDot(dotIndex);
    if (sliderRef.current) {
      const container = sliderRef.current;
      const targetCard = container.children[dotIndex] as HTMLElement;
      if (targetCard) {
        isClickingRef.current = true;
        if (typeof window !== "undefined" && window.innerWidth <= 991) {
          const targetLeft = targetCard.offsetLeft - container.offsetLeft;
          container.scrollTo({
            left: Math.max(0, targetLeft),
            behavior: "smooth",
          });
        } else {
          let targetTop = targetCard.offsetTop - container.offsetTop;
          if (dotIndex === totalDots - 1) {
            targetTop = container.scrollHeight - container.clientHeight;
          }
          container.scrollTo({
            top: Math.max(0, targetTop),
            behavior: "smooth",
          });
        }
        setTimeout(() => {
          isClickingRef.current = false;
        }, 500);
      }
    }
  };

  const handleScroll = () => {
    if (isClickingRef.current) return;
    if (sliderRef.current) {
      const container = sliderRef.current;

      if (typeof window !== "undefined" && window.innerWidth <= 991) {
        const scrollLeft = container.scrollLeft;
        const isAtEnd =
          Math.ceil(scrollLeft + container.clientWidth) >=
          container.scrollWidth - 10;
        if (isAtEnd) {
          setActiveDot(totalDots - 1);
          return;
        }

        const cards = Array.from(container.children) as HTMLElement[];
        if (cards.length > 0) {
          let closestIdx = 0;
          let minDistance = Infinity;
          cards.forEach((card, idx) => {
            const cardLeft = card.offsetLeft - container.offsetLeft;
            const distance = Math.abs(cardLeft - scrollLeft);
            if (distance < minDistance) {
              minDistance = distance;
              closestIdx = idx;
            }
          });
          setActiveDot(closestIdx);
        }
      } else {
        // Check if user scrolled near the bottom
        const isAtBottom =
          Math.ceil(container.scrollTop + container.clientHeight) >=
          container.scrollHeight - 10;
        if (isAtBottom) {
          setActiveDot(totalDots - 1);
          return;
        }

        const cards = Array.from(container.children) as HTMLElement[];
        if (cards.length > 0) {
          const scrollTop = container.scrollTop;
          let closestIdx = 0;
          let minDistance = Infinity;
          cards.forEach((card, idx) => {
            const cardTop = card.offsetTop - container.offsetTop;
            const distance = Math.abs(cardTop - scrollTop);
            if (distance < minDistance) {
              minDistance = distance;
              closestIdx = idx;
            }
          });
          setActiveDot(closestIdx);
        }
      }
    }
  };

  return (
    <section className="jaisalmer-reach-section py-5">
      <div className="container-width-1">
        {/* Section Heading & Subtitle */}
        <h2 className="mussoorie-section-title">{title}</h2>
        <p className="mussoorie-section-subtitle">{subtitle}</p>

        <div className="row align-items-center g-4 mt-2">
          {/* Left Column: Brush Stroke Image */}
          <div className="col-12 col-lg-6 text-center">
            <div className="jaisalmer-reach-img-wrapper">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sideImageSrc}
                alt="How to Reach Jaisalmer Wedding"
                className="img-fluid jaisalmer-reach-img"
                loading="eager"
              />
            </div>
          </div>

          {/* Right Column: Vertical Slider + Vertical Pagination Dots */}
          <div className="col-12 col-lg-6 pr-80">
            <div className="jaisalmer-reach-wrapper d-flex align-items-center gap-3 position-relative">
              {/* Vertical Pagination Dots */}
              <div className="jaisalmer-vertical-dots">
                {Array.from({ length: totalDots }).map((_, dotIdx) => (
                  <span
                    key={dotIdx}
                    className={`jaisalmer-vertical-dot ${
                      activeDot === dotIdx ? "active" : ""
                    }`}
                    onClick={() => handleDotClick(dotIdx)}
                  />
                ))}
              </div>

              {/* Vertical Card Slider */}
              <div
                className="jaisalmer-reach-slider"
                ref={sliderRef}
                onScroll={handleScroll}
              >
                {options.map((item, idx) => {
                  return (
                    <div
                      key={idx}
                      className={`jaisalmer-reach-card ${
                        activeDot === idx ? "active" : ""
                      }`}
                      onClick={() => handleDotClick(idx)}
                    >
                      {/* Top Header Row with Icon & Title */}
                      <div className="d-flex align-items-center mb-2">
                        <div className="jaisalmer-reach-icon-box">
                          {item.imageSrc ? (
                            item.imageSrc.trim().startsWith("<svg") ? (
                              <span
                                style={{
                                  display: "inline-flex",
                                  width: 24,
                                  height: 24,
                                  alignItems: "center",
                                  justifyContent: "center",
                                  color: "#ffffff",
                                  filter: "brightness(0) invert(1)",
                                }}
                                dangerouslySetInnerHTML={{ __html: item.imageSrc }}
                              />
                            ) : (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={item.imageSrc}
                                alt={item.title}
                                style={{
                                  width: "24px",
                                  height: "24px",
                                  objectFit: "contain",
                                  display: "block",
                                  filter: "brightness(0) invert(1)",
                                }}
                              />
                            )
                          ) : (
                            getIcon(item.title)
                          )}
                        </div>
                        <h3 className="jaisalmer-reach-card-title ms-3 mb-0">
                          {item.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="jaisalmer-reach-card-desc"> {item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
