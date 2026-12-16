"use client";

import React, { useState, useEffect, useMemo } from "react";
import { HomeHeroSection } from "@/services/pagesService";
import { openPlanEventModal } from "./PlanMyEventModal";

interface HeroSectionProps {
  data?: HomeHeroSection | any;
}

export default function HeroSection({ data }: HeroSectionProps) {
  const title = data?.title || "Creating Unforgettable Events";
  const coloredText = (data?.colored_text || "").trim();
  const description =
    data?.description ||
    data?.subtitle ||
    "Discover luxury wedding venues, expert planning, décor, hospitality, and end-to-end wedding management—all in one place.";
  const buttonText = data?.button_text || data?.cta_btn_text || "Plan My Event";

  // Parse comma-separated accent words (e.g., "Experiences, second, third, fourth")
  const accentWords = useMemo(() => {
    if (!coloredText) return [];
    return coloredText
      .split(",")
      .map((w: string) => w.trim())
      .filter(Boolean);
  }, [coloredText]);

  // Extended words list: duplicates the first word at the end for seamless infinite loop
  const extendedWords = useMemo(() => {
    if (accentWords.length <= 1) return accentWords;
    return [...accentWords, accentWords[0]];
  }, [accentWords]);

  // Vertical ticker state
  const [tickerIndex, setTickerIndex] = useState<number>(0);
  const [isTickerTransitioning, setIsTickerTransitioning] = useState<boolean>(true);

  // Reset ticker on word list change
  useEffect(() => {
    setTickerIndex(0);
    setIsTickerTransitioning(true);
  }, [accentWords.length]);

  // Handle continuous rotation
  useEffect(() => {
    if (accentWords.length <= 1) return;

    if (tickerIndex === accentWords.length) {
      // Seamless snap back to 0 without animation once the transition completes
      const snapTimer = setTimeout(() => {
        setIsTickerTransitioning(false);
        setTickerIndex(0);
      }, 550);
      return () => clearTimeout(snapTimer);
    }

    // Advance to next word
    const timer = setTimeout(() => {
      setIsTickerTransitioning(true);
      setTickerIndex((prev) => prev + 1);
    }, 2800);

    return () => clearTimeout(timer);
  }, [tickerIndex, accentWords.length]);

  // Render rotating vertical ticker element
  const renderTicker = () => {
    return (
      <span
        className="hero-ticker-window"
        style={{
          display: "inline-block",
          position: "relative",
          verticalAlign: "bottom",
          overflow: "hidden",
          textAlign: "left",
        }}
      >
        {/* Invisible sizer: stacks all words in an inline-grid to permanently lock container width to the widest word without changing */}
        <span
          className="hero-ticker-sizer"
          style={{
            visibility: "hidden",
            display: "inline-grid",
            justifyItems: "start",
            whiteSpace: "nowrap",
            lineHeight: "inherit",
            padding: "0 2px",
            pointerEvents: "none",
          }}
          aria-hidden="true"
        >
          {accentWords.map((word: string, i: number) => (
            <span
              key={i}
              style={{
                gridArea: "1 / 1",
                whiteSpace: "nowrap",
                lineHeight: "inherit",
                textAlign: "left",
              }}
            >
              {word}
            </span>
          ))}
        </span>

        {/* Sliding vertical track */}
        <span
          className="hero-ticker-track"
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            transform: `translateY(-${(tickerIndex / extendedWords.length) * 100}%)`,
            transition: isTickerTransitioning
              ? "transform 0.55s cubic-bezier(0.25, 1, 0.5, 1)"
              : "none",
            willChange: "transform",
          }}
        >
          {extendedWords.map((word: string, idx: number) => (
            <span
              key={idx}
              className="hero-ticker-item"
              style={{
                flex: "0 0 100%",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "flex-start",
                textAlign: "left",
                whiteSpace: "nowrap",
                padding: "0 2px",
                lineHeight: "inherit",
                color: "var(--fiestro-orange)",
                background: "linear-gradient(135deg, #FF703D, #F26633)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {word}
            </span>
          ))}
        </span>
      </span>
    );
  };

  // Split title if colored accent text is present (case-insensitive)
  const renderTitle = () => {
    if (!title) return null;
    if (accentWords.length === 0) {
      return <span className="hero-title-black text-center">{title}</span>;
    }

    // Single word mode: static highlighted text
    if (accentWords.length === 1) {
      const escaped = accentWords[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`(${escaped})`, "i");
      const parts = title.split(regex);
      if (parts.length > 1) {
        return (
          <span className="d-inline-flex flex-wrap align-items-center justify-content-center text-center">
            {parts.map((part: string, i: number) =>
              regex.test(part) ? (
                <span key={i} style={{ color: "var(--fiestro-orange)" }}>
                  {part}
                </span>
              ) : (
                <span key={i} className="hero-title-black text-center">{part}</span>
              )
            )}
          </span>
        );
      }
      return <span className="hero-title-black text-center">{title}</span>;
    }

    // Multiple words: vertical ticker animation
    // Find the word from accentWords that matches inside title (e.g. "Experiences" in "Crafting Experiences")
    const matchedWord = accentWords.find((w: string) => {
      const esc = w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`(${esc})`, "i").test(title);
    });

    if (matchedWord) {
      const esc = matchedWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`(${esc})`, "i");
      const parts = title.split(regex);
      return (
        <span className="d-inline-flex flex-wrap align-items-center justify-content-center text-center">
          {parts.map((part: string, i: number) =>
            regex.test(part) ? (
              <React.Fragment key={i}>{renderTicker()}</React.Fragment>
            ) : (
              <span key={i} className="hero-title-black text-center">{part}</span>
            )
          )}
        </span>
      );
    }

    // Fallback: append ticker after title if no accent word matched title text
    return (
      <span className="d-inline-flex flex-wrap align-items-center justify-content-center text-center">
        <span className="hero-title-black text-center">{title}&nbsp;</span>
        {renderTicker()}
      </span>
    );
  };

  return (
    <section className="flex-grow-0 d-flex align-items-center top-bottom-space">
      <div className="container-width">
        <div className="row justify-content-center text-center">
          <div className="col-lg-10">
            <h1 className="hero-title mb-4">{renderTitle()}</h1>
            <p className="hero-subtitle mb-5">{description}</p>
            <div>
              <button
                type="button"
                onClick={() => openPlanEventModal()}
                className="btn btn-fiestro"
                data-open-plan-modal="true"
                aria-label={buttonText}
              >
                {buttonText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
