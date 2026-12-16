"use client";
import { useState, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import TajMahalWhyChooseSection, { AgraFeatureItem } from "@/components/TajMahalWhyChooseSection";
import TopVenuesSection from "@/components/TopVenuesSection";
import DecorIdeasSection from "@/components/DecorIdeasSection";
import WeatherWeddingSection from "@/components/WeatherWeddingSection";
import WeddingShoppingSection from "@/components/WeddingShoppingSection";
import WeddingTypesSection from "@/components/WeddingTypesSection";
import PlacesToVisitSection, { PlaceItem } from "@/components/PlacesToVisitSection";
import WhyChooseFiestroSection from "@/components/WhyChooseFiestroSection";
import ReviewsSection from "@/components/ReviewsSection";
import FaqSection from "@/components/FaqSection";
import BrandStorySection from "@/components/BrandStorySection";
import GettingToUAESection from "@/components/GettingToUAESection";
import { DestinationWeddingPageData, fetchDestinationWeddingPage } from "@/services/pagesService";

function parseFeature(f: any): { title: string; description: string; image?: string; icon?: string } {
  if (typeof f === "object" && f !== null) {
    return { title: f.title || f.name || "", description: f.description || f.desc || "", image: f.image || f.icon || undefined, icon: f.icon || f.image || undefined };
  }
  return { title: String(f), description: "" };
}

export default function AfghanistanWeddingPlannerClient({
  initialData,
  slug,
}: {
  initialData: DestinationWeddingPageData;
  slug?: string;
}) {
  const [pageData, setPageData] = useState<DestinationWeddingPageData>(initialData);

  const targetSlug = slug || initialData?.slug || "destination-wedding-planner-in-afghanistan";

  useEffect(() => {
    setPageData(initialData);
  }, [initialData]);
  useEffect(() => { fetchDestinationWeddingPage(targetSlug).then((data) => { if (data) setPageData(data); }); }, [targetSlug]);

  const whyChooseFeatures: AgraFeatureItem[] | undefined =
    pageData.whyChoose.features && pageData.whyChoose.features.length > 0
      ? pageData.whyChoose.features.map((f: any) => {
        const parsed = parseFeature(f);
        return {
          title: parsed.title,
          desc: parsed.description,
          image: parsed.image || (f as any).image || (f as any).icon || (f as any).iconSrc,
          icon: parsed.icon || (f as any).icon || (f as any).image || (f as any).iconSrc,
        };
      })
      : undefined;

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <main className="flex-grow-1">
        <HeroSection data={{
          title: pageData.hero.title || "Creating Unforgettable Events in Afghanistan",
          colored_text: pageData.hero.colored_text || "Afghanistan",
          description: pageData.hero.subtitle || "Plan your destination wedding in Afghanistan. From Kabul's historic gardens to grand luxury ballrooms, Fiestro Events delivers extraordinary celebrations.",
          button_text: pageData.hero.cta_btn_text || "Plan My Event",
          button_link: pageData.hero.cta_btn_link || "/contact-us",
        }} />
        {Boolean(pageData.whyChoose?.is_active) && (
          <TajMahalWhyChooseSection
            title={pageData.whyChoose.title}
            subtitle={pageData.whyChoose.subtitle}
            features={whyChooseFeatures}
            imageSrc={pageData.whyChoose.side_image || "/img/fiestro-destination-5.png"}
            imageAlt={pageData.whyChoose.title || "Afghanistan Destination Wedding"}
            visibleCards={2}
          />
        )}
        {pageData.travelGuide && Boolean(pageData.travelGuide.is_active) && <GettingToUAESection imagePosition="right" usePl80={true} title={pageData.travelGuide.title} subtitle={pageData.travelGuide.subtitle} contentTitle={pageData.travelGuide.guide_title} contentDesc={pageData.travelGuide.guide_description} imageSrc={pageData.travelGuide.badge_image} />}
        {!pageData.travelGuide?.is_active && <GettingToUAESection imagePosition="right" usePl80={true} />}
        {Boolean(pageData.venuesCarousel?.is_active) && (
          <div><h2 className="text-center my-4" style={{ fontFamily: "FuturaLT", fontWeight: 400, color: "#232323" }}>{pageData.venuesCarousel.title || "Best Wedding Venues in Afghanistan"}</h2>
          <TopVenuesSection showHeading={false} activeCity="Afghanistan" venuesList={pageData.venuesCarousel.venues && pageData.venuesCarousel.venues.length > 0 ? pageData.venuesCarousel.venues.map((v: any) => ({ name: v.name || v.title || "", img: v.img || v.image || "/img/fiestro-destination-5.png", slug: v.slug || "", rating: typeof v.rating === "number" ? v.rating : 4.6, rooms: v.rooms || v.rooms_count || "100+ Rooms", capacity: v.capacity || v.capacity_text || "500 Guests" })) : undefined} /></div>
        )}
        {Boolean(pageData.typesOfWedding?.is_active) && <WeddingTypesSection data={{ title: pageData.typesOfWedding.title, description: pageData.typesOfWedding.subtitle || (pageData.typesOfWedding as any).description, wedding_types: pageData.typesOfWedding.wedding_types }} />}
        {Boolean(pageData.decorIdeas?.is_active) && <DecorIdeasSection data={pageData.decorIdeas} />}
        {Boolean(pageData.weather?.is_active) && <WeatherWeddingSection city="Afghanistan" data={pageData.weather} suggestedVenuesData={pageData.suggestedVenues} />}
        {Boolean(pageData.shopping?.is_active) && <WeddingShoppingSection data={pageData.shopping} />}
        {Boolean(pageData.placesToVisit?.is_active) && <PlacesToVisitSection title={pageData.placesToVisit.title} places={pageData.placesToVisit.places && pageData.placesToVisit.places.length > 0 ? pageData.placesToVisit.places.map((p: any) => ({ title: p.title || "", desc: p.desc || p.description || "", img: p.img || p.image || "/img/wedding-gallery-1.png" })) : (undefined as PlaceItem[] | undefined)} />}
        {Boolean(pageData.whyChooseFiestro?.is_active) && <WhyChooseFiestroSection data={pageData.whyChooseFiestro} />}
        {pageData.reviews && Boolean(pageData.reviews.is_active) && <ReviewsSection data={{ title: pageData.reviews.title, reviews: pageData.reviews.reviews && pageData.reviews.reviews.length > 0 ? pageData.reviews.reviews.map((r: any) => ({ title: r.title || r.name || "Happy Couple", subtitle: r.subtitle || "", description: r.description || r.text || "", image: r.image || r.avatar || "/img/fiestro-destination-5.png", rating: typeof r.rating === "number" ? r.rating : 5 })) : undefined }} />}
        {Boolean(pageData.faqs?.is_active) && <FaqSection data={{ title: pageData.faqs.title, items: pageData.faqs.faqs }} />}
        {Boolean(pageData.seoFooter?.is_active) && <BrandStorySection data={{ title: pageData.seoFooter.title, content: pageData.seoFooter.content }} />}
      </main>
    </div>
  );
}


