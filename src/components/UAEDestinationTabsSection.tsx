"use client";

import { useState } from "react";
import Image from "next/image";

interface TabItem {
  id: string;
  name: string;
  title: string;
  desc: string;
  imageSrc: string;
}

const uaeTabsData: TabItem[] = [
  {
    id: "dubai",
    name: "Dubai",
    title: "Why Choose Dubai?",
    desc: "Dubai is one of the world's most prestigious destination wedding locations, renowned for its unmatched luxury, iconic skyline, and exceptional hospitality. Whether you envision a romantic beachfront ceremony, a glamorous celebration in a five-star resort, or an elegant reception overlooking the city's breathtaking skyline, Dubai offers venues for every wedding style. With year-round sunshine, world-class hotels, seamless international connectivity, and premium wedding services, couples and guests enjoy a flawless celebration from start to finish. From luxurious accommodations and gourmet dining to unforgettable experiences and stunning photography locations, Dubai transforms your wedding into an extraordinary celebration and a memorable travel experience for everyone.",
    imageSrc: "/img/dubai-tab-1.png",
  },
  {
    id: "abu-dhabi",
    name: "Abu Dhabi",
    title: "Why Choose Abu Dhabi?",
    desc: "Abu Dhabi, the capital of the UAE, offers an extraordinary setting for royal destination weddings with its iconic grand palaces, serene island resorts, and rich Arabian heritage. Famous for luxury venues like Emirates Palace Mandarin Oriental and St. Regis Saadiyat Island, Abu Dhabi combines traditional Emirati warmth with modern grandeur, providing an unforgettable backdrop for your dream wedding.",
    imageSrc: "/img/fiestro-destination-3.png",
  },
  {
    id: "ras-al-khaimah",
    name: "Ras Al Khaimah",
    title: "Why Choose Ras Al Khaimah?",
    desc: "Ras Al Khaimah is renowned for its tranquil beachfront luxury resorts, majestic Al Hajar mountains, and romantic coastal venues. Perfect for couples seeking an intimate, picturesque beach or desert resort wedding, Ras Al Khaimah offers 5-star hospitality away from city hustle.",
    imageSrc: "/img/goa-beach-landscape.png",
  },
  {
    id: "fujairah",
    name: "Fujairah",
    title: "Why Choose Fujairah?",
    desc: "Fujairah features stunning Indian Ocean coastal resorts framed by dramatic mountain landscapes. Known for serene beach weddings, luxury spa resorts, and romantic sunset ceremonies, Fujairah offers a unique coastal haven for destination wedding celebrations.",
    imageSrc: "/img/fiestro-destination-4.png",
  },
  {
    id: "sharjah",
    name: "Sharjah",
    title: "Why Choose Sharjah?",
    desc: "Sharjah is the cultural heart of the UAE, offering historic heritage sites, luxury beachfront retreats, and elegant event spaces. Ideal for traditional and cultural wedding celebrations, Sharjah provides a warm, authentic Middle Eastern wedding experience.",
    imageSrc: "/img/fiestro-destination-5.png",
  },
  {
    id: "ajman",
    name: "Ajman",
    title: "Why Choose Ajman?",
    desc: "Ajman boasts peaceful white-sand beaches, boutique luxury resorts, and intimate coastal venues. Offering accessible luxury and personalized hospitality, Ajman is perfect for intimate beach weddings and relaxed multi-day wedding festivities.",
    imageSrc: "/img/mussorie-img-anout-card.png",
  },
];

export interface UAEDestinationTabItem {
  id?: string;
  name?: string;
  tabName?: string;
  title?: string;
  desc?: string;
  description?: string;
  imageSrc?: string;
  image?: string;
  link?: string;
}

export interface UAEDestinationTabsSectionProps {
  title?: string;
  subtitle?: string;
  tabs?: UAEDestinationTabItem[];
}

export default function UAEDestinationTabsSection({
  title: propTitle,
  subtitle: propSubtitle,
  tabs: propTabs,
}: UAEDestinationTabsSectionProps = {}) {
  const [activeTabIdx, setActiveTabIdx] = useState<number>(0);
  const [isFading, setIsFading] = useState<boolean>(false);

  const effectiveTabs =
    propTabs && propTabs.length > 0
      ? propTabs.map((t, idx) => ({
          id: t.id || t.tabName?.toLowerCase().replace(/\s+/g, "-") || `tab-${idx}`,
          name: t.name || t.tabName || `Destination ${idx + 1}`,
          title: t.title || `Why Choose ${t.name || t.tabName || ""}?`,
          desc: t.desc || t.description || "",
          imageSrc: t.imageSrc || t.image || "/img/dubai-tab-1.png",
        }))
      : uaeTabsData;

  const handleTabClick = (idx: number) => {
    if (idx === activeTabIdx) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveTabIdx(idx);
      setIsFading(false);
    }, 200);
  };

  const activeTab = effectiveTabs[activeTabIdx] || effectiveTabs[0] || uaeTabsData[0];
  const sectionTitle = propTitle || "Discover the Perfect Wedding Destination In UAE";
  const sectionSubtitle =
    propSubtitle ||
    "Explore world-renowned destinations offering unmatched luxury, iconic skylines, and pristine shorelines for your royal destination wedding.";

  return (
    <section className="top-bottom-space bg-white uae-tabs-section">
      <div className="container-width">
        {/* Section Header */}
        <div className="text-center mb-4 mb-lg-5">
          <h2 className="uae-section-title">
            {sectionTitle}
          </h2>
          {sectionSubtitle && (
            <p className="uae-section-subtitle mx-auto">
              {sectionSubtitle}
            </p>
          )}
        </div>

        {/* Navigation Tabs Bar */}
        <div className="uae-tabs-nav-wrapper mb-4 mb-lg-5">
          <div className="uae-tabs-nav-bar d-flex align-items-center">
            {effectiveTabs.map((tab, idx) => {
              const isActive = idx === activeTabIdx;
              return (
                <button
                  key={tab.id || idx}
                  className={`uae-tab-btn ${isActive ? "active" : ""}`}
                  onClick={() => handleTabClick(idx)}
                >
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Display Row with Smooth Fade Transition */}
        <div
          className={`row align-items-center gy-4 gx-lg-5 uae-tab-content-container ${isFading ? "fade-out" : "fade-in"
            }`}
        >
          {/* Left Column: Description */}
          <div className="col-12 col-lg-6">
            <h3 className="uae-tab-content-title mb-3">{activeTab.title}</h3>
            <p className="uae-tab-content-desc mb-0">{activeTab.desc}</p>
          </div>

          {/* Right Column: Image */}
          <div className="col-12 col-lg-6 text-center">
            <div className="uae-tab-img-wrapper">
              <Image
                src={activeTab.imageSrc}
                alt={activeTab.name}
                width={560}
                height={360}
                className="uae-tab-img img-fluid"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
