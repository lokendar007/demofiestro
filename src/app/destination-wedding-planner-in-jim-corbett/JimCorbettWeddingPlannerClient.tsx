"use client";

import { useState, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import WhyChooseDestinationSection, { FeatureItem } from "@/components/WhyChooseDestinationSection";
import UAEDestinationTabsSection from "@/components/UAEDestinationTabsSection";
import HowToReachSection from "@/components/HowToReachSection";
import GettingToUAESection from "@/components/GettingToUAESection";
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
import {
  DestinationWeddingPageData,
  fetchDestinationWeddingPage,
} from "@/services/pagesService";

interface JimCorbettWeddingPlannerClientProps {
  initialData: DestinationWeddingPageData;
  slug?: string;
}

export default function JimCorbettWeddingPlannerClient({
  initialData,
  slug,
}: JimCorbettWeddingPlannerClientProps) {
  const [pageData, setPageData] = useState<DestinationWeddingPageData>(initialData);

  const targetSlug = slug || initialData?.slug || "destination-wedding-planner-in-jim-corbett";

  useEffect(() => {
    setPageData(initialData);
  }, [initialData]);

  // Client-side cache-busting fetch so CMS updates reflect immediately
  useEffect(() => {
    fetchDestinationWeddingPage(targetSlug).then((data) => {
      if (data) {
        setPageData(data);
      }
    });
  }, [targetSlug]);

  // Map Why Choose Corbett features
  const whyChooseFeatures: FeatureItem[] | undefined =
    pageData.whyChoose.features && pageData.whyChoose.features.length > 0
      ? pageData.whyChoose.features.map((f: any) => ({
          title: typeof f === "string" ? f : f.title || f.name || "",
          desc: typeof f === "object" ? f.desc || f.description || "" : "",
          image: typeof f === "object" ? f.image || f.icon || f.iconSrc : undefined,
          icon: typeof f === "object" ? f.icon || f.image || f.iconSrc : undefined,
        }))
      : undefined;

  // Map How to Reach options
  const reachOptions =
    pageData.howToReach.cards && pageData.howToReach.cards.length > 0
      ? pageData.howToReach.cards.map((c: any) => ({
          title: c.title || "",
          desc: c.desc || c.description || "",
          imageSrc: c.image || c.icon || "/img/by-air.png",
          imageAlt: c.title || "How to reach Jim Corbett",
        }))
      : undefined;

  // Map Places to Visit
  const placesItems: PlaceItem[] | undefined =
    pageData.placesToVisit.places && pageData.placesToVisit.places.length > 0
      ? pageData.placesToVisit.places.map((p: any) => ({
          title: p.title || p.name || "",
          desc: p.desc || p.description || "",
          img: p.img || p.image || "/img/fiestro-destination-5.png",
        }))
      : undefined;

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <main className="flex-grow-1">
        {/* Hero Section */}
        {Boolean(pageData.hero?.is_active) && (
          <HeroSection
            data={{
              title: pageData.hero.title,
              colored_text: pageData.hero.colored_text,
              description: pageData.hero.subtitle,
              button_text: pageData.hero.cta_btn_text,
              button_link: pageData.hero.cta_btn_link,
            }}
          />
        )}

        {/* Why Choose Jim Corbett Section */}
        {Boolean(pageData.whyChoose?.is_active) && (
          <WhyChooseDestinationSection
            title={pageData.whyChoose.title}
            subtitle={pageData.whyChoose.subtitle}
            features={whyChooseFeatures}
            leafVariant="corbett"
          />
        )}

        {/* Sub-Destinations Tabs Section (if active in CMS) */}
        {pageData.subDestinationsTabs &&
          Boolean(pageData.subDestinationsTabs.is_active) && (
            <UAEDestinationTabsSection
              title={pageData.subDestinationsTabs.title}
              subtitle={pageData.subDestinationsTabs.subtitle}
              tabs={pageData.subDestinationsTabs.tabs}
            />
          )}

        {/* How to Reach Jim Corbett Section */}
        {Boolean(pageData.howToReach?.is_active) && (
          <HowToReachSection
            title={pageData.howToReach.title}
            subtitle={pageData.howToReach.subtitle}
            options={reachOptions}
          />
        )}

        {/* Travel Guide Section (if active in CMS) */}
        {pageData.travelGuide &&
          Boolean(pageData.travelGuide.is_active) && (
            <GettingToUAESection
              title={pageData.travelGuide.title}
              subtitle={pageData.travelGuide.subtitle}
              contentTitle={
                pageData.travelGuide.guide_title ||
                (pageData.travelGuide as any).contentTitle
              }
              contentDesc={
                pageData.travelGuide.guide_description ||
                (pageData.travelGuide as any).contentDesc
              }
              imageSrc={
                pageData.travelGuide.badge_image ||
                (pageData.travelGuide as any).imageSrc
              }
            />
          )}

        {/* Best Wedding Venues in Jim Corbett Carousel */}
        {Boolean(pageData.venuesCarousel?.is_active) && (
          <div>
            <h2
              className="text-center my-4"
              style={{
                fontFamily: "FuturaLT",
                fontWeight: 400,
                color: "#232323",
                fontSize: "32px",
              }}
            >
              {pageData.venuesCarousel.title || "Best Wedding Venues in Jim Corbett"}
            </h2>
            <TopVenuesSection
              showHeading={false}
              venuesList={
                pageData.venuesCarousel.venues &&
                pageData.venuesCarousel.venues.length > 0
                  ? pageData.venuesCarousel.venues.map((v: any) => ({
                      name: v.name || v.title || "",
                      img:
                        v.img ||
                        v.image ||
                        v.image_url ||
                        "/img/fiestro-destination-5.png",
                      slug:
                        v.slug ||
                        (v.linkUrl ? v.linkUrl.replace(/^\/venues\/?/, "") : ""),
                      rating:
                        typeof v.rating === "number"
                          ? v.rating
                          : !isNaN(Number(v.rating)) && Number(v.rating) > 0
                          ? Number(v.rating)
                          : 4.5,
                      rooms: v.rooms || v.rooms_count || "60+",
                      capacity: v.capacity || v.capacity_text || "800",
                    }))
                  : undefined
              }
            />
          </div>
        )}

        {/* Royal Wedding Décor Ideas Section */}
        {Boolean(pageData.decorIdeas?.is_active) && (
          <DecorIdeasSection data={pageData.decorIdeas} />
        )}

        {/* Weather in Jim Corbett Section (with Suggested Venues) */}
        {Boolean(pageData.weather?.is_active) && (
          <WeatherWeddingSection
            city="Jim Corbett"
            data={pageData.weather}
            suggestedVenuesData={pageData.suggestedVenues}
          />
        )}

        {/* Wedding Shopping Section */}
        {Boolean(pageData.shopping?.is_active) && (
          <WeddingShoppingSection data={pageData.shopping} />
        )}

        {/* Types of Wedding We Plan Section */}
        {Boolean(pageData.typesOfWedding?.is_active) && (
          <WeddingTypesSection
            data={{
              title: pageData.typesOfWedding.title,
              description:
                pageData.typesOfWedding.subtitle ||
                (pageData.typesOfWedding as any).description,
              wedding_types: pageData.typesOfWedding.wedding_types,
            }}
          />
        )}

        {/* Places to Visit Section */}
        {Boolean(pageData.placesToVisit?.is_active) && (
          <PlacesToVisitSection
            title={pageData.placesToVisit.title}
            places={placesItems}
          />
        )}

        {/* Why Choose Fiestro Section */}
        {Boolean(pageData.whyChooseFiestro?.is_active) && (
          <WhyChooseFiestroSection data={pageData.whyChooseFiestro} />
        )}

        {/* Reviews Section */}
        {pageData.reviews && Boolean(pageData.reviews.is_active) && (
          <ReviewsSection
            data={{
              title: pageData.reviews.title,
              reviews:
                pageData.reviews.reviews && pageData.reviews.reviews.length > 0
                  ? pageData.reviews.reviews.map((r: any) => ({
                      title: r.title || r.name || "Happy Couple",
                      subtitle: r.subtitle || "",
                      description: r.description || r.text || "",
                      image:
                        r.image || r.avatar || "/img/fiestro-destination-5.png",
                      rating:
                        typeof r.rating === "number"
                          ? r.rating
                          : !isNaN(Number(r.rating)) && Number(r.rating) > 0
                          ? Number(r.rating)
                          : 5,
                    }))
                  : undefined,
            }}
          />
        )}

        {/* Frequently Asked Questions Section */}
        {Boolean(pageData.faqs?.is_active) && (
          <FaqSection
            data={{
              title: pageData.faqs.title,
              items: pageData.faqs.faqs,
            }}
          />
        )}

        {/* Brand Story / SEO Footer Section */}
        {Boolean(pageData.seoFooter?.is_active) && (
          <BrandStorySection
            data={{
              title: pageData.seoFooter.title,
              content: pageData.seoFooter.content,
            }}
          />
        )}
      </main>
    </div>
  );
}
