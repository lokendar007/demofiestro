"use client";

import React, { useState } from "react";
import Link from "next/link";
import { openPlanEventModal } from "@/components/PlanMyEventModal";
import {
  RealWeddingsListingPageData,
  DEFAULT_REAL_WEDDINGS_PAGE_DATA,
} from "@/services/pagesService";
import PartnerLogosSection from "@/components/PartnerLogosSection";
import PageJsonLd from "@/components/seo/PageJsonLd";

interface RealWeddingsClientProps {
  initialData?: RealWeddingsListingPageData;
}

export default function RealWeddingsClient({
  initialData,
}: RealWeddingsClientProps) {
  const pageData = initialData || DEFAULT_REAL_WEDDINGS_PAGE_DATA;
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [visibleMobileCount, setVisibleMobileCount] = useState<number>(3);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const weddingsList =
    pageData.grid?.weddings && pageData.grid.weddings.length > 0
      ? pageData.grid.weddings
      : DEFAULT_REAL_WEDDINGS_PAGE_DATA.grid.weddings;

  const pageTitle = pageData.hero?.title || "Real Weddings";
  const pageSubtitle = pageData.hero?.subtitle || "";

  return (
    <div className="min-vh-100 d-flex flex-column bg-white py-5">
      {pageData.custom_schema && <PageJsonLd schema={pageData.custom_schema} />}
      <main className="flex-grow-1">
        <div className="container-width">
          {/* Top Section Header */}
          <div className="text-center top-bottom-space pt-3 pb-2">
            <h1 className="real-weddings-page-title mb-3">{pageTitle}</h1>
            {pageSubtitle && (
              <p className="real-weddings-page-subtitle mx-auto mb-4">
                {pageSubtitle}
              </p>
            )}
            {/* Plan My Wedding Button */}
            <div className="d-flex justify-content-center">
              {(() => {
                const rawLink = pageData.hero?.cta_btn_link || "";
                const hasValidUrl =
                  Boolean(rawLink) &&
                  typeof rawLink === "string" &&
                  rawLink.trim() !== "" &&
                  rawLink.trim() !== "#" &&
                  !rawLink.trim().startsWith("#inquiry") &&
                  !rawLink.trim().startsWith("#contact") &&
                  rawLink.trim() !== "/contact-us" &&
                  rawLink.trim() !== "/contact";

                return hasValidUrl ? (
                  <Link
                    href={rawLink}
                    className="btn-plan-my-wedding text-decoration-none d-inline-flex align-items-center justify-content-center"
                  >
                    {pageData.hero?.cta_btn_text || "Plan My Wedding"}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => openPlanEventModal()}
                    data-open-plan-modal="true"
                    className="btn-plan-my-wedding"
                  >
                    {pageData.hero?.cta_btn_text || "Plan My Wedding"}
                  </button>
                );
              })()}
            </div>
          </div>

          {/* 3-Column Real Weddings Grid */}
          <div className="row real-weddings-grid-row top-bottom-space pt-4 pt-md-5">
            {weddingsList.map((wedding, idx) => {
              const bannerImg =
                wedding.bannerImage ||
                (wedding as any).banner ||
                "/img/jaisalmer-killa.png";
              const avatarImg =
                wedding.avatarImage ||
                (wedding as any).avatar ||
                "/img/wedding-gallery-1.png";
              const venueName = wedding.venue || "Fairmont, Jaipur";
              const locationTitle = wedding.location || "Jaisalmer, Rajasthan";
              const locationSubtitle =
                wedding.subtitle ||
                "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.";
              const storyUrl =
                wedding.linkUrl || (wedding as any).link || "/real-weddings";
              const isHiddenOnMobile = idx >= visibleMobileCount;

              const hasStoryUrl =
                Boolean(storyUrl) &&
                storyUrl.trim() !== "" &&
                storyUrl.trim() !== "#" &&
                !storyUrl.trim().startsWith("#inquiry") &&
                !storyUrl.trim().startsWith("#contact");

              return (
                <div
                  key={idx}
                  className={`col-12 col-md-6 col-lg-4 ${
                    isHiddenOnMobile ? "d-none d-md-block" : ""
                  }`}
                >
                  <div className="real-wedding-card h-100">
                    {/* Banner Image with Location Title + Subtitle Overlay & Arrow Button */}
                    <div className="real-wedding-banner">
                      <img
                        src={bannerImg}
                        alt={wedding.title || "Real Wedding"}
                        className="real-wedding-banner-img"
                      />
                      <div className="real-wedding-banner-overlay">
                        <div className="real-wedding-banner-info">
                          <h4 className="real-wedding-location-title">
                            {locationTitle}
                          </h4>
                          <p className="real-wedding-location-desc">
                            {locationSubtitle}
                          </p>
                        </div>
                        {hasStoryUrl ? (
                          <Link
                            href={storyUrl}
                            className="real-wedding-banner-btn"
                            aria-label={`Read story for ${wedding.title}`}
                          >
                            <i className="bi bi-arrow-up-right"></i>
                          </Link>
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

                    {/* Card Header (Avatar Profile Pic & Venue Badge) */}
                    <div className="real-wedding-header">
                      <div className="real-wedding-avatar-wrapper">
                        <img
                          src={avatarImg}
                          alt={wedding.title || "Couple"}
                          className="real-wedding-avatar"
                        />
                      </div>
                      <div className="real-wedding-location-badge">
                        <i className="bi bi-geo-alt-fill"></i>
                        <span>{venueName}</span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="real-wedding-body">
                      <h3 className="real-wedding-couple">{wedding.title}</h3>
                      <p className="real-wedding-desc">{wedding.description}</p>
                      {hasStoryUrl ? (
                        <Link href={storyUrl} className="real-wedding-story-link">
                          Read Their Story <i className="bi bi-arrow-right ms-1"></i>
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openPlanEventModal()}
                          data-open-plan-modal="true"
                          className="real-wedding-story-link bg-transparent border-0 p-0 text-start"
                          style={{ cursor: "pointer" }}
                        >
                          Read Their Story <i className="bi bi-arrow-right ms-1"></i>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile "See More" Button */}
          {visibleMobileCount < weddingsList.length && (
            <div className="real-weddings-see-more-wrapper">
              <button
                type="button"
                onClick={() => setVisibleMobileCount((prev) => prev + 3)}
                className="btn-see-more-mobile"
              >
                See More
              </button>
            </div>
          )}

          {/* Featured In / Brand Logos Section */}
          {pageData.partners?.partners && pageData.partners.partners.length > 0 && (
            <PartnerLogosSection
              title={pageData.partners?.title || "Featured In"}
              partners={pageData.partners?.partners}
            />
          )}

          {/* FAQs Section */}
          {pageData.faqsSection && pageData.faqsSection.faqs?.length > 0 && (
            <div className="top-bottom-space">
              <div className="text-center mb-4">
                <h3 className="h3 fw-bold text-dark mb-2">
                  {pageData.faqsSection.title || "Frequently Asked Questions"}
                </h3>
              </div>
              <div className="mx-auto" style={{ maxWidth: "800px" }}>
                {pageData.faqsSection.faqs.map((faq, fIdx) => (
                  <div
                    key={fIdx}
                    className="border border-1 rounded-4 mb-3 overflow-hidden bg-white shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(fIdx)}
                      className="w-100 d-flex justify-content-between align-items-center p-3 text-start bg-transparent border-0 fw-semibold text-dark"
                    >
                      <span>{faq.question}</span>
                      <i
                        className={`bi ${
                          openFaqIndex === fIdx ? "bi-chevron-up" : "bi-chevron-down"
                        } text-muted`}
                      ></i>
                    </button>
                    {openFaqIndex === fIdx && (
                      <div className="p-3 pt-0 text-muted small border-top">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SEO Footer Brand Story Section */}
          {pageData.seoFooter && pageData.seoFooter.content && (
            <div className="top-bottom-space">
              <div className="p-4 p-md-5 bg-light rounded-4 border border-light">
                <h3 className="h4 fw-bold text-dark mb-3">
                  {pageData.seoFooter.title || "About Fiestro Events Real Weddings"}
                </h3>
                <div className="text-muted small lh-lg whitespace-pre-line">
                  {pageData.seoFooter.content}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
