"use client";

import { useState, useEffect } from "react";
import PageJsonLd from "@/components/seo/PageJsonLd";
import TypesOfWeddingHero from "@/components/TypesOfWeddingHero";
import PerfectWeddingServicesSection from "@/components/PerfectWeddingServicesSection";
import WhyChooseFiestroSection from "@/components/WhyChooseFiestroSection";
import FaqSection from "@/components/FaqSection";
import BrandStorySection from "@/components/BrandStorySection";
import {
  fetchWeddingPlanningServicesPage,
  WeddingPlanningServicesPageData,
  DEFAULT_WEDDING_PLANNING_PAGE_DATA,
} from "@/services/pagesService";

export default function WeddingPlanningServicesPage() {
  const [pageData, setPageData] = useState<WeddingPlanningServicesPageData>(
    DEFAULT_WEDDING_PLANNING_PAGE_DATA
  );

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchWeddingPlanningServicesPage("wedding-planning-services");
        if (data) setPageData(data);
      } catch (err) {
        console.warn("Failed to load Wedding Planning Services data:", err);
      }
    }
    loadData();
  }, []);

  return (
    <main className="min-vh-100 bg-white wedding-planning-services-page">
      {pageData.custom_schema && <PageJsonLd schema={pageData.custom_schema} />}
      {/* Hero Section Component */}
      <TypesOfWeddingHero
        title={pageData.hero.title}
        description={pageData.hero.subtitle}
        buttonText={pageData.hero.cta_btn_text || "Plan My Wedding"}
        buttonLink={pageData.hero.cta_btn_link || "/contact-us"}
      />

      {/* Everything You Need for a Perfect Wedding Section (Dynamic Tabs, Icons, Cards, Images) */}
      <PerfectWeddingServicesSection data={pageData.servicesTabs} />

      {/* Why Choose Fiestro for Your Wedding Planning Section (Dynamic Title, Subtitle, Features, Icons) */}
      <WhyChooseFiestroSection data={pageData.whyChoose} />

      {/* FAQ Section (Dynamic Title & FAQs) */}
      <FaqSection
        data={{
          title: pageData.faqsSection.title,
          items: pageData.faqsSection.faqs,
        }}
      />

      {/* Brand Story SEO Footer Section */}
      <BrandStorySection data={pageData.seoFooter} />
    </main>
  );
}
