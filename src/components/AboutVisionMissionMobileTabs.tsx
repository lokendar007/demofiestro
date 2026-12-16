"use client";

import React, { useState } from "react";
import Image from "next/image";

interface SectionItem {
  title: string;
  description: string;
  image: string;
}

interface AboutVisionMissionMobileTabsProps {
  vision: SectionItem;
  mission: SectionItem;
}

export default function AboutVisionMissionMobileTabs({
  vision,
  mission,
}: AboutVisionMissionMobileTabsProps) {
  const [activeTab, setActiveTab] = useState<"vision" | "mission">("vision");
  const [expanded, setExpanded] = useState(false);
  const current = activeTab === "vision" ? vision : mission;

  const handleTabChange = (tab: "vision" | "mission") => {
    setActiveTab(tab);
    setExpanded(false);
  };

  const getTabStyle = (isActive: boolean): React.CSSProperties => ({
    flex: 1,
    padding: "14px 12px",
    borderRadius: "16px",
    fontSize: "1.05rem",
    fontWeight: 500,
    cursor: "pointer",
    transition: "all 0.2s ease",
    border: isActive ? "1.5px solid #f2612d" : "1.5px solid transparent",
    background: isActive
      ? "linear-gradient(180deg, #fff5f0 0%, #ffffff 100%)"
      : "transparent",
    color: isActive ? "#f2612d" : "#232323",
    textAlign: "center",
  });

  return (
    <div className="d-block d-md-none">
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <button
          type="button"
          onClick={() => handleTabChange("vision")}
          style={getTabStyle(activeTab === "vision")}
        >
          {vision.title || "Our Vision"}
        </button>
        <button
          type="button"
          onClick={() => handleTabChange("mission")}
          style={getTabStyle(activeTab === "mission")}
        >
          {mission.title || "Our Mission"}
        </button>
      </div>

      <div>
        <div
          className="position-relative w-100 overflow-hidden mb-3"
          style={{ borderRadius: "16px", height: "230px" }}
        >
          <Image
            src={current.image}
            alt={current.title}
            fill
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </div>
        <h3 className="about-section-heading mb-2">{current.title}</h3>
        <p
          className="about-section-text mb-2"
          style={
            expanded
              ? undefined
              : {
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }
          }
        >
          {current.description}
        </p>
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          style={{
            background: "none",
            border: "none",
            padding: 0,
            color: "#f2612d",
            fontWeight: 600,
            fontSize: "0.95rem",
            cursor: "pointer",
          }}
        >
          {expanded ? "Read Less" : "Read More"}
        </button>
      </div>
    </div>
  );
}
