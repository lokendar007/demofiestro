"use client";

import { useState } from "react";

export interface IndustryTab {
  id: string;
  name: string;
  description: string;
  tags: string[];
}

export interface IndustriesWeServeSectionProps {
  title?: string;
  subtitle?: string;
  industries?: IndustryTab[];
}

const defaultIndustries: IndustryTab[] = [
  {
    id: "it-tech",
    name: "IT & Technology",
    description:
      "From intimate pre-wedding gatherings to grand wedding celebrations, we plan and manage every function with precision and creativity. Our team handles venue selection, décor, entertainment, hospitality, catering, and coordination to ensure a seamless experience. Whether it's a traditional ceremony or a modern celebration, we create memorable events tailored to your vision.",
    tags: ["Tech Conferences", "Product Launches", "Town Halls", "Team Building"],
  },
  {
    id: "healthcare",
    name: "Healthcare",
    description:
      "We organize medical symposiums, healthcare summits, doctor meets, and pharmaceutical product launches with strict compliance, professional hospitality, and seamless logistics. Whether it's an international conference or an exclusive seminar, we curate elevated experiences.",
    tags: ["Medical Conferences", "Pharma Launches", "Doctor Meets", "Health Summits"],
  },
  {
    id: "education",
    name: "Education",
    description:
      "From university convocations and academic seminars to youth festivals and educational expos, we create engaging and inspiring environments for students, educators, and institutional leadership alike.",
    tags: ["Convocations", "Academic Seminars", "Youth Festivals", "Edu Expos"],
  },
  {
    id: "finance",
    name: "Banking & Finance",
    description:
      "Delivering high-stakes financial summits, annual investor meets, gala award ceremonies, and executive leadership retreats with strict privacy, luxury hospitality, and flawless execution.",
    tags: ["Financial Summits", "Investor Meets", "Award Ceremonies", "Leadership Retreats"],
  },
];

export default function IndustriesWeServeSection({
  title = "Industries We Serve",
  subtitle = "Every industry has unique goals, audiences, and event requirements. Our experienced corporate event planners deliver customized event management solutions designed to align with your brand, business objectives, and industry standards.",
  industries = defaultIndustries,
}: IndustriesWeServeSectionProps) {
  const [activeTabId, setActiveTabId] = useState<string>(industries[0]?.id || "it-tech");
  const activeIndustry = industries.find((item) => item.id === activeTabId) || industries[0];

  return (
    <section className="py-5 bg-white industries-we-serve-section">
      <div className="container">
        {/* Section Heading (32px, Book/400, #252525, Centered) */}
        <h2
          className="text-center mb-3"
          style={{
            fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
            fontWeight: 400,
            fontSize: "32px",
            lineHeight: "100%",
            color: "#252525",
          }}
        >
          {title}
        </h2>

        {/* Subtitle Paragraph (14px, Jost, #4E5152, Centered) */}
        <p
          className="text-center mb-5 mx-auto"
          style={{
            fontFamily: "Jost, sans-serif",
            fontWeight: 400,
            fontSize: "14px",
            lineHeight: "22px",
            color: "#4E5152",
            maxWidth: "760px",
          }}
        >
          {subtitle}
        </p>

        {/* Vertical Tabs & Content Card Layout */}
        <div className="row g-4 align-items-center">
          {/* Left Side Tab Navigation */}
          <div className="col-lg-4 col-md-5">
            <div className="d-flex flex-column pe-lg-4" style={{ gap: "32px" }}>
              {industries.map((ind) => {
                const isActive = ind.id === activeTabId;
                return (
                  <button
                    key={ind.id}
                    onClick={() => setActiveTabId(ind.id)}
                    className="btn border-0 text-start p-0 d-flex align-items-center justify-content-between transition-all"
                    style={{
                      background: "transparent",
                      fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                      fontWeight: 400,
                      fontSize: "20px",
                      lineHeight: "100%",
                      color: isActive ? "#F26633" : "#232323",
                      cursor: "pointer",
                      width: "100%",
                      maxWidth: "300px",
                      padding: "4px 0",
                    }}
                  >
                    <span>{ind.name}</span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={isActive ? "#F26633" : "#232323"}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-all"
                      style={{ transform: isActive ? "translateX(4px)" : "none" }}
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side Active Card Box */}
          <div className="col-lg-8 col-md-7">
            <div
              className="bg-white rounded-4 p-4 p-md-5 transition-all"
              style={{
                borderRadius: "24px",
                border: "1px solid #EAEAEA",
                boxShadow: "0px 10px 40px rgba(0, 0, 0, 0.06)",
              }}
            >
              {/* Tab Title (24px, Futura LT, #232323) */}
              <h3
                className="mb-3"
                style={{
                  fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                  fontWeight: 400,
                  fontSize: "24px",
                  lineHeight: "100%",
                  color: "#232323",
                }}
              >
                {activeIndustry.name}
              </h3>

              {/* Tab Description Paragraph (14px, Jost, #4E5152) */}
              <p
                className="mb-4"
                style={{
                  fontFamily: "Jost, sans-serif",
                  fontWeight: 400,
                  fontSize: "14px",
                  lineHeight: "22px",
                  color: "#4E5152",
                }}
              >
                {activeIndustry.description}
              </p>

              {/* Divider Line */}
              <div
                className="my-4"
                style={{ borderBottom: "1px solid #EAEAEA", width: "100%" }}
              ></div>

              {/* "Perfect For" Section */}
              <div>
                <h4
                  className="mb-3"
                  style={{
                    fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                    fontWeight: 400,
                    fontSize: "16px",
                    lineHeight: "100%",
                    color: "#232323",
                  }}
                >
                  Perfect For
                </h4>

                {/* Tags Row */}
                <div className="d-flex align-items-center flex-wrap gap-3 gap-md-4">
                  {activeIndustry.tags.map((tag, tIdx) => (
                    <div key={tIdx} className="d-flex align-items-center gap-2">
                      {/* Orange Bullet Drop */}
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="#F26633"
                      >
                        <path d="M6 1C6 1 1 6 1 8.5C1 10.433 2.567 11 4.5 11C6.433 11 11 10.433 11 8.5C11 6 6 1 6 1Z" />
                      </svg>
                      <span
                        style={{
                          fontFamily: "Jost, sans-serif",
                          fontWeight: 500,
                          fontSize: "14px",
                          lineHeight: "100%",
                          color: "#232323",
                        }}
                      >
                        {tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
