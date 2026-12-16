"use client";

import { useState, useRef, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  HomeDestinationsSection,
  DestinationTab,
  DestinationCard,
} from "@/services/pagesService";

const FALLBACK_TABS: DestinationTab[] = [
  {
    tabName: "India",
    cards: [
      {
        title: "Jaipur, Rajasthan",
        description:
          "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
        image:
          "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/147/7e5ee143-b69c-4d5a-956a-70395587968a-Jaipur.webp",
        linkUrl: "/destination-wedding-planner-in-jaipur",
      },
      {
        title: "Udaipur, Rajasthan",
        description:
          "Serene lakes and romantic palaces make Udaipur the ultimate destination for couples.",
        image:
          "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/147/3cade2fd-cba6-4d13-ae9a-0e831aecb6ef-Udaipur (1).webp",
        linkUrl: "/destination-wedding-planner-in-udaipur",
      },
      {
        title: "Pushkar, Rajasthan",
        description:
          "Peaceful temples and scenic lake backdrops for a traditional, soulful wedding vibe.",
        image:
          "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/147/061ca679-b195-465d-8ca3-2399270c1ea2-Pushkar.webp",
        linkUrl: "/destinations/pushkar",
      },
      {
        title: "Jaisalmer, Rajasthan",
        description:
          "Golden sands, majestic forts, and rich heritage create a magical desert wedding experience.",
        image:
          "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/147/f6769112-27b4-4ffc-957f-f53b8f4fb9d1-jaisalmer.webp",
        linkUrl: "/destination-wedding-planner-in-jaisalmer",
      },
      {
        title: "New Delhi",
        description:
          "Grand wedding halls, modern amenities, and vibrant culture make New Delhi a premier choice.",
        image:
          "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/147/1d4449f5-cf4f-4769-8356-734a35cd8d88-Delhi.webp",
        linkUrl: "/destination-wedding-planner-in-delhi",
      },
      {
        title: "Goa Beachfront",
        description:
          "Sun-kissed beaches, beautiful sunsets, and tropical vibes for a perfect seaside wedding.",
        image: "/img/fiestro-destination-3.png",
        linkUrl: "/destination-wedding-planner-in-goa",
      },
      {
        title: "Agra, Uttar Pradesh",
        description:
          "Celebrate your love in the city of the Taj Mahal with breathtaking heritage backdrops.",
        image: "/img/fiestro-destination-5.png",
        linkUrl: "/destinations/agra",
      },
      {
        title: "Mumbai, Maharashtra",
        description:
          "Luxe coastal venues, premium hotels, and energetic city vibes for an urban wedding.",
        image: "/img/fiestro-destination-5.png",
        linkUrl: "/destinations/mumbai",
      },
      {
        title: "Shimla, Hills",
        description:
          "Snow-capped peaks, pine forests, and cool mountain air for a dreamy hill station wedding.",
        image: "/img/fiestro-destination-5.png",
        linkUrl: "/destinations/shimla",
      },
      {
        title: "Bengaluru, Karnataka",
        description:
          "Beautiful garden venues, pleasant year-round weather, and modern premium setups.",
        image: "/img/fiestro-destination-4.png",
        linkUrl: "/destinations/bengaluru",
      },
    ],
  },
  {
    tabName: "International",
    cards: [
      {
        title: "Abu Dhabi, UAE",
        description:
          "Timeless architecture, historic villas, and romantic vibes for a classic European wedding.",
        image:
          "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/ac905cdc-3df0-4748-83e9-c4ab1ce6f2bb-Abu dhabi.webp",
        linkUrl: "/destinations/rome",
      },
      {
        title: "Dubai, UAE",
        description:
          "Ultra-luxury resorts, sky-high wedding venues, and majestic desert wedding setups.",
        image:
          "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/38b4c880-2019-4fae-86fe-20bbd8392ce3-Dubai.webp",
        linkUrl: "/destinations/paris",
      },
      {
        title: "Maldives",
        description:
          "Turquoise waters, luxury overwater villas, and tropical sunsets for the perfect beach wedding.",
        image:
          "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/b4df7d1e-16b7-4dbf-a968-55374499473b-Maldivas.webp",
        linkUrl: "/destinations/dubai",
      },
      {
        title: "Bali, Indonesia",
        description:
          "Lush tropical forests, serene sea temples, and exotic cliffside wedding venues.",
        image:
          "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/ac50b136-5f5b-48b5-beb3-acdf0ca5f95e-Indonesia.webp",
        linkUrl: "/destinations/bali",
      },
      {
        title: "Vietnam",
        description:
          "Turquoise waters, luxury overwater villas, and tropical sunsets for the perfect beach wedding.",
        image:
          "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/60326fa5-3b23-452c-a719-54a1d521833a-Vietnam.webp",
        linkUrl: "/destinations/maldives",
      },
      {
        title: "Algeria",
        description:
          "Historic royal halls, beautiful riverfront views, and classic British charm.",
        image:
          "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/44c15161-ac6c-4050-aa85-fcf21e87ce75-Algeria.webp",
        linkUrl: "/destinations/london",
      },
      {
        title: "New York, USA",
        description:
          "Beautiful cherry blossom gardens, traditional shrines, and futuristic city skylines.",
        image:
          "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/1a430349-3693-42f1-9b2e-ebbbd3b11cf3-New york.webp",
        linkUrl: "/destinations/tokyo",
      },
      {
        title: "Afghanistan",
        description:
          "Iconic Central Park views, premium rooftop terraces, and Manhattan style weddings.",
        image:
          "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/539ff141-5522-4426-ac7d-58099acb1e11-Afganisthan.webp",
        linkUrl: "/destinations/new-york",
      },
      {
        title: "Brazil",
        description:
          "Stunning harbor views, modern beach resorts, and pleasant sunny celebrations.",
        image:
          "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/a5530277-d4c9-4f82-9df1-32ec96b55e57-Brazil.webp",
        linkUrl: "/destinations/sydney",
      },
      {
        title: "Thailand",
        description:
          "Majestic Table Mountain views, beautiful vineyards, and oceanside venues.",
        image:
          "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/22fafe43-79a7-4ccd-a9b5-b1114fe89558-Thailand.webp",
        linkUrl: "/destinations/cape-town",
      },
    ],
  },
];

