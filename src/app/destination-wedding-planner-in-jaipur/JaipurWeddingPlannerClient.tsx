"use client";

import { useState, useRef, useEffect } from "react";
import TopVenuesSection from "@/components/TopVenuesSection";
import DecorIdeasSection from "@/components/DecorIdeasSection";
import WeatherWeddingSection from "@/components/WeatherWeddingSection";
import WeddingShoppingSection from "@/components/WeddingShoppingSection";
import WeddingTypesSection from "@/components/WeddingTypesSection";
import PlacesToVisitSection from "@/components/PlacesToVisitSection";
import WhyChooseFiestroSection from "@/components/WhyChooseFiestroSection";
import ReviewsSection from "@/components/ReviewsSection";
import FaqSection from "@/components/FaqSection";
import BrandStorySection from "@/components/BrandStorySection";
import HeroSection from "@/components/HeroSection";
import UAEDestinationTabsSection from "@/components/UAEDestinationTabsSection";
import GettingToUAESection from "@/components/GettingToUAESection";
import {
  DestinationWeddingPageData,
  fetchDestinationWeddingPage,
} from "@/services/pagesService";

interface JaipurWeddingPlannerClientProps {
  initialData: DestinationWeddingPageData;
  slug?: string;
}

interface WhyChooseItem {
  title: string;
  image?: string;
}

interface ReachCardItem {
  type: string;
  icon?: string;
  image?: string;
  title: string;
  subtitle?: string;
  desc: string;
}

