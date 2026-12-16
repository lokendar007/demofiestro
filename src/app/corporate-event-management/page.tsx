"use client";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { openPlanEventModal } from "@/components/PlanMyEventModal";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  fetchServicesPage,
  ServicesPageData,
  DEFAULT_SERVICES_PAGE_DATA,
} from "@/services/pagesService";
import EventPlanningContactSection from "@/components/EventPlanningContactSection";
import ReviewsSection from "@/components/ReviewsSection";
import FaqSection from "@/components/FaqSection";
import BrandStorySection from "@/components/BrandStorySection";

export default function ServicesPage() {
  const [pageData, setPageData] = useState<ServicesPageData>(DEFAULT_SERVICES_PAGE_DATA);
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);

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

  const handleSliderScroll = (
    ref: React.RefObject<HTMLDivElement | null>,
    totalItems: number,
    setDot: (idx: number) => void
  ) => {
    if (!ref.current) return;
    const container = ref.current;
    const card = container.firstElementChild as HTMLElement;
    if (!card) return;
    const cardWidth = card.offsetWidth + 16;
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
    const card = container.firstElementChild as HTMLElement;
    if (!card) return;
    const cardWidth = card.offsetWidth + 16;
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
    direction: "left" | "right"
  ) => {
    if (!ref.current) return;
    const container = ref.current;
    const card = container.firstElementChild as HTMLElement;
    const step = card ? card.offsetWidth + 16 : container.clientWidth;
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
        const data = await fetchServicesPage("corporate-event-management");
        if (data) setPageData(data);
      } catch (err) {
        console.warn("Failed to load Services CMS data:", err);
      }
    }
    loadData();
  }, []);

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

  // Dynamic card icon renderer for Why Choose Fiestro section
  const renderWhyChooseIcon = (feat: any, idx: number) => {
    const rawVal = (
      feat.icon ||
      feat.image ||
      feat.iconImage ||
      feat.iconSrc ||
      ""
    ).trim();

    if (!rawVal) {
      const defaultIcons = ["bi-lightbulb", "bi-graph-up-arrow", "bi-compass", "bi-diagram-3"];
      return (
        <i
          className={`bi ${defaultIcons[idx % 4] || "bi-lightbulb"} why-choose-icon-glyph`}
          style={{ fontSize: "20px" }}
        />
      );
    }

    if (rawVal.startsWith("<svg")) {
      return (
        <span
          className="why-choose-icon-svg"
          dangerouslySetInnerHTML={{ __html: rawVal }}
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

    if (rawVal.startsWith("bi-")) {
      return (
        <i
          className={`bi ${rawVal} why-choose-icon-glyph`}
          style={{ fontSize: "20px" }}
        />
      );
    }

    return (
      <img
        src={rawVal}
        alt={feat.title || "Icon"}
        className="why-choose-icon-img"
        style={{
          width: "24px",
          height: "24px",
          objectFit: "contain",
        }}
      />
    );
  };

  const handleScrollOneCard = (
    ref: React.RefObject<HTMLDivElement | null>,
    direction: "left" | "right"
  ) => {
    if (!ref.current) return;
    const container = ref.current;
    const card = container.firstElementChild as HTMLElement;
    const step = card ? card.offsetWidth + 16 : 320;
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

  const whyChooseFeatures = pageData.whyChoose?.features || [];
  const endToEndCards = pageData.endToEnd?.cards || [];
  const whyChooseFiestroFeatures = pageData.whyChooseFiestro?.features || [];

  return (
    <div className="bg-white text-slate-800" style={{ fontFamily: "var(--font-jost), Jost, sans-serif" }}>
      {pageData.custom_schema && <PageJsonLd schema={pageData.custom_schema} />}
      {/* 
        =========================================================
        SECTION 1: HERO HEADER SECTION
        =========================================================
      */}
      <section className="pt-5 pb-4 text-center bg-white">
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
      <section className="py-5 bg-white">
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
                setWhyChooseDot
              )
            }
            className="services-slider-row"
          >
            {whyChooseFeatures.map((feature, idx) => (
              <div key={idx} className="services-slider-col">
                <div
                  className="position-relative overflow-hidden shadow-sm w-100 d-flex flex-column justify-content-end p-4 text-white"
                  style={{
                    height: "360px",
                    borderRadius: "20px",
                    backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.85) 100%), url(${feature.image || "/img/delhi-gate.png"})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <h3
                    className=" mb-2 text-white"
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
            ))}
          </div>

          {/* Desktop Slider navigation arrows: ONLY show on web/desktop if more than 4 cards */}
          {whyChooseFeatures.length > 4 && (
            <div className="d-none d-lg-flex justify-content-center gap-3 mt-4">
              <button
                onClick={() => handleSliderArrow(whyChooseScrollRef, "left")}
                className="rounded-circle d-flex align-items-center justify-content-center bg-white border"
                style={{ width: "38px", height: "38px", padding: 0, borderColor: "#EAEAEA", cursor: "pointer" }}
                aria-label="Previous"
              >
                <img src="/img/left-arrow.svg" alt="Previous" width={20} height={20} />
              </button>
              <button
                onClick={() => handleSliderArrow(whyChooseScrollRef, "right")}
                className="rounded-circle d-flex align-items-center justify-content-center bg-white border"
                style={{ width: "38px", height: "38px", padding: 0, borderColor: "#EAEAEA", cursor: "pointer" }}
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
      <section className="py-5 bg-white">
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

          <style>{`
            .end-to-end-card {
              border: 2px solid #F1F5F9;
              border-radius: 24px;
              background-color: #ffffff;
              box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
              transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;
              cursor: pointer;
            }
            .end-to-end-card:hover {
              border-color: #F26633 !important;
              box-shadow: 0 6px 24px rgba(242, 102, 51, 0.12) !important;
              transform: translateY(-2px);
            }
            .end-to-end-tag {
              font-family: var(--font-jost), Jost, sans-serif;
              font-size: 12px;
              line-height: 18px;
              font-weight: 500;
              color: #634CE4;
            }
          `}</style>

          {/* Cards Track (4 across on desktop, horizontal snap on mobile) */}
          <div
            ref={endToEndScrollRef}
            onScroll={() =>
              handleSliderScroll(
                endToEndScrollRef,
                endToEndCards.length,
                setEndToEndDot
              )
            }
            className="services-slider-row"
          >
            {endToEndCards.map((card, idx) => {
              const defaultTags =
                idx === 0
                  ? ["Event Design", "Theme Planning", "Execution Strategy", "Timeline Management"]
                  : idx === 1
                    ? ["Hotels & Resorts", "Convention Centers", "Banquet Halls", "Outdoor Spaces"]
                    : idx === 2
                      ? ["Theme Décor", "Brand Styling", "Stage Backdrops", "Floral & Fabric"]
                      : idx === 3
                        ? ["LED Displays", "Sound Systems", "Stage Lighting", "AV Setup"]
                        : idx === 4
                          ? ["Guest Assistance", "VIP Hospitality", "RSVP & Check-in", "Welcome Kits"]
                          : idx === 5
                            ? ["Live Bands", "Emcees & Hosts", "Celebrity Artists", "Performances"]
                            : idx === 6
                              ? ["Fleet Management", "Airport Transfers", "Shuttle Service", "VIP Conveyance"]
                              : ["On-Site Direction", "Cue Management", "Production Crew", "Crowd Flow"];

              let cardTags: any = card.tags;
              if (typeof cardTags === "string") {
                cardTags = cardTags.split(",").map((t: string) => t.trim()).filter(Boolean);
              }
              const tags = Array.isArray(cardTags) && cardTags.length > 0 ? cardTags : defaultTags;

              return (
                <div key={idx} className="services-slider-col">
                  <div
                    className="p-4 h-100 d-flex flex-column end-to-end-card"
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
                      {renderCardIcon(card, idx)}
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
                    <div className="row g-1 border-top pt-3 mt-auto" style={{ borderColor: "#F1F5F9" }}>
                      {tags.map((tag, tIdx) => (
                        <div key={tIdx} className="col-6 end-to-end-tag">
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
          {endToEndCards.length > 4 && (
            <div className="d-none d-lg-flex justify-content-center gap-3 mt-4">
              <button
                onClick={() => handleSliderArrow(endToEndScrollRef, "left")}
                className="rounded-circle d-flex align-items-center justify-content-center bg-white border"
                style={{ width: "38px", height: "38px", padding: 0, borderColor: "#EAEAEA", cursor: "pointer" }}
                aria-label="Previous"
              >
                <img src="/img/left-arrow.svg" alt="Previous" width={20} height={20} />
              </button>
              <button
                onClick={() => handleSliderArrow(endToEndScrollRef, "right")}
                className="rounded-circle d-flex align-items-center justify-content-center bg-white border"
                style={{ width: "38px", height: "38px", padding: 0, borderColor: "#EAEAEA", cursor: "pointer" }}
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
      <section className="py-5 bg-white">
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
                      className="py-3 px-2 d-flex justify-content-between align-items-center cursor-pointer transition-all"
                      style={{ cursor: "pointer", fontSize: "18px" }}
                    >
                      <span
                        style={{
                          color: isActive ? "#F26633" : "#232323",
                          fontWeight: isActive ? 500 : 400,
                          transition: "color 0.2s ease",
                        }}
                      >
                        {item.title}
                      </span>
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={isActive ? "#F26633" : "#232323"}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ transition: "stroke 0.2s ease" }}
                      >
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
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
                  className="mb-3"
                  style={{
                    fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                    fontSize: "26px",
                    fontWeight: 400,
                    color: "#232323",
                  }}
                >
                  {currentIndustry.title}
                </h3>
                <p
                  className="text-muted mb-4"
                  style={{
                    fontFamily: "var(--font-jost), Jost, sans-serif",
                    fontSize: "14px",
                    lineHeight: "24px",
                    color: "#4E5152",
                  }}
                >
                  {currentIndustry.description}
                </p>

                <hr
                  className="my-4"
                  style={{ borderColor: "#ECECEC", opacity: 0.6 }}
                />

                <div>
                  <h4
                    className="mb-3"
                    style={{
                      fontFamily: "var(--font-jost), Jost, sans-serif",
                      fontSize: "16px",
                      fontWeight: 500,
                      color: "#232323",
                    }}
                  >
                    Perfect For
                  </h4>
                  <div className="d-flex flex-wrap gap-4 align-items-center">
                    {(() => {
                      const defaultIndustryTags: Record<string, string[]> = {
                        "it & technology": ["Tech Conferences", "Product Launches", "Town Halls", "Team Building"],
                        "healthcare": ["Medical Conferences", "CME Workshops", "Health Summits", "Product Launches"],
                        "education": ["Academic Summits", "Campus Drives", "Graduation Ceremonies", "Annual Fests"],
                        "banking & finance": ["Annual Stakeholder Meets", "Executive Retreats", "FinTech Summits", "Investor Meets"],
                      };

                      let industryTags: string[] = [];
                      const rawTags = (currentIndustry as any).tags || (currentIndustry as any).perfectFor || (currentIndustry as any).points;
                      if (Array.isArray(rawTags) && rawTags.length > 0) {
                        industryTags = rawTags;
                      } else if (typeof rawTags === "string" && rawTags.trim().length > 0) {
                        industryTags = rawTags.split(",").map((t: string) => t.trim()).filter(Boolean);
                      } else {
                        const key = (currentIndustry.title || "").toLowerCase().trim();
                        industryTags = defaultIndustryTags[key] || ["Tech Conferences", "Product Launches", "Town Halls", "Team Building"];
                      }

                      return industryTags.map((tag, tIdx) => (
                        <div
                          key={tIdx}
                          className="d-inline-flex align-items-center"
                          style={{ gap: "8px" }}
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="#F26633"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M12 4L21 19.5H3L12 4Z"
                              stroke="#F26633"
                              strokeWidth="2.5"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span
                            style={{
                              fontFamily: "var(--font-jost), Jost, sans-serif",
                              fontSize: "14px",
                              fontWeight: 500,
                              color: "#232323",
                            }}
                          >
                            {tag}
                          </span>
                        </div>
                      ));
                    })()}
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
      <section className="py-5 bg-white">
        <style>{`
          .why-choose-card {
            background-color: #ffffff;
            border: 2px solid #F1F5F9;
            border-radius: 18px;
            box-shadow: 0 2px 12px rgba(0, 0, 0, 0.03);
            transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;
            cursor: pointer;
          }
          .why-choose-card:hover {
            border-color: #F26633 !important;
            box-shadow: 0 4px 32px rgba(0, 0, 0, 0.08) !important;
            transform: translateY(-2px);
          }
          .why-choose-icon-socket {
            width: 48px;
            height: 48px;
            border-radius: 14px;
            background-color: #F8F9FA;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.25s ease;
            margin-bottom: 20px;
            flex-shrink: 0;
          }
          .why-choose-card:hover .why-choose-icon-socket {
            background: linear-gradient(135deg, #FF703D 0%, #F26633 100%) !important;
            box-shadow: 0 4px 14px rgba(242, 102, 51, 0.35);
          }
          .why-choose-card .why-choose-icon-img {
            filter: brightness(0) saturate(100%) opacity(0.85);
            transition: filter 0.25s ease;
          }
          .why-choose-card:hover .why-choose-icon-img {
            filter: brightness(0) invert(1) !important;
          }
          .why-choose-card .why-choose-icon-glyph {
            color: #232323;
            transition: color 0.25s ease;
          }
          .why-choose-card:hover .why-choose-icon-glyph {
            color: #ffffff !important;
          }
          .why-choose-card .why-choose-icon-svg svg {
            stroke: #232323;
            transition: stroke 0.25s ease, fill 0.25s ease;
          }
          .why-choose-card:hover .why-choose-icon-svg svg {
            stroke: #ffffff !important;
            fill: #ffffff !important;
          }
          .why-choose-nav-btn:hover {
            border-color: #232323 !important;
            background-color: #f8f9fa !important;
          }
        `}</style>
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
            className="services-slider-row"
          >
            {whyChooseFiestroFeatures.map((feat: any, idx: number) => (
              <div key={idx} className="services-slider-col">
                <div className="p-4 h-100 d-flex flex-column why-choose-card">
                  <div className="why-choose-icon-socket">
                    {renderWhyChooseIcon(feat, idx)}
                  </div>
                  <h3
                    className="mb-2"
                    style={{
                      fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                      fontSize: "18px",
                      fontWeight: 400,
                      color: "#232323",
                      lineHeight: "1.3",
                    }}
                  >
                    {feat.title}
                  </h3>
                  <p
                    className="text-muted small m-0 flex-grow-1"
                    style={{
                      fontFamily: "var(--font-jost), Jost, sans-serif",
                      fontSize: "13px",
                      lineHeight: "20px",
                      color: "#6B7280",
                    }}
                  >
                    {feat.description || feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Navigation Buttons: click 1 by 1 card scroll */}
          {whyChooseFiestroFeatures.length > 1 && (
            <div className="d-flex justify-content-center align-items-center gap-3 mt-4 pt-2">
              <button
                type="button"
                onClick={() => handleScrollOneCard(whyChooseFiestroScrollRef, "left")}
                aria-label="Previous Feature"
                className="why-choose-nav-btn d-flex align-items-center justify-content-center p-0"
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "50%",
                  backgroundColor: "#ffffff",
                  border: "1.5px solid #ECECEC",
                  boxShadow: "0 2px 10px rgba(0, 0, 0, 0.06)",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <polygon points="6.2,12 12.5,7 12.5,17" fill="#232323" />
                  <rect
                    x="15.5"
                    y="3"
                    width="2.4"
                    height="18"
                    rx="1.2"
                    fill="#232323"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => handleScrollOneCard(whyChooseFiestroScrollRef, "right")}
                aria-label="Next Feature"
                className="why-choose-nav-btn d-flex align-items-center justify-content-center p-0"
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "50%",
                  backgroundColor: "#ffffff",
                  border: "1.5px solid #ECECEC",
                  boxShadow: "0 2px 10px rgba(0, 0, 0, 0.06)",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="6.1"
                    y="3"
                    width="2.4"
                    height="18"
                    rx="1.2"
                    fill="#232323"
                  />
                  <polygon points="11.5,7 17.8,12 11.5,17" fill="#232323" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 6: OUR CORPORATE EVENT GALLERY
        =========================================================
      */}
      <section className="py-5 bg-white">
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
            {pageData.gallery.images.map((img, idx) => (
              <div key={idx} className="gallery-slider-col">
                <Link
                  href={img.link || "/services"}
                  className="text-decoration-none d-block position-relative rounded-4 overflow-hidden shadow-sm w-100"
                  style={{
                    height: "320px",
                    backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.85) 100%), url(${img.image || "/img/delhi-gate.png"})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    borderRadius: "24px",
                  }}
                >
                  <div
                    className="position-absolute bottom-0 start-0 w-100 p-3"
                    style={{ zIndex: 2 }}
                  >
                    <h3 className=" text-white fs-5 m-0">{img.title}</h3>
                    {img.description && (
                      <p className="text-white-50 small m-0" style={{ fontSize: "11px" }}>
                        {img.description}
                      </p>
                    )}
                  </div>
                </Link>
              </div>
            ))}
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
      <FaqSection data={pageData.faqsSection} />

      {/* 
        =========================================================
        SECTION 9: SEO FOOTER BRAND STORY
        =========================================================
      */}
      <BrandStorySection data={pageData.seoFooter} />

    </div>
  );
}
