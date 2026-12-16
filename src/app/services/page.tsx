"use client";
import { openPlanEventModal } from "@/components/PlanMyEventModal";
import PageJsonLd from "@/components/seo/PageJsonLd";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef, useMemo } from "react";
import {
  fetchServicesPage,
  ServicesPageData,
  DEFAULT_SERVICES_PAGE_DATA,
} from "@/services/pagesService";
import EventPlanningContactSection from "@/components/EventPlanningContactSection";
import ReviewsSection from "@/components/ReviewsSection";

export default function ServicesPage() {
  const [pageData, setPageData] = useState<ServicesPageData>(DEFAULT_SERVICES_PAGE_DATA);
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Sliders active dot indices
  const [whyChooseDot, setWhyChooseDot] = useState(0);
  const [endToEndDot, setEndToEndDot] = useState(0);
  const [whyChooseFiestroDot, setWhyChooseFiestroDot] = useState(0);
  const [reviewsIdx, setReviewsIdx] = useState(0);

  // Slider refs
  const whyChooseScrollRef = useRef<HTMLDivElement | null>(null);
  const endToEndScrollRef = useRef<HTMLDivElement | null>(null);
  const whyChooseFiestroScrollRef = useRef<HTMLDivElement | null>(null);
  const galleryScrollRef = useRef<HTMLDivElement | null>(null);

  // Normalization debounce timer ref
  const normalizeTimerRef = useRef<Record<string, NodeJS.Timeout>>({});

  const handleSliderScroll = (
    ref: React.RefObject<HTMLDivElement | null>,
    totalItems: number,
    setDot: (idx: number) => void,
    sliderId?: string
  ) => {
    if (!ref.current) return;
    const container = ref.current;
    const card0 = container.children[0] as HTMLElement;
    if (!card0) return;

    // Check if slider is rendered with infinite loop clones (at least 3 sets)
    if (totalItems > 1 && container.children.length >= totalItems * 3) {
      const card1 = container.children[1] as HTMLElement;
      const cardSet = container.children[totalItems] as HTMLElement;
      const cardWidth = card1 ? card1.offsetLeft - card0.offsetLeft : card0.offsetWidth + 16;
      const setWidth = cardSet ? cardSet.offsetLeft - card0.offsetLeft : cardWidth * totalItems;

      const rawIdx = Math.round(container.scrollLeft / cardWidth);
      const activeDot = ((rawIdx % totalItems) + totalItems) % totalItems;
      setDot(activeDot);

      // Debounced normalization so container silently re-centers in Set 2 when scrolling ends
      const sId = sliderId || "default";
      if (normalizeTimerRef.current[sId]) {
        clearTimeout(normalizeTimerRef.current[sId]);
      }
      normalizeTimerRef.current[sId] = setTimeout(() => {
        if (!ref.current || setWidth <= 0) return;
        const c = ref.current;
        if (c.scrollLeft >= 3 * setWidth) {
          c.scrollLeft -= setWidth;
        } else if (c.scrollLeft <= setWidth) {
          c.scrollLeft += setWidth;
        }
      }, 150);
      return;
    }

    const cardWidth = card0.offsetWidth + 16;
    const maxScroll = container.scrollWidth - container.clientWidth;
    if (maxScroll <= 5) {
      setDot(0);
      return;
    }
    if (container.scrollLeft >= maxScroll - 10) {
      setDot(totalItems - 1);
      return;
    }
    const idx = Math.min(
      totalItems - 1,
      Math.max(0, Math.round(container.scrollLeft / cardWidth))
    );
    setDot(idx);
  };

  const handleSliderDotClick = (
    ref: React.RefObject<HTMLDivElement | null>,
    dotIdx: number,
    totalItems: number,
    setDot: (idx: number) => void
  ) => {
    setDot(dotIdx);
    if (!ref.current) return;
    const container = ref.current;
    const card0 = container.children[0] as HTMLElement;
    if (!card0) return;

    if (totalItems > 1 && container.children.length >= totalItems * 3) {
      const card1 = container.children[1] as HTMLElement;
      const cardWidth = card1 ? card1.offsetLeft - card0.offsetLeft : card0.offsetWidth + 16;
      // Scroll to that dot in Set 2
      const targetScroll = (2 * totalItems + dotIdx) * cardWidth;
      container.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
      return;
    }

    const cardWidth = card0.offsetWidth + 16;
    const maxScroll = container.scrollWidth - container.clientWidth;
    const targetScroll =
      dotIdx === totalItems - 1 ? maxScroll : cardWidth * dotIdx;
    container.scrollTo({
      left: targetScroll,
      behavior: "smooth",
    });
  };

  const handleSliderArrow = (
    ref: React.RefObject<HTMLDivElement | null>,
    direction: "left" | "right",
    totalItems?: number
  ) => {
    if (!ref.current) return;
    const container = ref.current;
    const card0 = container.children[0] as HTMLElement;
    if (!card0) return;

    const count = totalItems || 0;

    // Check if slider is rendered with infinite loop clones
    if (count > 1 && container.children.length >= count * 3) {
      const card1 = container.children[1] as HTMLElement;
      const cardSet = container.children[count] as HTMLElement;
      const cardWidth = card1 ? card1.offsetLeft - card0.offsetLeft : card0.offsetWidth + 16;
      const setWidth = cardSet ? cardSet.offsetLeft - card0.offsetLeft : cardWidth * count;

      if (direction === "right") {
        // If we are at or past Set 3, silently jump back 1 set (setWidth) to Set 2 before animating
        if (container.scrollLeft >= 3 * setWidth - 5) {
          container.scrollLeft -= setWidth;
        }
        container.scrollBy({ left: cardWidth, behavior: "smooth" });
      } else {
        // If we are at or before Set 1, silently jump forward 1 set (setWidth) to Set 2 before animating
        if (container.scrollLeft <= setWidth + 5) {
          container.scrollLeft += setWidth;
        }
        container.scrollBy({ left: -cardWidth, behavior: "smooth" });
      }
      return;
    }

    // Default fallback for single-set sliders
    const step = card0.offsetWidth + 16;
    const maxScroll = container.scrollWidth - container.clientWidth;

    if (direction === "right") {
      if (container.scrollLeft >= maxScroll - 15) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ left: step, behavior: "smooth" });
      }
    } else {
      if (container.scrollLeft <= 15) {
        container.scrollTo({ left: maxScroll, behavior: "smooth" });
      } else {
        container.scrollBy({ left: -step, behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchServicesPage("services");
        if (data) setPageData(data);
      } catch (err) {
        console.warn("Failed to load Services CMS data:", err);
      }
    }
    loadData();
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const currentIndustry =
    pageData.industries.industries[activeIndustryIdx] ||
    pageData.industries.industries[0] || {
      title: "IT & Technology",
      description: "From intimate pre-wedding gatherings to grand wedding celebrations...",
      tags: ["Tech Conferences", "Product Launches", "Town Halls", "Team Building"],
    };

  // Helper icons for End-to-End services fallback
  const getEndToEndIcon = (index: number) => {
    switch (index % 4) {
      case 0:
        return "bi-geo-alt";
      case 1:
        return "bi-palette";
      case 2:
        return "bi-speaker";
      case 3:
        return "bi-camera";
      default:
        return "bi-star";
    }
  };

  // Dynamic card icon renderer (supports SVG URL, Image URL, raw SVG markup, Bootstrap icon class)
  const renderCardIcon = (card: any, idx: number) => {
    const rawVal = (card.image || card.icon || card.iconSrc || "").trim();

    if (!rawVal) {
      return <i className={`bi ${getEndToEndIcon(idx)}`}></i>;
    }

    if (rawVal.startsWith("<svg")) {
      return (
        <span
          dangerouslySetInnerHTML={{ __html: rawVal }}
          style={{
            display: "inline-flex",
            width: "24px",
            height: "24px",
            alignItems: "center",
            justifyContent: "center",
            filter: "brightness(0) invert(1)",
          }}
        />
      );
    }

    if (rawVal.startsWith("bi-") || rawVal.startsWith("bi ")) {
      const cls = rawVal.startsWith("bi ") ? rawVal : `bi ${rawVal}`;
      return <i className={cls} style={{ fontSize: "20px" }}></i>;
    }

    // Direct Image or SVG URL
    const isImg =
      rawVal.startsWith("http://") ||
      rawVal.startsWith("https://") ||
      rawVal.startsWith("/") ||
      rawVal.startsWith("data:") ||
      /\.(svg|png|jpg|jpeg|webp|gif)$/i.test(rawVal);

    if (isImg) {
      const isSvg = rawVal.toLowerCase().includes(".svg");
      return (
        <img
          src={rawVal}
          alt={card.title || "Service Icon"}
          style={{
            width: "24px",
            height: "24px",
            objectFit: "contain",
            filter: isSvg ? "brightness(0) invert(1)" : "none",
          }}
        />
      );
    }

    return <i className={`bi ${getEndToEndIcon(idx)}`}></i>;
  };

  const whyChooseFeatures = pageData.whyChoose?.features || [];
  const endToEndCards = pageData.endToEnd?.cards || [];
  const whyChooseFiestroFeatures = pageData.whyChooseFiestro?.features || [];

  // Generate 5 cloned sets for infinite loop scrolling (smooth both left & right)
  const displayWhyChooseFeatures = useMemo(() => {
    if (!whyChooseFeatures || whyChooseFeatures.length <= 1) {
      return whyChooseFeatures;
    }
    return [0, 1, 2, 3, 4].flatMap((setIdx) =>
      whyChooseFeatures.map((feat, itemIdx) => ({
        ...feat,
        _loopKey: `whychoose-set-${setIdx}-${itemIdx}`,
        _originalIdx: itemIdx,
      }))
    );
  }, [whyChooseFeatures]);

  const displayEndToEndCards = useMemo(() => {
    if (!endToEndCards || endToEndCards.length <= 1) {
      return endToEndCards;
    }
    return [0, 1, 2, 3, 4].flatMap((setIdx) =>
      endToEndCards.map((card, itemIdx) => ({
        ...card,
        _loopKey: `endtoend-set-${setIdx}-${itemIdx}`,
        _originalIdx: itemIdx,
      }))
    );
  }, [endToEndCards]);

  // Initialize loop sliders to Set 2 (middle set) so users can loop infinitely forward and backward
  useEffect(() => {
    const initSlider = (
      ref: React.RefObject<HTMLDivElement | null>,
      count: number
    ) => {
      if (!ref.current || count <= 1) return;
      const container = ref.current;
      const card0 = container.children[0] as HTMLElement;
      const cardSet = container.children[count] as HTMLElement;
      if (!card0 || !cardSet) return;
      const setWidth = cardSet.offsetLeft - card0.offsetLeft;
      if (setWidth <= 0) return;
      container.scrollLeft = 2 * setWidth;
    };

    const timer = setTimeout(() => {
      initSlider(whyChooseScrollRef, whyChooseFeatures.length);
      initSlider(endToEndScrollRef, endToEndCards.length);
    }, 60);

    const handleResize = () => {
      initSlider(whyChooseScrollRef, whyChooseFeatures.length);
      initSlider(endToEndScrollRef, endToEndCards.length);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, [whyChooseFeatures.length, endToEndCards.length]);

  return (
    <div className="bg-white text-slate-800" style={{ fontFamily: "var(--font-jost), Jost, sans-serif" }}>
      {pageData.custom_schema && <PageJsonLd schema={pageData.custom_schema} />}
      {/* 
        =========================================================
        SECTION 1: HERO HEADER SECTION
        =========================================================
      */}
      <section className="top-bottom-space text-center bg-white">
        <div className="container-width">
          <h1
            className="mb-3"
            style={{
              fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
              fontSize: "42px",
              fontWeight: 400,
              color: "#232323",
              lineHeight: "1.2",
            }}
          >
            {pageData.hero.title}
          </h1>
          <p
            className="mb-4 mx-auto text-slate-600"
            style={{
              fontSize: "15px",
              lineHeight: "24px",
              maxWidth: "760px",
            }}
          >
            {pageData.hero.subtitle}
          </p>
          <div>
            {(() => {
              const rawLink = pageData.hero.cta_btn_link || "";
              const hasValidUrl =
                Boolean(rawLink) &&
                typeof rawLink === "string" &&
                rawLink.trim() !== "" &&
                rawLink.trim() !== "#" &&
                !rawLink.trim().startsWith("#inquiry") &&
                !rawLink.trim().startsWith("#contact");

              const btnStyle = {
                background: "linear-gradient(90deg, #FF875C 0%, #EB531C 100%)",
                border: "2px solid #FF672F",
                borderRadius: "50px",
                boxShadow: "0px 2px 24px rgba(235, 83, 28, 0.25)",
                fontSize: "16px",
                height: "46px",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              };

              return hasValidUrl ? (
                <a
                  href={rawLink}
                  className="btn text-white text-decoration-none shadow-sm px-5 py-2 fw-medium"
                  style={btnStyle}
                >
                  {pageData.hero.cta_btn_text || "Plan My Event"}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openPlanEventModal()}
                  data-open-plan-modal="true"
                  className="btn text-white text-decoration-none shadow-sm px-5 py-2 fw-medium"
                  style={btnStyle}
                >
                  {pageData.hero.cta_btn_text || "Plan My Event"}
                </button>
              );
            })()}
          </div>
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 2: WHY CHOOSE A ROYAL PALACE WEDDING? / WHY CHOOSE
        =========================================================
      */}
      <section className="top-bottom-space bg-white">
        <div className="container-width">
          <div className="text-center mb-4" style={{ maxWidth: "900px", margin: "0 auto" }}>
            <h2
              className="mb-3"
              style={{
                fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                fontSize: "36px",
                fontWeight: 400,
                color: "#232323",
              }}
            >
              {pageData.whyChoose.title}
            </h2>
            <p
              className="text-slate-600 mb-4"
              style={{ fontSize: "14px", lineHeight: "22px" }}
            >
              {pageData.whyChoose.description}
            </p>
          </div>

          {/* Cards Track (4 across on desktop, horizontal snap on mobile) */}
          <div
            ref={whyChooseScrollRef}
            onScroll={() =>
              handleSliderScroll(
                whyChooseScrollRef,
                whyChooseFeatures.length,
                setWhyChooseDot,
                "whyChoose"
              )
            }
            className="services-slider-row"
          >
            {displayWhyChooseFeatures.map((feature: any, idx: number) => {
              const rawImg = feature.image || feature.imageUrl || feature.image_url || feature.img || "/img/delhi-gate.png";
              const imgSrc = rawImg && rawImg.trim() ? encodeURI(rawImg.trim()) : "/img/delhi-gate.png";

              return (
                <div key={feature._loopKey || idx} className="services-slider-col">
                  <div
                    className="position-relative overflow-hidden shadow-sm w-100 d-flex flex-column justify-content-end p-4 text-white"
                    style={{
                      height: "360px",
                      borderRadius: "20px",
                    }}
                  >
                    <img
                      src={imgSrc}
                      alt={feature.title || "Feature"}
                      className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
                      style={{ zIndex: 0 }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/img/delhi-gate.png";
                      }}
                    />
                    <div
                      className="position-absolute top-0 start-0 w-100 h-100"
                      style={{
                        background: "linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.85) 100%)",
                        zIndex: 1,
                      }}
                    />
                    <div className="position-relative" style={{ zIndex: 2 }}>
                      <h3
                        className="mb-2 text-white"
                        style={{ fontSize: "18px", lineHeight: "22px" }}
                      >
                        {feature.title}
                      </h3>
                      <p
                        className="m-0 text-white-50"
                        style={{ fontSize: "12px", lineHeight: "17px" }}
                      >
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Slider navigation arrows: ONLY show on web/desktop if more than 4 cards */}
          {whyChooseFeatures.length >= 4 && (
            <div className="d-none d-lg-flex justify-content-center gap-3 mt-4">
              <button
                type="button"
                onClick={() => handleSliderArrow(whyChooseScrollRef, "left", whyChooseFeatures.length)}
                className="rounded-circle d-flex align-items-center justify-content-center bg-white border"
                style={{ width: "38px", height: "38px", padding: 0, borderColor: "#EAEAEA", cursor: "pointer", transition: "all 0.2s ease" }}
                aria-label="Previous"
              >
                <img src="/img/left-arrow.svg" alt="Previous" width={20} height={20} />
              </button>
              <button
                type="button"
                onClick={() => handleSliderArrow(whyChooseScrollRef, "right", whyChooseFeatures.length)}
                className="rounded-circle d-flex align-items-center justify-content-center bg-white border"
                style={{ width: "38px", height: "38px", padding: 0, borderColor: "#EAEAEA", cursor: "pointer", transition: "all 0.2s ease" }}
                aria-label="Next"
              >
                <img src="/img/right-arrow.svg" alt="Next" width={20} height={20} />
              </button>
            </div>
          )}

          {/* Mobile Dot Slider Pagination: Always show on mobile view if more than 1 card */}
          {whyChooseFeatures.length > 1 && (
            <div className="d-flex d-lg-none align-items-center justify-content-center gap-2 mt-4">
              {whyChooseFeatures.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() =>
                    handleSliderDotClick(
                      whyChooseScrollRef,
                      dotIdx,
                      whyChooseFeatures.length,
                      setWhyChooseDot
                    )
                  }
                  aria-label={`Slide ${dotIdx + 1}`}
                  style={{
                    width: whyChooseDot === dotIdx ? "32px" : "8px",
                    height: "8px",
                    borderRadius: "50px",
                    backgroundColor: whyChooseDot === dotIdx ? "#F26633" : "#E2E8F0",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 3: END-TO-END CORPORATE EVENT MANAGEMENT SERVICES
        =========================================================
      */}
      <section className="top-bottom-space bg-white">
        <div className="container-width">
          <div className="text-center mb-4" style={{ maxWidth: "860px", margin: "0 auto" }}>
            <h2
              className="mb-3"
              style={{
                fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                fontSize: "36px",
                fontWeight: 400,
                color: "#232323",
              }}
            >
              {pageData.endToEnd.title}
            </h2>
            <p
              className="text-slate-600 mb-4"
              style={{ fontSize: "14px", lineHeight: "22px" }}
            >
              {pageData.endToEnd.subtitle}
            </p>
          </div>

          {/* Cards Track (4 across on desktop, horizontal snap on mobile) */}
          <div
            ref={endToEndScrollRef}
            onScroll={() =>
              handleSliderScroll(
                endToEndScrollRef,
                endToEndCards.length,
                setEndToEndDot,
                "endToEnd"
              )
            }
            className="services-slider-row"
          >
            {displayEndToEndCards.map((card: any, idx: number) => {
              const origIdx = card._originalIdx ?? idx;
              const defaultTags =
                origIdx === 0
                  ? ["Event Design", "Theme Planning", "Execution Strategy", "Timeline Management"]
                  : origIdx === 1
                    ? ["Hotels & Resorts", "Convention Centers", "Banquet Halls", "Outdoor Spaces"]
                    : origIdx === 2
                      ? ["Theme Décor", "Brand Styling", "Stage Backdrops", "Floral & Fabric"]
                      : origIdx === 3
                        ? ["LED Displays", "Sound Systems", "Stage Lighting", "AV Setup"]
                        : origIdx === 4
                          ? ["Guest Assistance", "VIP Hospitality", "RSVP & Check-in", "Welcome Kits"]
                          : origIdx === 5
                            ? ["Live Bands", "Emcees & Hosts", "Celebrity Artists", "Performances"]
                            : origIdx === 6
                              ? ["Fleet Management", "Airport Transfers", "Shuttle Service", "VIP Conveyance"]
                              : ["On-Site Direction", "Cue Management", "Production Crew", "Crowd Flow"];

              const tags = card.tags && card.tags.length > 0 ? card.tags : defaultTags;

              return (
                <div key={card._loopKey || idx} className="services-slider-col">
                  <div
                    className="p-4 bg-white border rounded-4 shadow-sm h-100 d-flex flex-column"
                    style={{ borderRadius: "24px", borderColor: "#F1F5F9" }}
                  >
                    {/* Orange Icon Badge */}
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center text-white mb-3"
                      style={{
                        width: "44px",
                        height: "44px",
                        background: "linear-gradient(135deg, #FF703D 0%, #F26633 100%)",
                        fontSize: "20px",
                      }}
                    >
                      {renderCardIcon(card, origIdx)}
                    </div>

                    <h3
                      className="mb-2"
                      style={{ fontSize: "18px", color: "#232323" }}
                    >
                      {card.title}
                    </h3>

                    <p
                      className="text-muted mb-4 flex-grow-1 "

                    >
                      {card.description}
                    </p>

                    {/* Sub-tags list */}
                    <div className="row g-1 border-top pt-3 mt-auto">
                      {tags.map((tag: any, tIdx: number) => (
                        <div key={tIdx} className="col-6 text-primary" style={{ fontSize: "13px", fontWeight: 500 }}>
                          • {tag}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Slider navigation arrows: ONLY show on web/desktop if more than 4 cards */}
          {endToEndCards.length >= 4 && (
            <div className="d-none d-lg-flex justify-content-center gap-3 mt-4">
              <button
                type="button"
                onClick={() => handleSliderArrow(endToEndScrollRef, "left", endToEndCards.length)}
                className="rounded-circle d-flex align-items-center justify-content-center bg-white border"
                style={{ width: "38px", height: "38px", padding: 0, borderColor: "#EAEAEA", cursor: "pointer", transition: "all 0.2s ease" }}
                aria-label="Previous"
              >
                <img src="/img/left-arrow.svg" alt="Previous" width={20} height={20} />
              </button>
              <button
                type="button"
                onClick={() => handleSliderArrow(endToEndScrollRef, "right", endToEndCards.length)}
                className="rounded-circle d-flex align-items-center justify-content-center bg-white border"
                style={{ width: "38px", height: "38px", padding: 0, borderColor: "#EAEAEA", cursor: "pointer", transition: "all 0.2s ease" }}
                aria-label="Next"
              >
                <img src="/img/right-arrow.svg" alt="Next" width={20} height={20} />
              </button>
            </div>
          )}

          {/* Mobile Dot Slider Pagination: Always show on mobile view if more than 1 card */}
          {endToEndCards.length > 1 && (
            <div className="d-flex d-lg-none align-items-center justify-content-center gap-2 mt-4">
              {endToEndCards.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() =>
                    handleSliderDotClick(
                      endToEndScrollRef,
                      dotIdx,
                      endToEndCards.length,
                      setEndToEndDot
                    )
                  }
                  aria-label={`Slide ${dotIdx + 1}`}
                  style={{
                    width: endToEndDot === dotIdx ? "32px" : "8px",
                    height: "8px",
                    borderRadius: "50px",
                    backgroundColor: endToEndDot === dotIdx ? "#F26633" : "#E2E8F0",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 4: INDUSTRIES WE SERVE
        =========================================================
      */}
      <section className="top-bottom-space bg-white">
        <div className="container-width">
          <div className="text-center mb-5" style={{ maxWidth: "860px", margin: "0 auto" }}>
            <h2
              className="mb-3"
              style={{
                fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                fontSize: "36px",
                fontWeight: 400,
                color: "#232323",
              }}
            >
              {pageData.industries.title}
            </h2>
            <p
              className="text-slate-600"
              style={{ fontSize: "14px", lineHeight: "22px" }}
            >
              {pageData.industries.subtitle}
            </p>
          </div>

          <div className="row g-4 align-items-center">
            {/* Left Column: Industry List */}
            <div className="col-12 col-md-4">
              <div className="d-flex flex-column gap-3">
                {pageData.industries.industries.map((item, idx) => {
                  const isActive = activeIndustryIdx === idx;
                  return (
                    <div
                      key={idx}
                      onClick={() => setActiveIndustryIdx(idx)}
                      className={`p-3 d-flex justify-content-between align-items-center cursor-pointer transition-all ${isActive
                        ? "text-danger  border-start border-3 border-danger ps-3"
                        : "text-dark fw-semibold ps-2"
                        }`}
                      style={{ cursor: "pointer", fontSize: "17px" }}
                    >
                      <span style={{ color: isActive ? "#F26633" : "#232323" }}>
                        {item.title}
                      </span>
                      <span style={{ color: isActive ? "#F26633" : "#94A3B8" }}>
                        &rarr;
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Active Industry Content Card */}
            <div className="col-12 col-md-8">
              <div
                className="p-4 p-md-5 bg-white border rounded-4 shadow-sm"
                style={{ borderRadius: "24px", borderColor: "#F1F5F9" }}
              >
                <h3
                  className=" mb-3"
                  style={{ fontSize: "22px", color: "#232323" }}
                >
                  {currentIndustry.title}
                </h3>
                <p
                  className="text-muted mb-4"
                  style={{ fontSize: "14px", lineHeight: "24px" }}
                >
                  {currentIndustry.description}
                </p>

                <div>
                  <h4 className="fw-semibold mb-3 fs-6 text-dark">Perfect For</h4>
                  <div className="d-flex flex-wrap gap-3">
                    {(currentIndustry.tags && currentIndustry.tags.length > 0
                      ? currentIndustry.tags
                      : ["Tech Conferences", "Product Launches", "Town Halls", "Team Building"]
                    ).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="badge bg-light text-dark border px-3 py-2 fw-medium d-inline-flex align-items-center gap-1.5"
                        style={{ fontSize: "13px", borderRadius: "8px" }}
                      >
                        <span style={{ color: "#F26633", fontSize: "10px" }}>▲</span> {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 5: WHY CHOOSE FIESTRO FOR YOUR WEDDING PLANNING?
        =========================================================
      */}
      <section className="top-bottom-space bg-white">
        <div className="container-width">
          <div className="text-center mb-4" style={{ maxWidth: "860px", margin: "0 auto" }}>
            <h2
              className="mb-3"
              style={{
                fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                fontSize: "36px",
                fontWeight: 400,
                color: "#232323",
              }}
            >
              {pageData.whyChooseFiestro.title}
            </h2>
            <p
              className="text-slate-600 mb-4"
              style={{ fontSize: "14px", lineHeight: "22px" }}
            >
              {pageData.whyChooseFiestro.subtitle}
            </p>
          </div>

          {/* Cards Track (4 across on desktop, horizontal snap on mobile) */}
          <div
            ref={whyChooseFiestroScrollRef}
            onScroll={() =>
              handleSliderScroll(
                whyChooseFiestroScrollRef,
                whyChooseFiestroFeatures.length,
                setWhyChooseFiestroDot
              )
            }
            className="services-slider-row"
          >
            {whyChooseFiestroFeatures.map((feat: any, idx: number) => (
              <div key={idx} className="services-slider-col">
                <div
                  className="p-4 bg-white border rounded-4 shadow-sm h-100 d-flex flex-column"
                  style={{ borderRadius: "24px", borderColor: "#E5E7EB" }}
                >
                  <div
                    className="rounded-circle bg-light d-flex align-items-center justify-content-center mb-3"
                    style={{ width: "38px", height: "38px", color: "#334155" }}
                  >
                    {feat.icon && feat.icon.startsWith("bi-") ? (
                      <i className={`bi ${feat.icon}`} style={{ fontSize: "18px", color: "#F26633" }}></i>
                    ) : feat.image ? (
                      <img src={feat.image} alt={feat.title} style={{ width: "20px", height: "20px", objectFit: "contain" }} />
                    ) : (
                      <i className="bi bi-lightbulb"></i>
                    )}
                  </div>
                  <h3
                    className=" mb-2"
                    style={{ fontSize: "16px", color: "#232323" }}
                  >
                    {feat.title}
                  </h3>
                  <p
                    className="text-muted small m-0 flex-grow-1"
                    style={{ fontSize: "12px", lineHeight: "18px" }}
                  >
                    {feat.description || feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator: if <= 4 hidden on desktop (d-lg-none), visible on mobile; if > 4, visible on both! */}
          {whyChooseFiestroFeatures.length > 1 && (
            <div
              className={`align-items-center justify-content-center gap-2 mt-4 ${whyChooseFiestroFeatures.length > 4 ? "d-flex" : "d-flex d-lg-none"
                }`}
            >
              {whyChooseFiestroFeatures.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() =>
                    handleSliderDotClick(
                      whyChooseFiestroScrollRef,
                      dotIdx,
                      whyChooseFiestroFeatures.length,
                      setWhyChooseFiestroDot
                    )
                  }
                  aria-label={`Slide ${dotIdx + 1}`}
                  style={{
                    width: whyChooseFiestroDot === dotIdx ? "32px" : "8px",
                    height: "8px",
                    borderRadius: "50px",
                    backgroundColor: whyChooseFiestroDot === dotIdx ? "#F26633" : "#E2E8F0",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 6: OUR CORPORATE EVENT GALLERY
        =========================================================
      */}
      <section className="top-bottom-space bg-white">
        <div className="container-width">
          <h2
            className="text-center mb-5"
            style={{
              fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
              fontSize: "36px",
              fontWeight: 400,
              color: "#232323",
            }}
          >
            {pageData.gallery.title}
          </h2>

          {/* Cards Track (3 across on desktop, horizontal snap on mobile) */}
          <div
            ref={galleryScrollRef}
            className="gallery-slider-row"
          >
            {pageData.gallery.images.map((img, idx) => {
              const rawImg = img.image || (img as any).imageUrl || (img as any).image_url || "/img/delhi-gate.png";
              const imgSrc = rawImg && rawImg.trim() ? encodeURI(rawImg.trim()) : "/img/delhi-gate.png";

              return (
                <div key={idx} className="gallery-slider-col">
                  <Link
                    href={img.link || "/services"}
                    className="text-decoration-none d-block position-relative rounded-4 overflow-hidden shadow-sm w-100"
                    style={{
                      height: "320px",
                      borderRadius: "24px",
                    }}
                  >
                    <img
                      src={imgSrc}
                      alt={img.title || "Gallery"}
                      className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
                      style={{ zIndex: 0 }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/img/delhi-gate.png";
                      }}
                    />
                    <div
                      className="position-absolute top-0 start-0 w-100 h-100"
                      style={{
                        background: "linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.85) 100%)",
                        zIndex: 1,
                      }}
                    />
                    <div
                      className="position-absolute bottom-0 start-0 w-100 p-3"
                      style={{ zIndex: 2 }}
                    >
                      <h3 className="text-white fs-5 m-0 pb-2">{img.title}</h3>
                      {img.description && (
                        <p className="text-white-50 m-0 pb-2" style={{ fontSize: "14px" }}>
                          {img.description}
                        </p>
                      )}
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Slider navigation arrows: 1-by-1 scroll */}
          {pageData.gallery.images.length > 1 && (
            <div className="d-flex justify-content-center gap-3 mt-4">
              <button
                type="button"
                onClick={() => handleSliderArrow(galleryScrollRef, "left")}
                className="rounded-circle d-flex align-items-center justify-content-center bg-white border"
                style={{ width: "38px", height: "38px", padding: 0, borderColor: "#EAEAEA", cursor: "pointer", transition: "all 0.2s ease" }}
                aria-label="Previous"
              >
                <img src="/img/left-arrow.svg" alt="Previous" width={20} height={20} />
              </button>
              <button
                type="button"
                onClick={() => handleSliderArrow(galleryScrollRef, "right")}
                className="rounded-circle d-flex align-items-center justify-content-center bg-white border"
                style={{ width: "38px", height: "38px", padding: 0, borderColor: "#EAEAEA", cursor: "pointer", transition: "all 0.2s ease" }}
                aria-label="Next"
              >
                <img src="/img/right-arrow.svg" alt="Next" width={20} height={20} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 7: REVIEWS THAT SPEAK OUR WORK
        =========================================================
      */}
      <ReviewsSection
        data={{
          title: pageData.reviews?.title || "Reviews That Speak Our Work",
          reviews:
            pageData.reviews?.reviews && pageData.reviews.reviews.length > 0
              ? pageData.reviews.reviews.map((r: any) => ({
                title: r.author || r.title || "Happy Couple",
                subtitle: r.subtitle || "Destination Wedding · Jaipur",
                description: r.description || r.text || "",
                image: r.image || r.avatar || "/img/fiestro-destination-5.png",
                rating: typeof r.rating === "number" ? r.rating : 4.0,
              }))
              : undefined,
        }}
      />

      {/* 
        =========================================================
        SECTION 8: FREQUENTLY ASKED QUESTIONS
        =========================================================
      */}
      <section className="top-bottom-space bg-white">
        <div className="container-width">
          <h2
            className="text-center mb-5"
            style={{
              fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
              fontSize: "36px",
              fontWeight: 400,
              color: "#232323",
            }}
          >
            {pageData.faqsSection.title}
          </h2>

          <div className="row g-3">
            {pageData.faqsSection.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="col-12 col-md-6">
                  <div
                    onClick={() => toggleFaq(idx)}
                    className="p-4 rounded-4 border bg-white shadow-sm cursor-pointer h-100 transition-all"
                    style={{
                      borderRadius: "18px",
                      borderColor: "#F1F5F9",
                      cursor: "pointer",
                    }}
                  >
                    <div className="d-flex justify-content-between align-items-center">
                      <h4 className="fw-bold-1 m-0 text-dark" style={{ fontSize: "16px" }}>
                        {faq.question}
                      </h4>
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 ms-2"
                        style={{
                          width: "28px",
                          height: "28px",
                          backgroundColor: isOpen ? "#232323" : "#F0F0F0",
                          color: isOpen ? "#ffffff" : "#232323",
                          transition: "all 0.25s ease",
                        }}
                        aria-label={isOpen ? "Collapse FAQ" : "Expand FAQ"}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{
                            transition: "transform 0.25s ease",
                            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                          }}
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </div>
                    </div>

                    {isOpen && (
                      <p
                        className="mt-3 m-0 text-muted"
                        style={{ fontSize: "13px", lineHeight: "20px" }}
                      >
                        {faq.answer}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 9: SEO FOOTER BRAND STORY
        =========================================================
      */}
      <section className="top-bottom-space">
        <div className="container-width">
          <div
            className=""
            style={{ fontSize: "16px", lineHeight: "24px", whiteSpace: "pre-line" }}
          >
            {pageData.seoFooter.content}
          </div>
        </div>
      </section>


    </div>
  );
}