export default function JaipurWeddingPlannerClient({
  initialData,
  slug,
}: JaipurWeddingPlannerClientProps) {
  const [pageData, setPageData] = useState<DestinationWeddingPageData>(initialData);

  useEffect(() => {
    setPageData(initialData);
  }, [initialData]);

  // Fetch updated data from API on client mount
  useEffect(() => {
    const targetSlug = slug || initialData.slug || "destination-wedding-planner-in-jaipur";
    fetchDestinationWeddingPage(targetSlug).then((data) => {
      if (data) {
        setPageData(data);
      }
    });
  }, [slug, initialData.slug]);

  // Why Choose Features / Badges with dynamic icons
  const whyChooseBadges: WhyChooseItem[] =
    pageData.whyChoose.features && pageData.whyChoose.features.length > 0
      ? pageData.whyChoose.features.map((f: any) => {
          const rawImg =
            typeof f === "object"
              ? (f.iconImage && typeof f.iconImage === "string" && f.iconImage.trim() ? f.iconImage.trim() : null) ||
                (f.icon && typeof f.icon === "string" && f.icon.trim() ? f.icon.trim() : null) ||
                (f.image && typeof f.image === "string" && f.image.trim() ? f.image.trim() : null)
              : undefined;
          return {
            title: typeof f === "string" ? f : f.title || f.name || String(f),
            image: rawImg || undefined,
          };
        })
      : [
          { title: "Royal Palace Weddings" },
          { title: "Luxury Heritage Hotels" },
          { title: "Rich Rajasthani Culture" },
          { title: "Easy Airport Connectivity" },
        ];

  const renderBadgeIcon = (item: WhyChooseItem) => {
    if (item.image && typeof item.image === "string") {
      const src = item.image.trim();
      if (
        src.startsWith("http://") ||
        src.startsWith("https://") ||
        src.startsWith("/") ||
        src.startsWith("data:") ||
        /\.(png|jpg|jpeg|webp|svg|gif)$/i.test(src)
      ) {
        return (
          <img
            src={src}
            alt={item.title}
            width={16}
            height={16}
            style={{ objectFit: "contain", maxWidth: "22px", maxHeight: "22px" }}
            onError={(e) => {
              (e.currentTarget as HTMLElement).style.display = "none";
            }}
          />
        );
      }
      if (src.startsWith("<svg")) {
        return (
          <span
            dangerouslySetInnerHTML={{ __html: src }}
            style={{ display: "inline-flex", width: "16px", height: "16px", alignItems: "center", justifyContent: "center" }}
          />
        );
      }
      if (src.startsWith("bi-") || src.startsWith("fa-")) {
        return <i className={`bi ${src}`} style={{ fontSize: "14px", color: "var(--fiestro-orange)" }} />;
      }
    }
    return (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <polygon points="6,1 11,10 1,10" fill="#FF703D" />
      </svg>
    );
  };

  // How to Reach helper & cards
  const getCardType = (c: any): "air" | "train" | "road" => {
    if (c.type === "air" || c.type === "train" || c.type === "road") return c.type;
    const str = `${c.title || ""} ${c.icon || ""} ${c.subtitle || ""}`.toLowerCase();
    if (str.includes("train") || str.includes("rail")) return "train";
    if (
      str.includes("road") ||
      str.includes("bus") ||
      str.includes("car") ||
      str.includes("drive") ||
      str.includes("highway")
    )
      return "road";
    return "air";
  };

  const defaultReachCards: ReachCardItem[] = [
    {
      type: "air",
      title: "By Air – Fast & Convenient Travel",
      subtitle: "Direct Flights",
      desc: "Jaipur International Airport connects the city with major destinations including Delhi, Mumbai, Bengaluru, Hyderabad, Kolkata, and Chennai. Multiple daily flights operated by leading airlines make air travel the most convenient option for wedding guests, especially those traveling from distant cities.",
    },
    {
      type: "train",
      title: "By Train – Well-Connected Rail Network",
      subtitle: "Superfast Express Trains",
      desc: "Jaipur Junction is a primary railway hub with direct superfast and luxury trains connected to Delhi, Mumbai, Kolkata, Chennai, and other major cities. Royal luxury trains like Palace on Wheels also pass through Jaipur, offering a regal arrival for wedding guests.",
    },
    {
      type: "road",
      title: "By Road – Smooth Highway Connectivity",
      subtitle: "Delhi-Mumbai Expressway",
      desc: "Jaipur is seamlessly linked via NH48 and the Delhi-Jaipur Expressway, allowing a smooth 4-5 hour drive from Delhi NCR. Private luxury cabs, volvo coaches, and scenic highways make road travel an effortless and flexible choice for guests.",
    },
  ];

  const reachCards: ReachCardItem[] =
    pageData.howToReach.cards && pageData.howToReach.cards.length > 0
      ? pageData.howToReach.cards.map((c: any) => ({
          type: getCardType(c),
          icon: c.icon,
          image: c.image,
          title: c.title || "",
          subtitle: c.subtitle,
          desc: c.desc || c.description || "",
        }))
      : defaultReachCards;

  const [activeReachCard, setActiveReachCard] = useState<number>(0);
  const [dragOffset, setDragOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const startXRef = useRef<number>(0);
  const currentDragRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    isDraggingRef.current = true;
    startXRef.current = e.touches[0].clientX;
    currentDragRef.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current) return;
    const diff = e.touches[0].clientX - startXRef.current;
    if (
      (activeReachCard === 0 && diff > 0) ||
      (activeReachCard === reachCards.length - 1 && diff < 0)
    ) {
      setDragOffset(diff * 0.25);
      currentDragRef.current = diff * 0.25;
    } else {
      setDragOffset(diff);
      currentDragRef.current = diff;
    }
  };

  const handleTouchEnd = () => {
    if (!isDraggingRef.current) return;
    setIsDragging(false);
    isDraggingRef.current = false;
    const diff = currentDragRef.current;
    setDragOffset(0);
    currentDragRef.current = 0;
    if (diff < -40 && activeReachCard < reachCards.length - 1) {
      setActiveReachCard((prev) => prev + 1);
    } else if (diff > 40 && activeReachCard > 0) {
      setActiveReachCard((prev) => prev - 1);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    currentDragRef.current = 0;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const diff = e.clientX - startXRef.current;
    if (
      (activeReachCard === 0 && diff > 0) ||
      (activeReachCard === reachCards.length - 1 && diff < 0)
    ) {
      setDragOffset(diff * 0.25);
      currentDragRef.current = diff * 0.25;
    } else {
      setDragOffset(diff);
      currentDragRef.current = diff;
    }
  };

  const handleMouseUp = () => {
    if (!isDraggingRef.current) return;
    setIsDragging(false);
    isDraggingRef.current = false;
    const diff = currentDragRef.current;
    setDragOffset(0);
    currentDragRef.current = 0;
    if (diff < -40 && activeReachCard < reachCards.length - 1) {
      setActiveReachCard((prev) => prev + 1);
    } else if (diff > 40 && activeReachCard > 0) {
      setActiveReachCard((prev) => prev - 1);
    }
  };

  const renderReachIcon = (card: ReachCardItem) => {
    // 1. Check if card.image is a user-uploaded icon from admin panel (S3 URL, SVG, or media asset)
    const isCustomUploadedIcon =
      card.image &&
      typeof card.image === "string" &&
      (card.image.startsWith("http://") ||
        card.image.startsWith("https://") ||
        card.image.startsWith("data:") ||
        card.image.includes("/media/") ||
        card.image.endsWith(".svg") ||
        card.image.includes("Polygon") ||
        card.image.toLowerCase().includes("icon"));

    if (isCustomUploadedIcon && card.image) {
      return (
        <img
          src={card.image}
          alt={card.title}
          style={{ width: "24px", height: "24px", objectFit: "contain" }}
        />
      );
    }

    // 2. Check if card.icon is a direct image URL or path
    const isIconUrl =
      card.icon &&
      typeof card.icon === "string" &&
      (card.icon.startsWith("http://") ||
        card.icon.startsWith("https://") ||
        card.icon.startsWith("data:") ||
        card.icon.startsWith("/") ||
        card.icon.endsWith(".svg") ||
        card.icon.endsWith(".png") ||
        card.icon.endsWith(".webp"));

    if (isIconUrl && card.icon) {
      return (
        <img
          src={card.icon}
          alt={card.title}
          style={{ width: "24px", height: "24px", objectFit: "contain" }}
        />
      );
    }

    // 3. Check if card.icon is raw SVG markup
    if (card.icon && typeof card.icon === "string" && card.icon.trim().startsWith("<svg")) {
      return (
        <span
          dangerouslySetInnerHTML={{ __html: card.icon }}
          style={{
            display: "inline-flex",
            width: "24px",
            height: "24px",
            alignItems: "center",
            justifyContent: "center",
          }}
        />
      );
    }

    // 4. Check if card.icon is a class (e.g. bi-airplane, fa-plane, or plain icon name)
    if (card.icon && typeof card.icon === "string" && card.icon.trim()) {
      const raw = card.icon.trim();
      let iconClass = raw;
      if (raw.startsWith("bi-")) {
        iconClass = `bi ${raw}`;
      } else if (raw.startsWith("fa-") || raw.startsWith("fas ") || raw.startsWith("far ")) {
        iconClass = raw.startsWith("fa-") ? `fa ${raw}` : raw;
      } else if (!raw.includes(" ")) {
        iconClass = `bi bi-${raw}`;
      }
      return (
        <i
          className={iconClass}
          style={{ fontSize: "24px", color: "var(--fiestro-orange, #FF703D)" }}
        ></i>
      );
    }

    // 5. Check if card.image is any image
    if (card.image && typeof card.image === "string" && card.image.trim()) {
      return (
        <img
          src={card.image}
          alt={card.title}
          style={{ width: "24px", height: "24px", objectFit: "contain" }}
        />
      );
    }

    // 6. Fallback based on card.type / card.title
    const titleLower = (card.title || "").toLowerCase();
    if (card.type === "train" || titleLower.includes("train") || titleLower.includes("rail")) {
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#232323"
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
    if (
      card.type === "road" ||
      titleLower.includes("road") ||
      titleLower.includes("bus") ||
      titleLower.includes("drive") ||
      titleLower.includes("highway") ||
      titleLower.includes("expressway")
    ) {
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#232323"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8 6v6" />
          <path d="M16 6v6" />
          <path d="M4 11V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5" />
          <path d="M4 11h16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6Z" />
          <circle cx="7.5" cy="15.5" r="1.5" />
          <circle cx="16.5" cy="15.5" r="1.5" />
        </svg>
      );
    }
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z"
          fill="#232323"
        />
      </svg>
    );
  };

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <main className="flex-grow-1">
        {/* Hero Section */}
        {Boolean(pageData.hero?.is_active) && (
          <HeroSection
            data={{
              title: pageData.hero.title,
              colored_text: pageData.hero.colored_text,
              description: pageData.hero.subtitle,
              button_text: pageData.hero.cta_btn_text,
              button_link: pageData.hero.cta_btn_link,
            }}
          />
        )}

        {/* Why Choose Jaipur for a Destination Wedding Section */}
        {Boolean(pageData.whyChoose?.is_active) && (
          <section className="why-jaipur-section top-bottom-space">
            <div className="container-width-1">
              <h2 className="why-jaipur-title">{pageData.whyChoose.title}</h2>

              <div className="row align-items-center gy-4 gx-lg-5">
                {/* Left Column: Description & Dynamic Badges */}
                <div className="col-12 col-lg-6 pl-80">
                  <p className="why-jaipur-desc">{pageData.whyChoose.subtitle}</p>

                  {/* 2x2 Feature Badges Grid (2 in a row on mobile: col-6) */}
                  <div className="row g-2 g-sm-3">
                    {whyChooseBadges.map((item, idx) => (
                      <div key={idx} className="col-6">
                        <div className="why-jaipur-pill-badge">
                          <div className="why-jaipur-badge-icon">
                            {renderBadgeIcon(item)}
                          </div>
                          <span className="why-jaipur-badge-text">{item.title}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Hawa Mahal / Dynamic Side Image */}
                <div className="col-12 col-lg-6 text-center">
                  <div className="why-jaipur-img-wrapper">
                    <img
                      src={pageData.whyChoose.side_image || "/img/hawa-mahal.svg"}
                      alt={pageData.whyChoose.title || "Hawa Mahal Jaipur"}
                      className="why-jaipur-img w-100"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Sub-Destinations Tabs Section (if active in CMS) */}
        {pageData.subDestinationsTabs &&
          Boolean(pageData.subDestinationsTabs.is_active) && (
            <UAEDestinationTabsSection
              title={pageData.subDestinationsTabs.title}
              subtitle={pageData.subDestinationsTabs.subtitle}
              tabs={pageData.subDestinationsTabs.tabs}
            />
          )}

        {/* How to Reach Jaipur for Your Wedding Section */}
        {Boolean(pageData.howToReach?.is_active) && (
          <section className="reach-jaipur-section top-bottom-space">
            <div className="container-width-1">
              <h2 className="reach-jaipur-title">{pageData.howToReach.title}</h2>
              <p className="reach-jaipur-subtitle">{pageData.howToReach.subtitle}</p>

              <div className="row align-items-center gy-4 gx-lg-5">
                {/* Fort Image: order-2 on mobile, order-lg-1 on desktop */}
                <div className="col-12 col-lg-6 order-2 order-lg-1 text-center">
                  <div className="reach-jaipur-img-wrapper">
                    <img
                      src={pageData.howToReach.side_image || "/img/lal-killa.png"}
                      alt={pageData.howToReach.title || "Jaipur Fort"}
                      className="reach-jaipur-img w-100"
                    />
                  </div>
                </div>

                {/* Card Carousel: order-1 on mobile, order-lg-2 on desktop */}
                <div className="col-12 col-lg-6 order-1 order-lg-2 pr-80">
                  <div
                    className="reach-card-slider-wrapper"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                  >
                    <div
                      className="reach-card-track"
                      style={{
                        transform: `translateX(calc(-${activeReachCard * 100}% + ${dragOffset}px))`,
                        transition: isDragging
                          ? "none"
                          : "transform 0.45s cubic-bezier(0.25, 1, 0.5, 1)",
                      }}
                    >
                      {reachCards.map((card, idx) => (
                        <div key={idx} className="reach-card-slide">
                          <div className="reach-card">
                            <div className="reach-card-icon-box">{renderReachIcon(card)}</div>
                            <h3 className="reach-card-title">{card.title}</h3>
                            {card.subtitle && (
                              <div
                                className="reach-card-subtitle"
                                style={{
                                  fontSize: "13px",
                                  color: "var(--fiestro-orange, #FF703D)",
                                  fontWeight: 600,
                                  marginBottom: "6px",
                                }}
                              >
                                {card.subtitle}
                              </div>
                            )}
                            <p className="reach-card-desc">{card.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Centered Pagination Dots */}
                  {reachCards.length > 1 && (
                    <div className="reach-pagination">
                      {reachCards.map((_, idx) => (
                        <span
                          key={idx}
                          className={`reach-dot ${idx === activeReachCard ? "active" : ""}`}
                          onClick={() => setActiveReachCard(idx)}
                          title={`Card ${idx + 1}`}
                        ></span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Travel Guide Section (if active in CMS) */}
        {pageData.travelGuide &&
          Boolean(pageData.travelGuide.is_active) && (
            <GettingToUAESection
              title={pageData.travelGuide.title}
              subtitle={pageData.travelGuide.subtitle}
              contentTitle={pageData.travelGuide.guide_title || (pageData.travelGuide as any).contentTitle}
              contentDesc={pageData.travelGuide.guide_description || (pageData.travelGuide as any).contentDesc}
              imageSrc={pageData.travelGuide.badge_image || (pageData.travelGuide as any).imageSrc}
            />
          )}

        {/* Top Venues in Jaipur Component */}
        {Boolean(pageData.venuesCarousel?.is_active) && (
          <div>
            <h2 className="text-center">
              {pageData.venuesCarousel.title || `Best Wedding Venues in ${pageData.hero?.colored_text || "Jaipur"}`}
            </h2>
            <TopVenuesSection
              showHeading={false}
              activeCity={pageData.hero?.colored_text || "Jaipur"}
              venuesList={
                pageData.venuesCarousel.venues && pageData.venuesCarousel.venues.length > 0
                  ? pageData.venuesCarousel.venues.map((v: any) => ({
                      name: v.name || v.title || "",
                      img: v.img || v.image || v.image_url || "/img/fiestro-destination-5.png",
                      slug: v.slug || (v.linkUrl ? v.linkUrl.replace(/^\/venues\/?/, "") : ""),
                      rating: typeof v.rating === "number" ? v.rating : (Number(v.rating) || 4.5),
                      rooms: v.rooms || v.rooms_count || "100+",
                      capacity: v.capacity || v.capacity_text || "2500",
                    }))
                  : undefined
              }
            />
          </div>
        )}

        {/* Royal Wedding Décor Ideas Section */}
        {Boolean(pageData.decorIdeas?.is_active) && (
          <DecorIdeasSection data={pageData.decorIdeas} />
        )}

        {/* Weather in City for Weddings Section (with Suggested Venues) */}
        {Boolean(pageData.weather?.is_active) && (
          <WeatherWeddingSection
            city={pageData.hero?.colored_text || "Jaipur"}
            data={pageData.weather}
            suggestedVenuesData={pageData.suggestedVenues}
          />
        )}

        {/* Wedding Shopping in Jaipur Section */}
        {Boolean(pageData.shopping?.is_active) && (
          <WeddingShoppingSection data={pageData.shopping} />
        )}

        {/* Types of Wedding We Plan in Jaipur Section */}
        {Boolean(pageData.typesOfWedding?.is_active) && (
          <WeddingTypesSection
            data={{
              title: pageData.typesOfWedding.title,
              description:
                pageData.typesOfWedding.subtitle ||
                (pageData.typesOfWedding as any).description,
              wedding_types: pageData.typesOfWedding.wedding_types,
            }}
          />
        )}

        {/* Places to Visit in Jaipur During Your Wedding Section */}
        {Boolean(pageData.placesToVisit?.is_active) && (
          <PlacesToVisitSection
            title={pageData.placesToVisit.title}
            places={
              pageData.placesToVisit.places && pageData.placesToVisit.places.length > 0
                ? pageData.placesToVisit.places.map((p: any) => ({
                    title: p.title || "",
                    desc: p.desc || p.description || "",
                    img: p.img || p.image || p.image_url || "/img/wedding-gallery-1.png",
                  }))
                : undefined
            }
          />
        )}

        {/* Why Choose Fiestro for Your Wedding Planning Section */}
        {Boolean(pageData.whyChooseFiestro?.is_active) && (
          <WhyChooseFiestroSection data={pageData.whyChooseFiestro} />
        )}

        {/* Reviews Section */}
        {pageData.reviews && Boolean(pageData.reviews.is_active) && (
          <ReviewsSection
            data={{
              title: pageData.reviews.title,
              reviews:
                pageData.reviews.reviews && pageData.reviews.reviews.length > 0
                  ? pageData.reviews.reviews.map((r) => ({
                      title: r.title || r.name || "Happy Couple",
                      subtitle: r.subtitle || "",
                      description: r.description || r.text || "",
                      image: r.image || r.avatar || "/img/fiestro-destination-5.png",
                      rating:
                        typeof r.rating === "number"
                          ? r.rating
                          : !isNaN(Number(r.rating)) && Number(r.rating) > 0
                          ? Number(r.rating)
                          : 5,
                    }))
                  : undefined,
            }}
          />
        )}

        {/* Frequently Asked Questions Section */}
        {Boolean(pageData.faqs?.is_active) && (
          <FaqSection
            data={{
              title: pageData.faqs.title,
              items: pageData.faqs.faqs,
            }}
          />
        )}

        {/* BrandStory / SEO Footer Section */}
        {Boolean(pageData.seoFooter?.is_active) && (
          <BrandStorySection
            data={{
              title: pageData.seoFooter.title,
              content: pageData.seoFooter.content,
            }}
          />
        )}
      </main>
    </div>
  );
}
