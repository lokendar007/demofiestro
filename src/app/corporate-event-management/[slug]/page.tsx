"use client";
import { openPlanEventModal } from "@/components/PlanMyEventModal";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  fetchServicesPage,
  ServicesPageData,
  DEFAULT_SERVICES_PAGE_DATA,
} from "@/services/pagesService";
import EventPlanningContactSection from "@/components/EventPlanningContactSection";
import PageJsonLd from "@/components/seo/PageJsonLd";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ServicesSlugPage({ params }: PageProps) {
  const { slug } = use(params);
  const [pageData, setPageData] = useState<ServicesPageData>(DEFAULT_SERVICES_PAGE_DATA);
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Sliders active indices
  const [whyChooseIdx, setWhyChooseIdx] = useState(0);
  const [endToEndIdx, setEndToEndIdx] = useState(0);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [reviewsIdx, setReviewsIdx] = useState(0);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchServicesPage(slug);
        if (data) setPageData(data);
      } catch (err) {
        console.warn("Failed to load Services CMS data for slug:", slug, err);
      }
    }
    loadData();
  }, [slug]);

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

  return (
    <div className="bg-white text-slate-800" style={{ fontFamily: "var(--font-jost), Jost, sans-serif" }}>
      {pageData.custom_schema && <PageJsonLd schema={pageData.custom_schema} />}
      {/* 
        =========================================================
        SECTION 1: HERO HEADER SECTION
        =========================================================
      */}
      <section className="pt-5 pb-4 text-center bg-white">
        <div className="container" style={{ maxWidth: "860px" }}>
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
        <div className="container">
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

          <div className="row g-3">
            {pageData.whyChoose.features.map((feature, idx) => (
              <div key={idx} className="col-12 col-sm-6 col-lg-3">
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
                    className="fw-bold mb-2 text-white"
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

          {/* Slider navigation arrows */}
          <div className="d-flex justify-content-center gap-3 mt-4">
            <button
              onClick={() => setWhyChooseIdx(Math.max(0, whyChooseIdx - 1))}
              className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: "38px", height: "38px", padding: 0 }}
            >
              <i className="bi bi-chevron-left"></i>
            </button>
            <button
              onClick={() => setWhyChooseIdx(whyChooseIdx + 1)}
              className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: "38px", height: "38px", padding: 0 }}
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 3: END-TO-END CORPORATE EVENT MANAGEMENT SERVICES
        =========================================================
      */}
      <section className="py-5 bg-white">
        <div className="container">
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

          <div className="row g-3">
            {pageData.endToEnd.cards.map((card, idx) => {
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

              const tags = card.tags && card.tags.length > 0 ? card.tags : defaultTags;

              return (
                <div key={idx} className="col-12 col-sm-6 col-lg-3">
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
                      {renderCardIcon(card, idx)}
                    </div>

                    <h3
                      className="fw-bold mb-2"
                      style={{ fontSize: "18px", color: "#232323" }}
                    >
                      {card.title}
                    </h3>

                    <p
                      className="text-muted small mb-4 flex-grow-1"
                      style={{ fontSize: "12px", lineHeight: "18px" }}
                    >
                      {card.description}
                    </p>

                    {/* Sub-tags list */}
                    <div className="row g-1 border-top pt-3">
                      {tags.map((tag, tIdx) => (
                        <div key={tIdx} className="col-6 text-primary" style={{ fontSize: "11px", fontWeight: 500 }}>
                          • {tag}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="d-flex justify-content-center gap-3 mt-4">
            <button
              onClick={() => setEndToEndIdx(Math.max(0, endToEndIdx - 1))}
              className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: "38px", height: "38px", padding: 0 }}
            >
              <i className="bi bi-chevron-left"></i>
            </button>
            <button
              onClick={() => setEndToEndIdx(endToEndIdx + 1)}
              className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: "38px", height: "38px", padding: 0 }}
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 4: INDUSTRIES WE SERVE
        =========================================================
      */}
      <section className="py-5 bg-white">
        <div className="container">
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
                      className={`p-3 d-flex justify-content-between align-items-center cursor-pointer transition-all ${
                        isActive
                          ? "text-danger fw-bold border-start border-3 border-danger ps-3"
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
                  className="fw-bold mb-3"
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
      <section className="py-5 bg-white">
        <div className="container">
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

          <div className="row g-3">
            {pageData.whyChooseFiestro.features.map((feat, idx) => (
              <div key={idx} className="col-12 col-sm-6 col-lg-3">
                <div
                  className="p-4 bg-white border rounded-4 shadow-sm h-100 d-flex flex-column"
                  style={{ borderRadius: "24px", borderColor: "#E5E7EB" }}
                >
                  <div
                    className="rounded-circle bg-light d-flex align-items-center justify-content-center mb-3"
                    style={{ width: "38px", height: "38px", color: "#334155" }}
                  >
                    <i className="bi bi-lightbulb"></i>
                  </div>
                  <h3
                    className="fw-bold mb-2"
                    style={{ fontSize: "16px", color: "#232323" }}
                  >
                    {feat.title}
                  </h3>
                  <p
                    className="text-muted small m-0"
                    style={{ fontSize: "12px", lineHeight: "18px" }}
                  >
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="d-flex justify-content-center gap-2 mt-4">
            <span
              style={{
                width: "32px",
                height: "8px",
                borderRadius: "50px",
                backgroundColor: "#F26633",
              }}
            />
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50px",
                backgroundColor: "#E2E8F0",
              }}
            />
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50px",
                backgroundColor: "#E2E8F0",
              }}
            />
          </div>
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 6: OUR CORPORATE EVENT GALLERY
        =========================================================
      */}
      <section className="py-5 bg-white">
        <div className="container">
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

          <div className="row g-3">
            {pageData.gallery.images.map((img, idx) => (
              <div key={idx} className="col-12 col-md-4">
                <Link
                  href={img.link || "/services"}
                  className="text-decoration-none d-block position-relative rounded-4 overflow-hidden shadow-sm"
                  style={{
                    height: "320px",
                    backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.85) 100%), url(${img.image || "/img/delhi-gate.png"})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    borderRadius: "24px",
                  }}
                >
                  <div className="position-absolute bottom-0 start-0 w-100 p-3 d-flex justify-content-between align-items-end">
                    <div>
                      <h3 className="fw-bold text-white fs-5 m-0">{img.title}</h3>
                      {img.description && (
                        <p className="text-white-50 small m-0" style={{ fontSize: "11px" }}>
                          {img.description}
                        </p>
                      )}
                    </div>
                    <div
                      className="bg-dark bg-opacity-50 text-white rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: "34px", height: "34px", backdropFilter: "blur(4px)" }}
                    >
                      <i className="bi bi-arrow-up-right"></i>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <div className="d-flex justify-content-center gap-3 mt-4">
            <button
              onClick={() => setGalleryIdx(Math.max(0, galleryIdx - 1))}
              className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: "38px", height: "38px", padding: 0 }}
            >
              <i className="bi bi-chevron-left"></i>
            </button>
            <button
              onClick={() => setGalleryIdx(galleryIdx + 1)}
              className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: "38px", height: "38px", padding: 0 }}
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 7: REVIEWS THAT SPEAK OUR WORK
        =========================================================
      */}
      <section className="py-5 bg-white">
        <div className="container">
          <h2
            className="text-center mb-5"
            style={{
              fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
              fontSize: "36px",
              fontWeight: 400,
              color: "#232323",
            }}
          >
            {pageData.reviews.title}
          </h2>

          <div className="row g-3">
            {pageData.reviews.reviews.map((rev, idx) => (
              <div key={idx} className="col-12 col-sm-6 col-lg-3">
                <div className="d-flex flex-column h-100">
                  {/* Speech bubble card */}
                  <div
                    className="p-4 bg-white border rounded-4 shadow-sm position-relative mb-3 flex-grow-1"
                    style={{ borderRadius: "20px", borderColor: "#F1F5F9" }}
                  >
                    <p
                      className="text-muted mb-3"
                      style={{ fontSize: "12px", lineHeight: "19px" }}
                    >
                      {rev.description}
                    </p>

                    <div className="d-flex align-items-center gap-1">
                      {[...Array(5)].map((_, sIdx) => (
                        <i key={sIdx} className="bi bi-star-fill text-warning" style={{ fontSize: "13px" }}></i>
                      ))}
                      <span className="small text-muted ms-1 fw-bold">
                        {rev.rating || 4.0}
                      </span>
                    </div>
                  </div>

                  {/* Author avatar & info */}
                  <div className="d-flex align-items-center gap-2 px-2">
                    <div
                      className="position-relative overflow-hidden rounded-circle border shadow-sm flex-shrink-0"
                      style={{ width: "40px", height: "40px" }}
                    >
                      <Image
                        src={rev.image || "/img/fiestro-destination-5.png"}
                        alt={rev.author || rev.title}
                        fill
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <div>
                      <div className="fw-bold text-dark" style={{ fontSize: "13px" }}>
                        {rev.author || rev.title}
                      </div>
                      <div className="text-muted" style={{ fontSize: "11px" }}>
                        {rev.subtitle || "Destination Wedding · Jaipur"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="d-flex justify-content-center gap-3 mt-4">
            <button
              onClick={() => setReviewsIdx(Math.max(0, reviewsIdx - 1))}
              className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: "38px", height: "38px", padding: 0 }}
            >
              <i className="bi bi-chevron-left"></i>
            </button>
            <button
              onClick={() => setReviewsIdx(reviewsIdx + 1)}
              className="btn btn-outline-secondary rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: "38px", height: "38px", padding: 0 }}
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 8: FREQUENTLY ASKED QUESTIONS
        =========================================================
      */}
      <section className="py-5 bg-white">
        <div className="container" style={{ maxWidth: "1000px" }}>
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
                      <h4 className="fw-semibold m-0 text-dark" style={{ fontSize: "16px" }}>
                        {faq.question}
                      </h4>
                      <div
                        className="rounded-circle bg-dark text-white d-flex align-items-center justify-content-center flex-shrink-0 ms-2"
                        style={{ width: "24px", height: "24px", fontSize: "14px" }}
                      >
                        {isOpen ? "−" : "+"}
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
      <section className="py-5 bg-light border-top">
        <div className="container" style={{ maxWidth: "1100px" }}>
          <div
            className="text-secondary small"
            style={{ fontSize: "13px", lineHeight: "24px", whiteSpace: "pre-line" }}
          >
            {pageData.seoFooter.content}
          </div>
        </div>
      </section>

      {/* Event Planning Contact Section */}
      <EventPlanningContactSection />
    </div>
  );
}
