"use client";

import { useState, useRef, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import MussoorieWhyChooseSection from "@/components/MussoorieWhyChooseSection";
import MussoorieHowToReachSection from "@/components/MussoorieHowToReachSection";
import UAEDestinationTabsSection from "@/components/UAEDestinationTabsSection";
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
import type { MussoorieFeatureItem } from "@/components/MussoorieWhyChooseSection";
import type { ReachOption } from "@/components/MussoorieHowToReachSection";

interface MussoorieWeddingPlannerClientProps {
  initialData: DestinationWeddingPageData;
  slug?: string;
}

// Helper: only use a value as image src if it is a real URL/path
function isImageUrl(val: string): boolean {
  if (!val) return false;
  return (
    val.startsWith("http://") ||
    val.startsWith("https://") ||
    val.startsWith("data:") ||
    val.startsWith("/") ||
    /\.(png|jpg|jpeg|webp|svg|gif)$/i.test(val)
  );
}

// Parse PowerShell-style stringified objects: "@{key=val; key2=val2}"
function parsePSObject(raw: string): Record<string, string> {
  const result: Record<string, string> = {};
  const inner = raw.replace(/^@\{/, "").replace(/\}$/, "");
  inner.split(";").forEach((pair) => {
    const eq = pair.indexOf("=");
    if (eq !== -1) {
      const k = pair.slice(0, eq).trim();
      const v = pair.slice(eq + 1).trim();
      result[k] = v;
    }
  });
  return result;
}

function parseFeature(f: any): { title: string; description: string; image?: string } {
  if (typeof f === "string" && f.startsWith("@{")) {
    const parsed = parsePSObject(f);
    return {
      title: parsed.title || "",
      description: parsed.description || parsed.desc || "",
      image: parsed.image || parsed.icon || undefined,
    };
  }
  if (typeof f === "object" && f !== null) {
    return {
      title: f.title || f.name || "",
      description: f.description || f.desc || "",
      image: f.image || f.icon || undefined,
    };
  }
  return { title: String(f), description: "" };
}

export default function MussoorieWeddingPlannerClient({
  initialData,
  slug,
}: MussoorieWeddingPlannerClientProps) {
  const [pageData, setPageData] = useState<DestinationWeddingPageData>(initialData);

  const targetSlug = slug || initialData?.slug || "destination-wedding-planner-in-mussoorie";

  useEffect(() => {
    setPageData(initialData);
  }, [initialData]);

  useEffect(() => {
    fetchDestinationWeddingPage(targetSlug).then(
      (data) => { if (data) setPageData(data); }
    );
  }, [targetSlug]);

  // --- Why Choose features ---
  const whyChooseFeatures: MussoorieFeatureItem[] =
    pageData.whyChoose.features && pageData.whyChoose.features.length > 0
      ? pageData.whyChoose.features.map((f: any) => {
          const parsed = parseFeature(f);
          return {
            title: parsed.title,
            desc: parsed.description,
            image: parsed.image && isImageUrl(parsed.image) ? parsed.image : undefined,
          };
        })
      : [];

  const reachOptions: ReachOption[] =
    pageData.howToReach.cards && pageData.howToReach.cards.length > 0
      ? pageData.howToReach.cards.map((c: any) => {
          // Prefer c.image (actual URL) over c.icon (may be a Bootstrap class like "bi-airplane")
          const imageUrl = isImageUrl(c.image || "")
            ? c.image
            : isImageUrl(c.icon || "")
            ? c.icon
            : undefined;
          return {
            title: c.title || "",
            desc: c.desc || c.description || "",
            ...(imageUrl ? { imageSrc: imageUrl } : {}),
          };
        })
      : [];

  // --- Places to Visit ---
  const placesItems: PlaceItem[] | undefined =
    pageData.placesToVisit.places && pageData.placesToVisit.places.length > 0
      ? pageData.placesToVisit.places.map((p: any) => ({
          title: p.title || p.name || "",
          desc: p.desc || p.description || "",
          img: p.img || p.image || "/img/wedding-gallery-1.png",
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

        {/* Why Choose Mussoorie Section */}
        {Boolean(pageData.whyChoose?.is_active) && (
          <MussoorieWhyChooseSection
            title={pageData.whyChoose.title}
            subtitle={pageData.whyChoose.subtitle}
            features={whyChooseFeatures.length > 0 ? whyChooseFeatures : undefined}
            imageSrc={
              pageData.whyChoose.side_image
                ? pageData.whyChoose.side_image
                : undefined
            }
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

        {/* How to Reach Mussoorie Section */}
        {Boolean(pageData.howToReach?.is_active) && (
          <MussoorieHowToReachSection
            title={pageData.howToReach.title}
            subtitle={pageData.howToReach.subtitle}
            options={reachOptions.length > 0 ? reachOptions : undefined}
            imageSrc={
              pageData.howToReach.side_image
                ? pageData.howToReach.side_image
                : undefined
            }
          />
        )}

        {/* Travel Guide Section (if active in CMS) */}
        {pageData.travelGuide && Boolean(pageData.travelGuide.is_active) && (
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

        {/* Best Wedding Venues in Mussoorie */}
        {Boolean(pageData.venuesCarousel?.is_active) && (
          <div>
            <h2
              className="text-center"
              style={{ fontFamily: "FuturaLT", fontWeight: 400, color: "#232323" }}
            >
              {pageData.venuesCarousel.title || "Best Wedding Venues in Mussoorie"}
            </h2>
            <TopVenuesSection
              showHeading={false}
              venuesList={
                pageData.venuesCarousel.venues &&
                pageData.venuesCarousel.venues.length > 0
                  ? pageData.venuesCarousel.venues.map((v: any) => ({
                      name: v.name || v.title || "",
                      img:
                        v.img || v.image || v.image_url || "/img/fiestro-destination-5.png",
                      slug:
                        v.slug ||
                        (v.linkUrl ? v.linkUrl.replace(/^\/venues\/?/, "") : ""),
                      rating:
                        typeof v.rating === "number"
                          ? v.rating
                          : !isNaN(Number(v.rating)) && Number(v.rating) > 0
                          ? Number(v.rating)
                          : 4.5,
                      rooms: v.rooms || v.rooms_count || "50+",
                      capacity: v.capacity || v.capacity_text || "500",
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

        {/* Weather in Mussoorie Section (with Suggested Venues) */}
        {Boolean(pageData.weather?.is_active) && (
          <WeatherWeddingSection
            city="Mussoorie"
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