interface DestinationCardItemProps {
  card: DestinationCard;
  isTall?: boolean;
  isMobile?: boolean;
}

function DestinationCardItem({
  card,
  isTall = false,
  isMobile = false,
}: DestinationCardItemProps) {
  const [imgSrc, setImgSrc] = useState<string>(
    card.image || "/img/fiestro-destination-5.png"
  );

  useEffect(() => {
    setImgSrc(card.image || "/img/fiestro-destination-5.png");
  }, [card.image]);

  const href = card.linkUrl || card.link || "";

  const renderIcon = () => {
    const icon = card.icon || card.iconImage;
    if (
      icon &&
      (icon.startsWith("http") ||
        icon.startsWith("/") ||
        icon.endsWith(".svg") ||
        icon.endsWith(".png") ||
        icon.endsWith(".webp"))
    ) {
      return (
        <img
          src={icon}
          alt=""
          style={{ width: "20px", height: "20px", objectFit: "contain" }}
        />
      );
    }
    if (icon && !icon.includes("arrow")) {
      return <i className={icon} style={{ color: "#232323", fontSize: "1.2rem" }}></i>;
    }
    return (
      <img
        src="/arrow_outward.svg"
        alt=""
        style={{ width: "20px", height: "20px", objectFit: "contain" }}
      />
    );
  };

  const cardInner = (
    <>
      <img
        src={imgSrc}
        alt={card.title || "Destination"}
        className="dest-card-image"
        loading="lazy"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          borderRadius: "inherit",
          zIndex: 1,
        }}
        onError={() => {
          if (imgSrc !== "/img/fiestro-destination-5.png") {
            setImgSrc("/img/fiestro-destination-5.png");
          }
        }}
      />
      <div
        className="dest-card-overlay"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: isMobile ? "65%" : "70%",
          background:
            "linear-gradient(to top, rgba(0, 0, 0, 0.88) 0%, rgba(0, 0, 0, 0.45) 50%, transparent 100%)",
          zIndex: 2,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          padding: isMobile ? "20px 18px" : "24px",
          borderRadius: "inherit",
          boxSizing: "border-box",
        }}
      >
        <div
          className="dest-card-info"
          style={{
            color: "#ffffff",
            maxWidth: "76%",
            textAlign: "left",
          }}
        >
          <h3
            style={{
              color: "#ffffff",
              fontSize: isMobile ? "1.25rem" : "1.35rem",
              fontWeight: 500,
              marginBottom: "6px",
              lineHeight: 1.25,
            }}
          >
            {card.title}
          </h3>
          {card.description && (
            <p
              style={{
                color: "rgba(255, 255, 255, 0.85)",
                fontSize: isMobile ? "0.82rem" : "15px",
                lineHeight: 1.35,
                margin: 0,
              }}
            >
              {card.description}
            </p>
          )}
        </div>
        <span
          className="dest-card-btn"
          style={{
            width: isMobile ? "46px" : "48px",
            height: isMobile ? "46px" : "48px",
            borderRadius: "50%",
            backgroundColor: "#ffffff",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            flexShrink: 0,
            marginLeft: "10px",
            zIndex: 3,
          }}
          aria-hidden="true"
        >
          {renderIcon()}
        </span>
      </div>
    </>
  );

  const containerClassName = `dest-card text-decoration-none d-block position-relative ${
    isMobile ? "dest-mobile-card" : ""
  } ${isTall ? "flex-grow-1" : ""}`;

  const containerStyle: React.CSSProperties = isTall
    ? {
        minHeight: "480px",
        width: "100%",
        display: "block",
        position: "relative",
        borderRadius: "20px",
        overflow: "hidden",
      }
    : isMobile
    ? {
        height: "400px",
        minHeight: "400px",
        width: "100%",
        display: "block",
        position: "relative",
        borderRadius: "20px",
        overflow: "hidden",
      }
    : {
        height: "228px",
        width: "100%",
        display: "block",
        position: "relative",
        borderRadius: "20px",
        overflow: "hidden",
      };

  if (href && href !== "#") {
    return (
      <Link
        href={href}
        className={containerClassName}
        style={containerStyle}
        aria-label={`Explore ${card.title}`}
      >
        {cardInner}
      </Link>
    );
  }

  return (
    <div className={containerClassName} style={containerStyle}>
      {cardInner}
    </div>
  );
}

