"use client";

import { useState } from "react";
import { HomeFaqsSection } from "@/services/pagesService";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSectionProps {
  id?: string;
  data?: HomeFaqsSection | { title?: string; items?: FaqItem[]; faqs?: FaqItem[] };
  items?: FaqItem[];
  faqs?: FaqItem[];
  title?: string;
}

const defaultFaqItems: FaqItem[] = [
  {
    question: "What does an event planner do?",
    answer:
      "An event planner manages every aspect of an event, including venue selection, décor, catering, entertainment, guest management, logistics, and on-site coordination to ensure a seamless experience.",
  },
  {
    question: "What services are included in wedding planning?",
    answer:
      "Our wedding planning services include theme concept & décor design, destination and venue selection, catering management, photography, guest hospitality, entertainment coordination, and complete on-day execution.",
  },
  {
    question: "How far in advance should we hire an event planner?",
    answer:
      "We recommend hiring an event planner 6 to 12 months before your wedding or major event. This gives ample time for venue booking, customized concept design, and seamless vendor coordination.",
  },
  {
    question: "Do you plan destination weddings outside Rajasthan?",
    answer:
      "Yes! While we are based in Jaipur and specialize in Rajasthan heritage palaces, we organize destination weddings across Goa, Kerala, Delhi, Jim Corbett, and international locations like Dubai, Bali, and Thailand.",
  },
  {
    question: "Can you work within our specific budget?",
    answer:
      "Absolutely. We tailor every package to suit your specific expectations, guest count, and budget while maintaining the highest standard of luxury and execution.",
  },
  {
    question: "How do we get started with Fiestro Events?",
    answer:
      "You can reach out to us via our Contact Us form, email us at info@fiestroevents.com, or call our team directly. We will set up an initial consultation to understand your vision and provide customized proposals.",
  },
];

export default function FaqSection({
  id,
  data,
  items: propItems,
  faqs: propFaqs,
  title: propTitle,
}: FaqSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const sectionTitle = propTitle || data?.title || "Frequently Asked Questions";

  const rawList = propItems || propFaqs || data?.items || (data as any)?.faqs;
  const items: FaqItem[] =
    Array.isArray(rawList) && rawList.length > 0 ? rawList : defaultFaqItems;

  const half = Math.ceil(items.length / 2);
  const faqLeftData = items.slice(0, half);
  const faqRightData = items.slice(half);

  const renderChevronSvg = (isOpen: boolean) => (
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
  );

  return (
    <section id={id || "faq-section"} className="faq-section top-bottom-space">
      <div className="container-width">
        <h2
          className="faq-title"
          style={{
            fontFamily: "var(--font-futura-lt), Futura LT, 'FuturaLT', sans-serif",
            fontSize: "32px",
            fontWeight: 400,
            color: "#232323",
            textAlign: "center",
            marginBottom: "45px",
            lineHeight: "1.2",
          }}
        >
          {sectionTitle}
        </h2>

        <div className="row g-4">
          {/* Left Column */}
          <div className="col-12 col-md-6 d-flex flex-column gap-4">
            {faqLeftData.map((faq, idx) => {
              const globalIndex = idx;
              const isOpen = openFaqIndex === globalIndex;
              return (
                <div
                  key={idx}
                  className={`faq-card${isOpen ? " active" : ""}`}
                  onClick={() => setOpenFaqIndex(isOpen ? null : globalIndex)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setOpenFaqIndex(isOpen ? null : globalIndex);
                    }
                  }}
                >
                  <div className="faq-card-header">
                    <h3
                      className="faq-question"
                      style={{
                        fontFamily: "var(--font-futura-lt), Futura LT, 'FuturaLT', sans-serif",
                        fontSize: "17px",
                        fontWeight: 400,
                        color: "#232323",
                        lineHeight: 1.3,
                        margin: 0,
                      }}
                    >
                      {faq.question}
                    </h3>
                    <span
                      className="faq-icon-circle"
                      aria-label={isOpen ? "Collapse FAQ" : "Expand FAQ"}
                    >
                      {renderChevronSvg(isOpen)}
                    </span>
                  </div>
                  {isOpen && (
                    <p
                      className="faq-answer"
                      style={{
                        fontFamily: "var(--font-jost), Jost, sans-serif",
                        fontSize: "14px",
                        fontWeight: 400,
                        lineHeight: "19px",
                        color: "#4E5152",
                        marginTop: "14px",
                        marginBottom: 0,
                      }}
                    >
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column */}
          <div className="col-12 col-md-6 d-flex flex-column gap-4">
            {faqRightData.map((faq, idx) => {
              const globalIndex = idx + half;
              const isOpen = openFaqIndex === globalIndex;
              return (
                <div
                  key={idx}
                  className={`faq-card${isOpen ? " active" : ""}`}
                  onClick={() => setOpenFaqIndex(isOpen ? null : globalIndex)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setOpenFaqIndex(isOpen ? null : globalIndex);
                    }
                  }}
                >
                  <div className="faq-card-header">
                    <h3
                      className="faq-question"
                      style={{
                        fontFamily: "var(--font-futura-lt), Futura LT, 'FuturaLT', sans-serif",
                        fontSize: "17px",
                        fontWeight: 400,
                        color: "#232323",
                        lineHeight: 1.3,
                        margin: 0,
                      }}
                    >
                      {faq.question}
                    </h3>
                    <span
                      className="faq-icon-circle"
                      aria-label={isOpen ? "Collapse FAQ" : "Expand FAQ"}
                    >
                      {renderChevronSvg(isOpen)}
                    </span>
                  </div>
                  {isOpen && (
                    <p
                      className="faq-answer"
                      style={{
                        fontFamily: "var(--font-jost), Jost, sans-serif",
                        fontSize: "14px",
                        fontWeight: 400,
                        lineHeight: "19px",
                        color: "#4E5152",
                        marginTop: "14px",
                        marginBottom: 0,
                      }}
                    >
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
