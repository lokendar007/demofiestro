"use client";

import React, { useState } from "react";
import { HomeSeoFooterSection } from "@/services/pagesService";

interface BrandStorySectionProps {
  data?: HomeSeoFooterSection;
}

export default function BrandStorySection({ data }: BrandStorySectionProps) {
  const [expanded, setExpanded] = useState(false);
  const content = data?.content;

  const clampStyle: React.CSSProperties = expanded
    ? {}
    : {
        display: "-webkit-box",
        WebkitLineClamp: 4,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
      };

  const toggleButton = (
    <button
      type="button"
      onClick={() => setExpanded((prev) => !prev)}
      style={{
        background: "none",
        border: "none",
        padding: 0,
        marginTop: "10px",
        color: "#f2612d",
        fontWeight: 600,
        fontSize: "0.95rem",
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: "4px",
      }}
    >
      {expanded ? "Read Less" : "Read More"}
    </button>
  );

  if (content) {
    const isHtml = /<[a-z][\s\S]*>/i.test(content);
    return (
      <section className="about-content-section top-bottom-space pt-0">
        <div className="container-width pb-4">
          {isHtml ? (
            <div
              className="about-text-content"
              style={clampStyle}
              dangerouslySetInnerHTML={{ __html: content }}
            />
          ) : (
            <div className="about-text-content" style={clampStyle}>
              {content.split(/\r?\n\s*\r?\n/).filter(Boolean).map((p, idx) => (
                <p key={idx}>{p.trim()}</p>
              ))}
            </div>
          )}
          {toggleButton}
        </div>
      </section>
    );
  }

  return (
    <section className="about-content-section top-bottom-space">
      <div className="container-width pb-4">
        <div className="about-text-content" style={clampStyle}>
          <p>
            <strong className="about-highlight">At Fiestro Events</strong>, we understand that a wedding is more than just a ceremony—it is a once-in-a-lifetime celebration filled with emotions, traditions, and unforgettable memories. As one of India&apos;s trusted destination wedding planners, we specialize in designing and executing extraordinary weddings that reflect your personality, style, and vision. Whether you dream of a royal palace wedding in Rajasthan, a serene beach wedding in Goa, a luxurious resort celebration in Kerala, or an elegant international destination wedding, our team is dedicated to turning your dream into reality.
          </p>
          <p>
            With years of experience in wedding planning and event management, Fiestro Events offers comprehensive solutions that cover every aspect of your celebration. From venue selection and wedding theme conceptualization to décor design, hospitality management, entertainment, catering coordination, logistics, and guest experiences, we ensure every detail is handled with precision and professionalism. Our goal is to create a seamless planning journey, allowing you to enjoy every moment without the stress of managing countless arrangements.
          </p>
          <p>
            What sets Fiestro Events apart is our commitment to personalization. We believe that no two weddings should be the same. Every couple has a unique story, and we strive to bring that story to life through thoughtfully curated experiences, customized décor concepts, cultural elements, and memorable celebrations. Whether you are planning an intimate wedding with close family or a grand multi-day destination wedding with hundreds of guests, we tailor every detail to match your expectations and budget.
          </p>
          <p>
            Our extensive network of luxury hotels, heritage palaces, beach resorts, decorators, entertainers, photographers, and hospitality partners enables us to deliver exceptional experiences across some of the most sought-after wedding destinations. From welcome celebrations and pre-wedding functions to the wedding ceremony and reception, we ensure flawless execution at every stage.
          </p>
          <p>
            At Fiestro Events, we don&apos;t just plan weddings—we create experiences that leave lasting impressions on couples, families, and guests alike. With creativity, dedication, and meticulous attention to detail, we transform beautiful destinations into magical wedding celebrations. Whether you are looking for a luxury destination wedding, a royal wedding, a beach wedding, or a customized themed celebration, our team is here to make your special day truly extraordinary and unforgettable.
          </p>
        </div>
        {toggleButton}
      </div>
    </section>
  );
}
