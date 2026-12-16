"use client";

import Link from "next/link";
import { openPlanEventModal } from "@/components/PlanMyEventModal";

interface TypesOfWeddingHeroProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
}

export default function TypesOfWeddingHero({
  title = "Royal Palace Wedding",
  description = "Plan a royal destination wedding in Jaipur with Fiestro Events. From heritage palaces and luxury resorts to complete wedding planning, décor, hospitality, and entertainment, we create unforgettable celebrations in the Pink City.",
  buttonText = "Plan My Wedding",
  buttonLink,
}: TypesOfWeddingHeroProps) {
  const hasValidUrl =
    Boolean(buttonLink) &&
    typeof buttonLink === "string" &&
    buttonLink.trim() !== "" &&
    buttonLink.trim() !== "#" &&
    !buttonLink.trim().startsWith("#inquiry") &&
    !buttonLink.trim().startsWith("#contact-form");
  return (
    <section className="top-bottom-space bg-white types-of-wedding-hero">
      <div className="container text-center">
        {/* Title (Futura LT, 36px, Weight 400, #232323) */}
        <h1
          className="mb-3"
          style={{
            fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
            fontWeight: 400,
            fontSize: "36px",
            lineHeight: "48px",
            color: "#232323",
          }}
        >
          {title}
        </h1>

        {/* Description Paragraph (Jost, 16px, Weight 400, #4E5152) */}
        <p
          className="mb-4 mx-auto"
          style={{
            fontFamily: "Jost, sans-serif",
            fontWeight: 400,
            fontSize: "16px",
            lineHeight: "24px",
            color: "#4E5152",
            maxWidth: "740px",
          }}
        >
          {description}
        </p>

        {/* Plan My Event / Wedding Pill Button */}
        <div className="d-flex justify-content-center">
          {hasValidUrl ? (
            <Link
              href={buttonLink!}
              className="btn text-white rounded-pill text-decoration-none d-inline-flex align-items-center justify-content-center shadow-sm transition-all"
              style={{
                width: "269px",
                height: "46px",
                background: "linear-gradient(90deg, #FF875C 0%, #EB531C 100%)",
                border: "2px solid #FF672F",
                borderRadius: "50px",
                boxShadow: "0px 2px 36px rgba(0, 0, 0, 0.12)",
                fontSize: "16px",
                fontWeight: 500,
                fontFamily: "Jost, sans-serif",
                cursor: "pointer",
              }}
            >
              {buttonText}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => openPlanEventModal()}
              data-open-plan-modal="true"
              className="btn text-white rounded-pill text-decoration-none d-inline-flex align-items-center justify-content-center shadow-sm transition-all"
              style={{
                width: "269px",
                height: "46px",
                background: "linear-gradient(90deg, #FF875C 0%, #EB531C 100%)",
                border: "2px solid #FF672F",
                borderRadius: "50px",
                boxShadow: "0px 2px 36px rgba(0, 0, 0, 0.12)",
                fontSize: "16px",
                fontWeight: 500,
                fontFamily: "Jost, sans-serif",
                cursor: "pointer",
              }}
            >
              {buttonText}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
