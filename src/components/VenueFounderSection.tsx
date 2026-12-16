"use client";

import React from "react";

const BIO_TEXT =
  "At Fiestro, our vision is to transform weddings and celebrations into extraordinary experiences that are deeply personal, beautifully designed, and unforgettable. We aim to be a trusted partner for couples who seek more than just an event—they seek a celebration that truly reflects their story, traditions, dreams, and individuality. From intimate ceremonies to grand destination weddings, we bring together creativity, thoughtful planning, refined aesthetics, and seamless execution. Our goal is to set new standards in wedding experiences by combining innovative ideas with timeless elegance, ensuring every detail feels intentional and every moment becomes a cherished memory for couples, families, and guests. At Fiestro, our vision is to transform weddings and celebrations into extraordinary experiences that are deeply personal, beautifully designed, and unforgettable. We aim to be a trusted partner for couples who seek more than just an event—they seek a celebration that truly reflects their story, traditions, dreams, and individuality. From intimate ceremonies to grand destination weddings, we bring together creativity, thoughtful planning, refined aesthetics, and seamless execution. Our goal is to set new standards in wedding experiences by combining innovative ideas with timeless elegance, ensuring every detail feels intentional and every moment becomes a cherished memory for couples, families, and guests.";

export default function VenueFounderSection() {
  const sajjanImgUrl =
    "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/root/sajjan-sir-image-4302b7a6-e3d4-44d5-ad60-37404227ce6b.png";

  return (
    <section className="venue-founder-section py-4 py-lg-5">
      <div className="container-width">
        {/* Creative Elevated Card with Soft Multi-Layer Shadow */}
        <div className="venue-founder-card">
          {/* ========================================================
              DESKTOP VIEW (>= 768px) - Matches Image 1 Exactly
              ======================================================== */}
          <div className="d-none d-md-block">
            {/* Main Content: Left Column (Photo + Experience) & Right Column (Bio) */}
            <div className="d-flex flex-row gap-4 gap-lg-5 align-items-start">
              {/* Left Column: Circular Photo & 13+ Years Experience */}
              <div
                className="d-flex flex-column align-items-center text-center flex-shrink-0"
                style={{ width: "200px" }}
              >
                {/* Circular Photo */}
                <div
                  className="founder-avatar-container position-relative d-flex align-items-center justify-content-center"
                  style={{
                    width: "186px",
                    height: "186px",
                  }}
                >
                  <img
                    src={sajjanImgUrl}
                    alt="Sajjan Gill - Founder & Creative Director"
                    width={186}
                    height={186}
                    style={{
                      width: "186px",
                      height: "186px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      objectPosition: "center top",
                      display: "block",
                      position: "relative",
                      zIndex: 1,
                      boxShadow: "0 6px 20px rgba(0, 0, 0, 0.08)",
                    }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "/img/founder-profile.png";
                    }}
                  />
                </div>

                {/* Experience (Figma: Futura LT 24px Book, Jost 13px) */}
                <div className="mt-3 text-center">
                  <h4
                    className="mb-1"
                    style={{
                      fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                      fontWeight: 400,
                      fontSize: "24px",
                      lineHeight: "100%",
                      color: "#232323",
                      letterSpacing: "0%",
                    }}
                  >
                    13+ Years
                  </h4>
                  <p
                    className="mb-0"
                    style={{
                      fontFamily: "var(--font-jost), Jost, sans-serif",
                      fontWeight: 400,
                      fontSize: "13px",
                      lineHeight: "100%",
                      color: "#818181",
                      letterSpacing: "0%",
                    }}
                  >
                    Experience
                  </p>
                </div>
              </div>

              {/* Right Column: Name, Title, Bio with Exact Figma Spacing */}
              <div className="flex-grow-1">
                <h2
                  className="mb-3"
                  style={{
                    fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                    fontWeight: 400,
                    fontSize: "36px",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    color: "#232323",
                    marginTop: "6px",
                  }}
                >
                  Sajjan Gill
                </h2>

                <h3
                  style={{
                    fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                    fontWeight: 400,
                    fontSize: "24px",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    color: "#232323",
                    marginBottom: "24px",
                  }}
                >
                  Founder & Creative Director
                </h3>

                <p
                  className="mb-0"
                  style={{
                    fontFamily: "var(--font-jost), Jost, sans-serif",
                    fontWeight: 400,
                    fontSize: "15px",
                    lineHeight: "1.68",
                    letterSpacing: "0%",
                    color: "#52525B",
                  }}
                >
                  {BIO_TEXT}
                </p>
              </div>
            </div>

            {/* Dashed Horizontal Divider */}
            <svg
              width="100%"
              height="2"
              style={{ display: "block", margin: "32px 0 28px 0" }}
            >
              <line
                x1="0"
                y1="1"
                x2="100%"
                y2="1"
                stroke="#D3D3D3"
                strokeWidth="1.2"
                strokeDasharray="9 7"
              />
            </svg>

            {/* Bottom Actions Row: Social Links + Email + Phone */}
            <div className="d-flex align-items-center flex-wrap gap-3">
              <a
                href="https://www.facebook.com/fiestroevents/"
                target="_blank"
                rel="noopener noreferrer"
                className="venue-founder-action-btn venue-founder-social-btn"
                aria-label="Facebook"
              >
                <i className="bi bi-facebook fs-5"></i>
              </a>

              <a
                href="https://www.instagram.com/fiestroevents/"
                target="_blank"
                rel="noopener noreferrer"
                className="venue-founder-action-btn venue-founder-social-btn"
                aria-label="Instagram"
              >
                <i className="bi bi-instagram fs-5"></i>
              </a>

              <a
                href="https://www.linkedin.com/company/fiestro-events/"
                target="_blank"
                rel="noopener noreferrer"
                className="venue-founder-action-btn venue-founder-social-btn"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin fs-5"></i>
              </a>

              <a
                href="mailto:sajjan@fiestroevents.com"
                className="venue-founder-action-btn venue-founder-pill-btn"
                aria-label="Email sajjan@fiestroevents.com"
              >
                <i className="bi bi-envelope me-2 fs-5"></i>
                <span>sajjan@fiestroevents.com</span>
              </a>

              <a
                href="tel:+917838426565"
                className="venue-founder-action-btn venue-founder-pill-btn"
                aria-label="Call +91-7838426565"
              >
                <i className="bi bi-telephone me-2 fs-5"></i>
                <span>+91-7838426565</span>
              </a>
            </div>
          </div>

          {/* ========================================================
              MOBILE VIEW (< 768px) - Exact Match to Figma Frame 1360 (Image 2)
              ======================================================== */}
          <div className="d-block d-md-none">
            {/* Top Row: Left Avatar (84px) & Right Details (Sajjan Gill, Founder, 13+ Years Of Experience) */}
            <div className="d-flex align-items-center gap-3">
              <img
                src={sajjanImgUrl}
                alt="Sajjan Gill"
                width={84}
                height={84}
                style={{
                  width: "84px",
                  height: "84px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  objectPosition: "center top",
                  display: "block",
                  flexShrink: 0,
                  boxShadow: "0 4px 14px rgba(0, 0, 0, 0.08)",
                }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "/img/founder-profile.png";
                }}
              />

              {/* Right Details: Exact Typography from Figma Frame 1360 */}
              <div className="d-flex flex-column justify-content-center">
                {/* Name: Futura LT 20px Book */}
                <h3
                  style={{
                    fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                    fontWeight: 400,
                    fontSize: "20px",
                    lineHeight: "1.15",
                    letterSpacing: "0%",
                    color: "#232323",
                    margin: 0,
                    marginBottom: "6px",
                  }}
                >
                  Sajjan Gill
                </h3>

                {/* Title: Futura LT 12px Regular */}
                <p
                  style={{
                    fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                    fontWeight: 400,
                    fontSize: "12px",
                    lineHeight: "1.2",
                    letterSpacing: "0%",
                    color: "#232323",
                    margin: 0,
                    marginBottom: "6px",
                  }}
                >
                  Founder & Creative Director
                </p>

                {/* Experience: Futura LT 12px Book (Figma Frame 1360) */}
                <p
                  style={{
                    fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                    fontWeight: 400,
                    fontSize: "12px",
                    lineHeight: "1.2",
                    letterSpacing: "0%",
                    color: "#232323",
                    margin: 0,
                  }}
                >
                  13+ Years Of Experience
                </p>
              </div>
            </div>

            {/* Bio Paragraph */}
            <p
              style={{
                fontFamily: "var(--font-jost), Jost, sans-serif",
                fontWeight: 400,
                fontSize: "13px",
                lineHeight: "1.65",
                letterSpacing: "0%",
                color: "#52525B",
                marginTop: "20px",
                marginBottom: "0",
                textAlign: "left",
              }}
            >
              {BIO_TEXT}
            </p>

            {/* Dashed Horizontal Divider */}
            <svg
              width="100%"
              height="2"
              style={{ display: "block", margin: "24px 0 20px 0" }}
            >
              <line
                x1="0"
                y1="1"
                x2="100%"
                y2="1"
                stroke="#D3D3D3"
                strokeWidth="1.2"
                strokeDasharray="8 6"
              />
            </svg>

            {/* Mobile Actions: 3 Social Cards in Row 1, then Full Width Email and Phone */}
            <div className="d-flex flex-column gap-3">
              {/* Row 1: Facebook, Instagram, LinkedIn side-by-side */}
              <div className="d-flex align-items-center gap-3">
                <a
                  href="https://www.facebook.com/fiestroevents/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="venue-founder-action-btn venue-founder-social-btn"
                  aria-label="Facebook"
                >
                  <i className="bi bi-facebook fs-4"></i>
                </a>

                <a
                  href="https://www.instagram.com/fiestroevents/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="venue-founder-action-btn venue-founder-social-btn"
                  aria-label="Instagram"
                >
                  <i className="bi bi-instagram fs-4"></i>
                </a>

                <a
                  href="https://www.linkedin.com/company/fiestro-events/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="venue-founder-action-btn venue-founder-social-btn"
                  aria-label="LinkedIn"
                >
                  <i className="bi bi-linkedin fs-4"></i>
                </a>
              </div>

              {/* Row 2: Full Width Email Pill Button */}
              <a
                href="mailto:sajjan@fiestroevents.com"
                className="venue-founder-action-btn venue-founder-mobile-full-btn"
                aria-label="Email sajjan@fiestroevents.com"
              >
                <i className="bi bi-envelope fs-5" style={{ marginRight: "14px" }}></i>
                <span>sajjan@fiestroevents.com</span>
              </a>

              {/* Row 3: Full Width Phone Pill Button */}
              <a
                href="tel:+917838426565"
                className="venue-founder-action-btn venue-founder-mobile-full-btn"
                aria-label="Call +91-7838426565"
              >
                <i className="bi bi-telephone fs-5" style={{ marginRight: "14px" }}></i>
                <span>+91-7838426565</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