interface DestinationsSectionProps {
  data?: HomeDestinationsSection;
}

export default function DestinationsSection({ data }: DestinationsSectionProps) {
  const tabs: DestinationTab[] = useMemo(() => {
    if (data?.tabs && data.tabs.length > 0) {
      return data.tabs;
    }
    if (data?.destinations && data.destinations.length > 0) {
      return [
        {
          tabName: "Destinations",
          cards: data.destinations,
        },
      ];
    }
    return FALLBACK_TABS;
  }, [data?.tabs, data?.destinations]);

  const [activeTabIndex, setActiveTabIndex] = useState<number>(0);
  const [activePage, setActivePage] = useState<number>(0);
  const [activeMobileDot, setActiveMobileDot] = useState<number>(0);
  const [fadeState, setFadeState] = useState<boolean>(false);
  const mobileScrollRef = useRef<HTMLDivElement>(null);

  const sectionTitle = data?.title || "Fiestro Destination";
  const sectionSubtitle =
    data?.description ||
    "Fiestro Events is continuously exploring iconic wedding destinations across India and internationally, bringing couples unique venues and unforgettable experiences. From royal palaces and luxury resorts to exotic beaches and scenic mountain retreats, we turn dream weddings into reality with expert planning, creativity, and flawless execution.";

  const currentTab = tabs[activeTabIndex] || tabs[0] || { tabName: "India", cards: [] };
  const allCards = currentTab.cards || [];

  // Group active tab cards into pages of 5 cards each for desktop layout
  const pages: DestinationCard[][] = useMemo(() => {
    const result: DestinationCard[][] = [];
    for (let i = 0; i < allCards.length; i += 5) {
      result.push(allCards.slice(i, i + 5));
    }
    return result.length > 0 ? result : [[]];
  }, [allCards]);

  const currentDestinations = pages[activePage] || [];
  const mobileDestinations = allCards;


  const containerRef = useRef<HTMLDivElement>(null);
  const [tabFade, setTabFade] = useState<boolean>(false);

  const changeTab = (tabIdx: number) => {
    if (tabIdx === activeTabIndex) return;
    setTabFade(true);
    setTimeout(() => {
      setActiveTabIndex(tabIdx);
      setActivePage(0);
      setActiveMobileDot(0);
      if (containerRef.current) {
        containerRef.current.scrollTo({ left: 0, behavior: "instant" });
      }
      if (mobileScrollRef.current) {
        mobileScrollRef.current.scrollTo({ left: 0, behavior: "instant" });
      }
      setTabFade(false);
    }, 200);
  };

  const changePage = (pageIndex: number) => {
    setActivePage(pageIndex);
    if (containerRef.current) {
      const track = containerRef.current.firstElementChild as HTMLElement;
      const targetPageEl = track?.children[pageIndex] as HTMLElement;
      if (targetPageEl) {
        containerRef.current.scrollTo({
          left: targetPageEl.offsetLeft,
          behavior: "smooth",
        });
      } else {
        containerRef.current.scrollTo({
          left: pageIndex * (containerRef.current.clientWidth + 24),
          behavior: "smooth",
        });
      }
    }
  };

  const handleDesktopScroll = () => {
    const el = containerRef.current;
    if (!el) return;
    const track = el.firstElementChild as HTMLElement;
    if (!track || !track.children.length) return;
    const scrollLeft = el.scrollLeft;
    let closestPage = 0;
    let minDiff = Infinity;
    for (let i = 0; i < pages.length; i++) {
      const child = track.children[i] as HTMLElement;
      if (child) {
        const diff = Math.abs(child.offsetLeft - scrollLeft);
        if (diff < minDiff) {
          minDiff = diff;
          closestPage = i;
        }
      }
    }
    setActivePage(closestPage);
  };

  // Keep scroll position aligned on browser resize
  useEffect(() => {
    const handleResize = () => {
      const el = containerRef.current;
      if (!el) return;
      const track = el.firstElementChild as HTMLElement;
      const targetPageEl = track?.children[activePage] as HTMLElement;
      if (targetPageEl) {
        el.scrollTo({
          left: targetPageEl.offsetLeft,
          behavior: "instant",
        });
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activePage]);



  const handleMobileScroll = () => {
    if (mobileScrollRef.current) {
      const container = mobileScrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      if (!card) return;
      const cardWidth = card.offsetWidth + 16;
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (maxScroll <= 0) {
        setActiveMobileDot(0);
        return;
      }
      if (container.scrollLeft >= maxScroll - 10) {
        setActiveMobileDot(mobileDestinations.length - 1);
        return;
      }
      const dotIndex = Math.min(
        mobileDestinations.length - 1,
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
      if (!card) return;
      const cardWidth = card.offsetWidth + 16;
      const maxScroll = container.scrollWidth - container.clientWidth;
      const targetScroll = Math.min(maxScroll, cardWidth * idx);
      container.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-white top-bottom-space">
      <div className="container-width mt-3">
        <h2 className="destination-title mb-3">{sectionTitle}</h2>
        <p className="destination-subtitle mb-4">{sectionSubtitle}</p>

        {/* Dynamic Filter Tabs */}
        {tabs.length > 0 && (
          <div className="destination-tabs">
            {tabs.map((tab, idx) => {
              const isActive = activeTabIndex === idx;
              return (
                <button
                  key={tab.tabName || idx}
                  type="button"
                  className={isActive ? "btn-tab-active" : "btn-tab-inactive"}
                  onClick={() => changeTab(idx)}
                >
                  {tab.tabName}
                </button>
              );
            })}
          </div>
        )}

        {/* Desktop Sliding Carousel Track (Hidden on Mobile) */}
        <div
          ref={containerRef}
          onScroll={handleDesktopScroll}
          className="dest-slider-viewport d-none d-md-block position-relative w-100"
          style={{
            opacity: tabFade ? 0 : 1,
            transition: "opacity 0.2s ease",
          }}
        >
          <div className="dest-slider-track d-flex gap-4">
            {pages.map((pageCards, pIdx) => (
              <div
                key={`page-${activeTabIndex}-${pIdx}`}
                className="dest-slider-page flex-shrink-0 w-100"
                style={{ flex: "0 0 100%", maxWidth: "100%" }}
              >
                <div className="row g-4 align-items-stretch">
                  {/* Left Tall Column - Card 1 */}
                  {pageCards[0] && (
                    <div className="col-lg-4 d-flex">
                      <DestinationCardItem
                        key={`tall-${activeTabIndex}-${pIdx}-${pageCards[0].title}`}
                        card={pageCards[0]}
                        isTall={true}
                      />
                    </div>
                  )}

                  {/* Middle Column - Card 2 & Card 3 */}
                  {(pageCards[1] || pageCards[2]) && (
                    <div className="col-lg-4 d-flex flex-column gap-4">
                      {pageCards[1] && (
                        <DestinationCardItem
                          key={`mid-1-${activeTabIndex}-${pIdx}-${pageCards[1].title}`}
                          card={pageCards[1]}
                        />
                      )}
                      {pageCards[2] && (
                        <DestinationCardItem
                          key={`mid-2-${activeTabIndex}-${pIdx}-${pageCards[2].title}`}
                          card={pageCards[2]}
                        />
                      )}
                    </div>
                  )}

                  {/* Right Column - Card 4 & Card 5 */}
                  {(pageCards[3] || pageCards[4]) && (
                    <div className="col-lg-4 d-flex flex-column gap-4">
                      {pageCards[3] && (
                        <DestinationCardItem
                          key={`right-1-${activeTabIndex}-${pIdx}-${pageCards[3].title}`}
                          card={pageCards[3]}
                        />
                      )}
                      {pageCards[4] && (
                        <DestinationCardItem
                          key={`right-2-${activeTabIndex}-${pIdx}-${pageCards[4].title}`}
                          card={pageCards[4]}
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Dots Pagination */}
        {pages.length > 1 && (
          <div className="dest-pagination d-none d-md-flex">
            {pages.map((_, pIdx) => (
              <button
                key={pIdx}
                type="button"
                className={`dest-dot border-0 p-0 ${activePage === pIdx ? "active" : ""}`}
                onClick={() => changePage(pIdx)}
                title={`Page ${pIdx + 1}`}
                aria-label={`Go to page ${pIdx + 1}`}
              />
            ))}
          </div>
        )}

        {/* Mobile View: Horizontal Slider matching Image 2 (< 768px) */}
        <div className={`d-block d-md-none ${fadeState ? "fade-out" : ""}`}>
          <div
            ref={mobileScrollRef}
            onScroll={handleMobileScroll}
            className="dest-mobile-slider"
          >
            {mobileDestinations.map((dest, idx) => (
              <div key={idx} className="dest-mobile-card-col">
                <DestinationCardItem
                  key={`mob-${activeTabIndex}-${idx}-${dest.title}`}
                  card={dest}
                  isMobile={true}
                />
              </div>
            ))}
          </div>

          {/* Mobile Dots Pagination: Dynamic 1:1 matching cards */}
          {mobileDestinations.length > 1 && (
            <div className="dest-mobile-pagination">
              {mobileDestinations.map((_, dotIdx) => (
                <span
                  key={dotIdx}
                  className={`dest-dot ${activeMobileDot === dotIdx ? "active" : ""}`}
                  onClick={() => handleMobileDotClick(dotIdx)}
                  title={`Slide ${dotIdx + 1}`}
                ></span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
