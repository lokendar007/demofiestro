"use client";

import { useState, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import TajMahalWhyChooseSection, { AgraFeatureItem } from "@/components/TajMahalWhyChooseSection";
import HowToReachSection, { ReachOption } from "@/components/HowToReachSection";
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
import ThailandDestinationTabsSection from "@/components/ThailandDestinationTabsSection";
import {
  DestinationWeddingPageData,
  fetchDestinationWeddingPage,
} from "@/services/pagesService";

interface ThailandWeddingPlannerClientProps {
  initialData: DestinationWeddingPageData;
  slug?: string;
}

function isImageUrl(val: string): boolean {
  if (!val) return false;
  return val.startsWith("http://") || val.startsWith("https://") || val.startsWith("data:") || val.startsWith("/") || /\.(png|jpg|jpeg|webp|svg|gif)$/i.test(val);
}

function parseFeature(f: any): { title: string; description: string; image?: string; icon?: string } {
  if (typeof f === "object" && f !== null) {
    return { title: f.title || f.name || "", description: f.description || f.desc || "", image: f.image || f.icon || undefined, icon: f.icon || f.image || undefined };
  }
  return { title: String(f), description: "" };
}

export default function ThailandWeddingPlannerClient({
  initialData,
  slug,
}: ThailandWeddingPlannerClientProps) {
  const [pageData, setPageData] = useState<DestinationWeddingPageData>(initialData);

  const targetSlug = slug || initialData?.slug || "destination-wedding-in-thailand";

  useEffect(() => {
    setPageData(initialData);
  }, [initialData]);

  useEffect(() => {
    fetchDestinationWeddingPage(targetSlug).then((data) => { if (data) setPageData(data); });
  }, [targetSlug]);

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

  const reachOptions: ReachOption[] =
    pageData.howToReach.cards && pageData.howToReach.cards.length > 0
      ? pageData.howToReach.cards.map((c: any, idx: number) => {
        const fallbackImages = ["/img/by-air.png", "/img/by-train.png", "/img/by-bus.png"];
        return { title: c.title || "", desc: c.desc || c.description || "", imageSrc: (c.image || c.imageSrc) && isImageUrl(c.image || c.imageSrc) ? c.image || c.imageSrc : fallbackImages[idx % fallbackImages.length], imageAlt: c.title || "Travel to Thailand" };
      })
      : [
        { title: "By Air", desc: "Direct flights to Bangkok (BKK) and Phuket (HKT) from Delhi, Mumbai, and major Indian cities.", imageSrc: "/img/by-air.png" },
        { title: "Island Transfers", desc: "Scenic luxury speedboat and island ferry transfers from the airport to your resort.", imageSrc: "/img/by-train.png" },
        { title: "Visa on Arrival", desc: "Thailand offers convenient visa-on-arrival for Indian guests.", imageSrc: "/img/by-bus.png" },
      ];

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <main className="flex-grow-1">
        <HeroSection
          data={{
            title: pageData.hero.title,
            colored_text: pageData.hero.colored_text,
            description: pageData.hero.subtitle,
            button_text: pageData.hero.cta_btn_text,
            button_link: pageData.hero.cta_btn_link,
          }}
        />
        {Boolean(pageData.whyChoose?.is_active) && (
          <TajMahalWhyChooseSection
            title={pageData.whyChoose.title}
            subtitle={pageData.whyChoose.subtitle}
            features={whyChooseFeatures}
            imageSrc={pageData.whyChoose.side_image || "/img/taj-mahal.png"}
            imageAlt={pageData.whyChoose.title || "Thailand Destination Wedding"}
            visibleCards={2}
          />
        )}
        {Boolean(pageData.subDestinationsTabs?.is_active ?? true) && (
          <ThailandDestinationTabsSection
            title={pageData.subDestinationsTabs?.title}
            subtitle={pageData.subDestinationsTabs?.subtitle}
            tabs={pageData.subDestinationsTabs?.tabs}
          />
        )}
        {Boolean(pageData.howToReach?.is_active) && (
          <HowToReachSection title={pageData.howToReach.title || "How to Reach Thailand for Your Wedding"} subtitle={pageData.howToReach.subtitle || "Thailand offers excellent international aviation connectivity."} options={reachOptions} />
        )}
        {pageData.travelGuide && Boolean(pageData.travelGuide.is_active) && (
          <GettingToUAESection title={pageData.travelGuide.title} subtitle={pageData.travelGuide.subtitle} contentTitle={pageData.travelGuide.guide_title} contentDesc={pageData.travelGuide.guide_description} imageSrc={pageData.travelGuide.badge_image} />
        )}
        {Boolean(pageData.venuesCarousel?.is_active) && (
          <div>
            <h2 className="text-center my-4" style={{ fontFamily: "FuturaLT", fontWeight: 400, color: "#232323" }}>{pageData.venuesCarousel.title || "Best Wedding Venues in Thailand"}</h2>
            <TopVenuesSection showHeading={false} activeCity="Thailand" venuesList={pageData.venuesCarousel.venues && pageData.venuesCarousel.venues.length > 0 ? pageData.venuesCarousel.venues.map((v: any) => ({ name: v.name || v.title || "", img: v.img || v.image || "/img/fiestro-destination-5.png", slug: v.slug || "", rating: typeof v.rating === "number" ? v.rating : 4.8, rooms: v.rooms || v.rooms_count || "60+ Rooms", capacity: v.capacity || v.capacity_text || "500 Guests" })) : undefined} />
          </div>
        )}
        {Boolean(pageData.typesOfWedding?.is_active) && <WeddingTypesSection data={{ title: pageData.typesOfWedding.title, description: pageData.typesOfWedding.subtitle || (pageData.typesOfWedding as any).description, wedding_types: pageData.typesOfWedding.wedding_types }} />}
        {Boolean(pageData.decorIdeas?.is_active) && <DecorIdeasSection data={pageData.decorIdeas} />}
        {Boolean(pageData.weather?.is_active) && <WeatherWeddingSection city="Thailand" data={pageData.weather} suggestedVenuesData={pageData.suggestedVenues} />}
        {Boolean(pageData.shopping?.is_active) && <WeddingShoppingSection data={pageData.shopping} />}
        {Boolean(pageData.placesToVisit?.is_active) && (
          <PlacesToVisitSection title={pageData.placesToVisit.title} places={pageData.placesToVisit.places && pageData.placesToVisit.places.length > 0 ? pageData.placesToVisit.places.map((p: any) => ({ title: p.title || "", desc: p.desc || p.description || "", img: p.img || p.image || "/img/wedding-gallery-1.png" })) : (undefined as PlaceItem[] | undefined)} />
        )}
        {Boolean(pageData.whyChooseFiestro?.is_active) && <WhyChooseFiestroSection data={pageData.whyChooseFiestro} />}
        {pageData.reviews && Boolean(pageData.reviews.is_active) && (
          <ReviewsSection data={{ title: pageData.reviews.title, reviews: pageData.reviews.reviews && pageData.reviews.reviews.length > 0 ? pageData.reviews.reviews.map((r: any) => ({ title: r.title || r.name || "Happy Couple", subtitle: r.subtitle || "", description: r.description || r.text || "", image: r.image || r.avatar || "/img/fiestro-destination-5.png", rating: typeof r.rating === "number" ? r.rating : 5 })) : undefined }} />
        )}
        {Boolean(pageData.faqs?.is_active) && <FaqSection data={{ title: pageData.faqs.title, items: pageData.faqs.faqs }} />}
        {Boolean(pageData.seoFooter?.is_active) && <BrandStorySection data={{ title: pageData.seoFooter.title, content: pageData.seoFooter.content }} />}
      </main>
    </div>
  );
}

