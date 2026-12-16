"use client";

import { useState, useEffect } from "react";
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
import HeroSection from "@/components/HeroSection";
import JodhpurWhyChooseSection, { JodhpurTabItem } from "@/components/JodhpurWhyChooseSection";
import UAEDestinationTabsSection from "@/components/UAEDestinationTabsSection";
import GettingToUAESection from "@/components/GettingToUAESection";
import HowToReachSection from "@/components/HowToReachSection";
import {
  DestinationWeddingPageData,
  fetchDestinationWeddingPage,
} from "@/services/pagesService";

interface UAEWeddingPlannerClientProps {
  initialData: DestinationWeddingPageData;
  slug?: string;
}

export default function UAEWeddingPlannerClient({
  initialData,
  slug,
}: UAEWeddingPlannerClientProps) {
  const [pageData, setPageData] = useState<DestinationWeddingPageData>(initialData);

  useEffect(() => {
    setPageData(initialData);
  }, [initialData]);

  // Client-side cache-busting fetch so edits from CMS admin panel show up instantly
  useEffect(() => {
    const targetSlug = slug || initialData.slug || "destination-wedding-in-uae";
    fetchDestinationWeddingPage(targetSlug).then((data) => {
      if (data) {
        setPageData(data);
      }
    });
  }, [slug, initialData.slug]);

  // Map why choose items for UAE
  const whyChooseItems: JodhpurTabItem[] | undefined =
    pageData.whyChoose.features && pageData.whyChoose.features.length > 0
      ? pageData.whyChoose.features.map((f: any) => ({
          title: typeof f === "string" ? f : f.title || f.name || "",
          desc: typeof f === "object" ? f.desc || f.description || "" : "",
          icon:
            typeof f === "object"
              ? f.icon || f.iconImage || f.icon_image || f.iconSrc || f.icon_src || undefined
              : undefined,
          image: typeof f === "object" ? f.image : undefined,
          imageSrc:
            typeof f === "object"
              ? f.imageSrc || f.image || "/img/burj-al-arab-tab.png"
              : "/img/burj-al-arab-tab.png",
        }))
      : undefined;

  // Persistent side graphic for Why Choose section: prioritize CMS side_image/side_graphic
  const sideGraphicImage =
    pageData.whyChoose.side_image ||
    (pageData.whyChoose as any).side_graphic ||
    (pageData.whyChoose as any).sideGraphic ||
    (pageData.whyChoose as any).side_img ||
    (pageData.whyChoose as any).sideImage ||
    (pageData.whyChoose as any).image ||
    "/img/burj-al-arab-tab.png";

  // Map places to visit items
  const placesItems: PlaceItem[] | undefined =
    pageData.placesToVisit.places && pageData.placesToVisit.places.length > 0
      ? pageData.placesToVisit.places.map((p: any) => ({
          title: p.title || p.name || "",
          desc: p.desc || p.description || "",
          img: p.img || p.image || "/img/dubai-tab-1.png",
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

        {/* Why Choose UAE Section */}
        {Boolean(pageData.whyChoose?.is_active) && (
          <JodhpurWhyChooseSection
            isUAE={true}
            title={pageData.whyChoose.title}
            subtitle={pageData.whyChoose.subtitle}
            items={whyChooseItems}
            imageSrc={sideGraphicImage}
            sideGraphic={sideGraphicImage}
            imageAlt={pageData.whyChoose.title || "Why Choose UAE for Your Destination Wedding"}
          />
        )}

        {/* Discover the Perfect Wedding Destination In UAE Tabs Section */}
        {pageData.subDestinationsTabs &&
          Boolean(pageData.subDestinationsTabs.is_active) && (
            <UAEDestinationTabsSection
              title={pageData.subDestinationsTabs.title}
              subtitle={pageData.subDestinationsTabs.subtitle}
              tabs={pageData.subDestinationsTabs.tabs}
            />
          )}

        {/* Getting to the United Arab Emirates Section */}
        {pageData.travelGuide &&
          Boolean(pageData.travelGuide.is_active) && (
            <GettingToUAESection
              title={pageData.travelGuide.title}
              subtitle={pageData.travelGuide.subtitle}
              contentTitle={pageData.travelGuide.guide_title || (pageData.travelGuide as any).contentTitle}
              contentDesc={pageData.travelGuide.guide_description || (pageData.travelGuide as any).contentDesc}
              imageSrc={pageData.travelGuide.badge_image || (pageData.travelGuide as any).imageSrc}
            />
          )}

        {/* How to Reach UAE Section (if active in CMS) */}
        {pageData.howToReach && Boolean(pageData.howToReach.is_active) && (
          <HowToReachSection
            title={pageData.howToReach.title}
            subtitle={pageData.howToReach.subtitle}
            options={pageData.howToReach.cards?.map((c: any) => {
              const rawImg = c.image || c.icon_image || c.img;
              const isAir = (c.title || "").toLowerCase().includes("air");
              const isTrain = (c.title || "").toLowerCase().includes("train");
              const defaultFallback = isAir ? "/img/by-air.png" : isTrain ? "/img/by-train.png" : "/img/by-bus.png";
              const safeImg =
                rawImg && typeof rawImg === "string" && (rawImg.startsWith("/") || rawImg.startsWith("http"))
                  ? encodeURI(decodeURI(rawImg.trim()))
                  : defaultFallback;
              return {
                title: c.title,
                desc: c.desc || c.description || "",
                imageSrc: safeImg,
              };
            })}
          />
        )}

        {/* Best Wedding Venues in UAE */}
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
              {pageData.venuesCarousel.title || `Best Wedding Venues in ${pageData.hero?.colored_text || "UAE"}`}
            </h2>
            <TopVenuesSection
              showHeading={false}
              activeCity={pageData.hero?.colored_text || "UAE"}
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
                      rooms: v.rooms || v.rooms_count || "150+",
                      capacity: v.capacity || v.capacity_text || "2000",
                    }))
                  : undefined
              }
            />
          </div>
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

        {/* Decor Ideas Section */}
        {Boolean(pageData.decorIdeas?.is_active) && (
          <DecorIdeasSection data={pageData.decorIdeas} />
        )}

        {/* Weather in City for Weddings Section (with Suggested Venues) */}
        {Boolean(pageData.weather?.is_active) && (
          <WeatherWeddingSection
            city={pageData.hero?.colored_text || "UAE"}
            data={pageData.weather}
            suggestedVenuesData={pageData.suggestedVenues}
          />
        )}

        {/* Wedding Shopping Section */}
        {Boolean(pageData.shopping?.is_active) && (
          <WeddingShoppingSection data={pageData.shopping} />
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
