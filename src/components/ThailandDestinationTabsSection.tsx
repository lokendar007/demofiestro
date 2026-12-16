"use client";

import { useState } from "react";
import Image from "next/image";

export interface ThailandTabItem {
  id?: string;
  name?: string;
  tabName?: string;
  title?: string;
  desc?: string;
  description?: string;
  imageSrc?: string;
  image?: string;
}

export interface ThailandDestinationTabsSectionProps {
  title?: string;
  subtitle?: string;
  tabs?: ThailandTabItem[];
}

const defaultThailandTabs: Array<{
  id: string;
  name: string;
  title: string;
  desc: string;
  imageSrc: string;
}> = [
  {
    id: "phuket",
    name: "Phuket",
    title: "Why Choose Phuket?",
    desc: "Phuket is Thailand's premier destination wedding island, celebrated for its crystal-clear Andaman waters, dramatic cliffside villas, luxury beachfront resorts, and vibrant tropical hospitality. Offering direct international airport connectivity, world-class 5-star resorts, and spectacular sunset views over the ocean, Phuket is the ultimate tropical haven for romantic ceremonies and extravagant multi-day wedding celebrations.",
    imageSrc: "/img/mountains.png",
  },
  {
    id: "hua-hin",
    name: "Hua Hin",
    title: "Why Choose Hua Hin?",
    desc: "Hua Hin is Thailand's historic royal beach resort town, offering pristine sandy beaches, elegant beachfront palaces, and peaceful luxury sanctuaries just a short drive from Bangkok. Known for its serene atmosphere, luxury golf resorts, and royal heritage, Hua Hin is ideal for elegant, romantic, and stress-free wedding celebrations.",
    imageSrc: "/img/beach-img.png",
  },
  {
    id: "koh-samui",
    name: "Koh Samui",
    title: "Why Choose Koh Samui?",
    desc: "Koh Samui is celebrated for its lush coconut groves, pristine white-sand shores, and secluded luxury villas perched on dramatic cliffs. Ideal for intimate tropical mandaps and exclusive island resort weddings, Samui offers a breathtaking blend of natural beauty and five-star luxury.",
    imageSrc: "/img/fiestro-destination-3.png",
  },
  {
    id: "bangkok",
    name: "Bangkok",
    title: "Why Choose Bangkok?",
    desc: "Bangkok combines the glamour of modern luxury hotels with riverside royal palaces and world-class hospitality. Perfect for grand ballroom receptions, vibrant pre-wedding festivities, and seamless international access for guests from all over the world.",
    imageSrc: "/img/fiestro-destination-5.png",
  },
];

export default function ThailandDestinationTabsSection({
  title,
  subtitle,
  tabs,
}: ThailandDestinationTabsSectionProps = {}) {
  const [activeTabIdx, setActiveTabIdx] = useState<number>(0);
  const [isFading, setIsFading] = useState<boolean>(false);

  const effectiveTabs =
    tabs && tabs.length > 0
      ? tabs.map((t, idx) => ({
          id: t.id || t.tabName?.toLowerCase().replace(/\s+/g, "-") || `tab-${idx}`,
          name: t.name || t.tabName || `Destination ${idx + 1}`,
          title: t.title || `Why Choose ${t.name || t.tabName || ""}?`,
          desc: t.desc || t.description || "",
          imageSrc: t.imageSrc || t.image || defaultThailandTabs[idx % defaultThailandTabs.length]?.imageSrc || "/img/mountains.png",
        }))
      : defaultThailandTabs;

  const handleTabClick = (idx: number) => {
    if (idx === activeTabIdx) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveTabIdx(idx);
      setIsFading(false);
    }, 200);
  };

  const activeTab = effectiveTabs[activeTabIdx] || effectiveTabs[0] || defaultThailandTabs[0];

  const sectionTitle = title || "Discover the Perfect Wedding Destination In Thailand";
  const sectionSubtitle =
    subtitle ||
    "Thailand offers world-renowned destination wedding locations, from the pristine tropical beaches of Phuket and Koh Samui to royal palaces in Hua Hin and luxury urban sanctuaries in Bangkok.";

  return (
    <section className="top-bottom-space thailand-tabs-section">
      <div className="container-width-1">
        {/* Section Header */}
        <div className="text-center mb-4 mb-lg-5">
          <h2 className="thailand-section-title">{sectionTitle}</h2>
          <p className="thailand-section-subtitle mx-auto">{sectionSubtitle}</p>
        </div>

        {/* Rounded Pill Navigation Tabs Bar */}
        <div className="thailand-tabs-nav-bar mb-4 mb-lg-5">
          {effectiveTabs.map((tab, idx) => {
            const isActive = idx === activeTabIdx;
            return (
              <button
                key={tab.id || idx}
                className={`thailand-pill-tab-btn ${isActive ? "active" : ""}`}
                onClick={() => handleTabClick(idx)}
              >
                {tab.name}
              </button>
            );
          })}
        </div>

        {/* Tab Content Display Row */}
        <div
          className={`row align-items-center gy-4 gx-lg-5 thailand-tab-content-container ${
            isFading ? "fade-out" : "fade-in"
          }`}
        >
          {/* Mobile: Image first (order-1), Desktop: Image second (order-lg-2) */}
          <div className="col-12 col-lg-6 text-center order-1 order-lg-2">
            <div className="thailand-tab-img-wrapper">
              <Image
                src={activeTab.imageSrc}
                alt={activeTab.name}
                width={560}
                height={360}
                className="thailand-tab-img img-fluid"
                priority
                unoptimized
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "/img/mountains.png";
                }}
              />
            </div>
          </div>

          {/* Mobile: Text second (order-2), Desktop: Text first (order-lg-1) */}
          <div className="col-12 col-lg-6 pl-80 order-2 order-lg-1">
            <h3 className="thailand-tab-content-title mb-3">{activeTab.title}</h3>
            <p className="thailand-tab-content-desc mb-0">{activeTab.desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
