"use client";

import { useState, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import CardStyleGroup1, { CardGroupItem } from "@/components/CardStyleGroup1";
import HowToReachSection, { ReachOption } from "@/components/HowToReachSection";
import CardStyleGroup2, { CardGroup2Item } from "@/components/CardStyleGroup2";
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
import UAEDestinationTabsSection from "@/components/UAEDestinationTabsSection";
import GettingToUAESection from "@/components/GettingToUAESection";
import {
  DestinationWeddingPageData,
  fetchDestinationWeddingPage,
} from "@/services/pagesService";

interface ChandigarhWeddingPlannerClientProps {
  initialData: DestinationWeddingPageData;
  slug?: string;
}

// Helper: check if string is an image URL / path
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

// Parse PowerShell-style @{key=val; key2=val2} strings if present in CMS
function parsePSObject(raw: string): Record<string, string> {
  const result: Record<string, string> = {};
  const inner = raw.replace(/^@\{/, "").replace(/\}$/, "");
  inner.split(";").forEach((pair) => {
    const eq = pair.indexOf("=");
    if (eq !== -1) {
      result[pair.slice(0, eq).trim()] = pair.slice(eq + 1).trim();
    }
  });
  return result;
}

function parseFeature(f: any): { title: string; description: string; image?: string; icon?: string } {
  if (typeof f === "string" && f.startsWith("@{")) {
    const p = parsePSObject(f);
    return {
      title: p.title || "",
      description: p.description || p.desc || "",
      image: p.image || p.icon || undefined,
      icon: p.icon || p.image || undefined,
    };
  }
  if (typeof f === "object" && f !== null) {
    return {
      title: f.title || f.name || "",
      description: f.description || f.desc || "",
      image: f.image || f.icon || undefined,
      icon: f.icon || f.image || undefined,
    };
  }
  return { title: String(f), description: "" };
}

export default function ChandigarhWeddingPlannerClient({
  initialData,
  slug,
}: ChandigarhWeddingPlannerClientProps) {
  const [pageData, setPageData] = useState<DestinationWeddingPageData>(initialData);

  const targetSlug = slug || initialData?.slug || "destination-wedding-planner-in-chandigarh";

  useEffect(() => {
    setPageData(initialData);
  }, [initialData]);

  // Client-side cache-busting fetch so updates from CMS reflect immediately
  useEffect(() => {
    fetchDestinationWeddingPage(targetSlug).then((data) => {
      if (data) setPageData(data);
    });
  }, [targetSlug]);

  // --- Why Choose Chandigarh features mapped to CardGroupItem[] for CardStyleGroup1 ---
  const whyChooseItems: CardGroupItem[] | undefined =
    pageData.whyChoose.features && pageData.whyChoose.features.length > 0
      ? pageData.whyChoose.features.map((f: any, idx: number) => {
          const parsed = parseFeature(f);
          return {
            title: parsed.title,
            desc: parsed.description,
            image: parsed.image || (f as any).image,
            icon: parsed.icon || (f as any).icon,
            iconSrc: (f as any).iconSrc || parsed.image || parsed.icon,
          };
        })
      : undefined;

  // --- How to Reach Chandigarh options for HowToReachSection ---
  const defaultChandigarhReachOptions: ReachOption[] = [
    {
      title: "By Air",
      desc: "Shaheed Bhagat Singh International Airport (IXC) in Chandigarh offers nonstop daily flights connecting Mumbai, Delhi, Bengaluru, Hyderabad, and international hubs.",
      imageSrc: "/img/by-air.png",
      imageAlt: "By Air Chandigarh",
    },
    {
      title: "By Train",
      desc: "Chandigarh Junction Railway Station (CDG) is a major rail head, connected with fast daily Vande Bharat Express, Shatabdi, and Jan Shatabdi trains from New Delhi.",
      imageSrc: "/img/by-train.png",
      imageAlt: "By Train Chandigarh",
    },
    {
      title: "By Bus",
      desc: "Chandigarh is directly linked via 8-lane Himalayan Expressway & NH44. Daily luxury Volvo sleeper buses and private fleets operate effortlessly from Delhi NCR.",
      imageSrc: "/img/by-bus.png",
      imageAlt: "By Bus Chandigarh",
    },
  ];

  const reachOptions: ReachOption[] =
    pageData.howToReach.cards && pageData.howToReach.cards.length > 0
      ? pageData.howToReach.cards.map((c: any, idx: number) => {
          const fallbackImages = ["/img/by-air.png", "/img/by-train.png", "/img/by-bus.png"];
          return {
            title: c.title || "",
            desc: c.desc || c.description || "",
            imageSrc:
              (c.image || c.imageSrc || c.icon) && isImageUrl(c.image || c.imageSrc || c.icon)
                ? c.image || c.imageSrc || c.icon
                : fallbackImages[idx % fallbackImages.length],
            imageAlt: c.title || "Travel to Chandigarh",
          };
        })
      : defaultChandigarhReachOptions;

  // CardStyleGroup2 fallback items if howToReach layout_style is set to card_group2
  const reachCardsGroup2: CardGroup2Item[] =
    pageData.howToReach.cards && pageData.howToReach.cards.length > 0
      ? pageData.howToReach.cards.map((c: any) => ({
          title: c.title || "",
          desc: c.desc || c.description || "",
          icon: c.icon,
          image: c.image,
          iconSrc: c.iconSrc || c.image || c.icon,
        }))
      : [
          {
            title: "By Air",
            desc: "Shaheed Bhagat Singh International Airport (IXC) in Chandigarh offers nonstop daily flights connecting Mumbai, Delhi, Bengaluru, Hyderabad, and international hubs.",
            icon: "bi-airplane",
          },
          {
            title: "By Train",
            desc: "Chandigarh Junction Railway Station (CDG) is a major rail head, connected with fast daily Vande Bharat Express, Shatabdi, and Jan Shatabdi trains from New Delhi.",
            icon: "bi-train-front",
          },
          {
            title: "By Bus",
            desc: "Chandigarh is directly linked via 8-lane Himalayan Expressway & NH44. Daily luxury Volvo sleeper buses and private fleets operate effortlessly from Delhi NCR.",
            icon: "bi-bus-front",
          },
        ];

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <main className="flex-grow-1">
        {/* 1. Hero Section */}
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

        {/* 2. Card Style Group 1 (Why Choose Chandigarh) */}
        {Boolean(pageData.whyChoose?.is_active) && (
          <CardStyleGroup1
            title={pageData.whyChoose.title}
            subtitle={pageData.whyChoose.subtitle}
            items={whyChooseItems}
            showBeachBanner={true}
            beachBannerImage={
              pageData.whyChoose.side_image && pageData.whyChoose.side_image !== "/img/delhi-gate.png"
                ? pageData.whyChoose.side_image
                : "/img/beach-img.png"
            }
          />
        )}

        {/* 3. Sub-Destinations Tabs (if active in CMS) */}
        {pageData.subDestinationsTabs &&
          Boolean(pageData.subDestinationsTabs.is_active) &&
          pageData.subDestinationsTabs.tabs &&
          pageData.subDestinationsTabs.tabs.length > 0 && (
            <UAEDestinationTabsSection
              title={pageData.subDestinationsTabs.title}
              subtitle={pageData.subDestinationsTabs.subtitle}
              tabs={pageData.subDestinationsTabs.tabs}
            />
          )}

        {/* 4. How to Reach Chandigarh for Your Wedding Section */}
        {Boolean(pageData.howToReach?.is_active) && (
          pageData.howToReach.layout_style === "card_group2" ? (
            <CardStyleGroup2
              title={pageData.howToReach.title || "How to Reach Chandigarh for Your Wedding"}
              subtitle={
                pageData.howToReach.subtitle ||
                "Chandigarh is one of North India's most well-connected metropolitan hubs, offering effortless domestic and international accessibility for wedding guests."
              }
              items={reachCardsGroup2}
              showBanner={Boolean(pageData.howToReach.side_image)}
              bannerImg={
                pageData.howToReach.side_image && isImageUrl(pageData.howToReach.side_image)
                  ? pageData.howToReach.side_image
                  : "/img/delhi-gate.png"
              }
            />
          ) : (
            <HowToReachSection
              title={pageData.howToReach.title || "How to Reach Chandigarh for Your Wedding"}
              subtitle={
                pageData.howToReach.subtitle ||
                "Chandigarh is one of North India's most well-connected metropolitan hubs, offering effortless domestic and international accessibility for wedding guests."
              }
              options={reachOptions}
            />
          )
        )}

        {/* 5. Travel Guide Section (if CMS activates) */}
        {pageData.travelGuide && Boolean(pageData.travelGuide.is_active) && (
          <GettingToUAESection
            title={pageData.travelGuide.title}
            subtitle={pageData.travelGuide.subtitle}
            contentTitle={pageData.travelGuide.guide_title || (pageData.travelGuide as any).contentTitle}
            contentDesc={pageData.travelGuide.guide_description || (pageData.travelGuide as any).contentDesc}
            imageSrc={pageData.travelGuide.badge_image || (pageData.travelGuide as any).imageSrc}
          />
        )}

        {/* 6. Best Wedding Venues in Chandigarh */}
        {Boolean(pageData.venuesCarousel?.is_active) && (
          <div>
            <h2
              className="text-center my-4"
              style={{ fontFamily: "FuturaLT", fontWeight: 400, color: "#232323" }}
            >
              {pageData.venuesCarousel.title || "Best Wedding Venues in Chandigarh"}
            </h2>
            <TopVenuesSection
              showHeading={false}
              activeCity="Chandigarh"
              venuesList={
                pageData.venuesCarousel.venues && pageData.venuesCarousel.venues.length > 0
                  ? pageData.venuesCarousel.venues.map((v: any) => ({
                      name: v.name || v.title || "",
                      img: v.img || v.image || v.image_url || "/img/fiestro-destination-5.png",
                      slug: v.slug || (v.linkUrl ? v.linkUrl.replace(/^\/venues\/?/, "") : ""),
                      rating:
                        typeof v.rating === "number"
                          ? v.rating
                          : !isNaN(Number(v.rating)) && Number(v.rating) > 0
                          ? Number(v.rating)
                          : 4.8,
                      rooms: v.rooms || v.rooms_count || "60+ Rooms",
                      capacity: v.capacity || v.capacity_text || "500 Guests",
                    }))
                  : undefined
              }
            />
          </div>
        )}

        {/* 7. Royal Wedding Décor Ideas Section */}
        {Boolean(pageData.decorIdeas?.is_active) && (
          <DecorIdeasSection data={pageData.decorIdeas} />
        )}

        {/* 8. Weather in Chandigarh for Weddings Section (with Suggested Venues) */}
        {Boolean(pageData.weather?.is_active) && (
          <WeatherWeddingSection
            city="Chandigarh"
            data={pageData.weather}
            suggestedVenuesData={pageData.suggestedVenues}
          />
        )}

        {/* 9. Wedding Shopping in Chandigarh Section */}
        {Boolean(pageData.shopping?.is_active) && (
          <WeddingShoppingSection data={pageData.shopping} />
        )}

        {/* 10. Types of Wedding We Plan in Chandigarh Section */}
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

        {/* 11. Places to Visit in Chandigarh During Your Wedding Section */}
        {Boolean(pageData.placesToVisit?.is_active) && (
          <PlacesToVisitSection
            title={pageData.placesToVisit.title}
            places={
              pageData.placesToVisit.places && pageData.placesToVisit.places.length > 0
                ? pageData.placesToVisit.places.map((p: any) => ({
                    title: p.title || "",
                    desc: p.desc || p.description || "",
                    img: p.img || p.image || p.image_url || "/img/wedding-gallery-1.png",
                  }))
                : (undefined as PlaceItem[] | undefined)
            }
          />
        )}

        {/* 12. Why Choose Fiestro for Your Wedding Planning Section */}
        {Boolean(pageData.whyChooseFiestro?.is_active) && (
          <WhyChooseFiestroSection data={pageData.whyChooseFiestro} />
        )}

        {/* 13. Reviews Section */}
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
                      image: r.image || r.avatar || "/img/fiestro-destination-5.png",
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

        {/* 14. Frequently Asked Questions Section */}
        {Boolean(pageData.faqs?.is_active) && (
          <FaqSection
            data={{
              title: pageData.faqs.title,
              items: pageData.faqs.faqs,
            }}
          />
        )}

        {/* 15. BrandStory / SEO Footer Section */}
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
