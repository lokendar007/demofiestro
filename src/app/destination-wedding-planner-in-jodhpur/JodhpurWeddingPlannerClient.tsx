"use client";

import { useState, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import JodhpurWhyChooseSection, { JodhpurTabItem } from "@/components/JodhpurWhyChooseSection";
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
import UAEDestinationTabsSection from "@/components/UAEDestinationTabsSection";
import GettingToUAESection from "@/components/GettingToUAESection";
import {
  DestinationWeddingPageData,
  fetchDestinationWeddingPage,
} from "@/services/pagesService";

interface JodhpurWeddingPlannerClientProps {
  initialData: DestinationWeddingPageData;
  slug?: string;
}

// Helper: only treat a value as an image src if it's a real URL/path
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

function parseFeature(f: any): {
  title: string;
  description: string;
  subtitle?: string;
  icon?: string;
  image?: string;
} {
  if (typeof f === "string" && f.startsWith("@{")) {
    const p = parsePSObject(f);
    return {
      title: p.title || "",
      description: p.description || p.desc || "",
      subtitle: p.subtitle || "",
      image: p.image || undefined,
      icon: p.icon || p.icon_svg || p.svg || p.icon_url || p.icon_class || undefined,
    };
  }
  if (typeof f === "object" && f !== null) {
    return {
      title: f.title || f.name || "",
      description: f.description || f.desc || "",
      subtitle: f.subtitle || "",
      image: f.image || undefined,
      icon: f.icon || f.icon_svg || f.svg || f.icon_image || f.icon_url || f.icon_class || undefined,
    };
  }
  return { title: String(f), description: "" };
}

export default function JodhpurWeddingPlannerClient({
  initialData,
  slug,
}: JodhpurWeddingPlannerClientProps) {
  const [pageData, setPageData] = useState<DestinationWeddingPageData>(initialData);

  const targetSlug = slug || initialData?.slug || "destination-wedding-planner-in-jodhpur";

  useEffect(() => {
    setPageData(initialData);
  }, [initialData]);

  // Client-side cache-busting fetch so updates from CMS admin panel reflect immediately
  useEffect(() => {
    fetchDestinationWeddingPage(targetSlug).then((data) => {
      if (data) setPageData(data);
    });
  }, [targetSlug]);

  // --- Why Choose Jodhpur features mapped to interactive tab items ---
  const whyChooseItems: JodhpurTabItem[] | undefined =
    pageData.whyChoose.features && pageData.whyChoose.features.length > 0
      ? pageData.whyChoose.features.map((f: any) => {
          const parsed = parseFeature(f);
          return {
            title: parsed.title,
            desc: parsed.description,
            subtitle: parsed.subtitle,
            icon:
              (f as any).icon ||
              (f as any).icon_svg ||
              (f as any).svg ||
              (f as any).icon_image ||
              (f as any).icon_url ||
              (f as any).icon_class ||
              parsed.icon ||
              parsed.image ||
              (f as any).image,
          };
        })
      : undefined;

  // --- How to Reach Jodhpur options (Dynamic CMS Data: title, description/desc, image) ---
  const reachOptions: ReachOption[] =
    pageData.howToReach.cards && pageData.howToReach.cards.length > 0
      ? pageData.howToReach.cards.map((c: any, idx: number) => {
          const rawImage =
            c.image ||
            c.imageSrc ||
            c.img ||
            c.image_url ||
            c.icon_image ||
            undefined;
          const fallbackImage =
            (c.title || "").toLowerCase().includes("air") || (c.title || "").toLowerCase().includes("flight") || (c.title || "").toLowerCase().includes("plane") || idx === 0
              ? "/img/by-air.png"
              : (c.title || "").toLowerCase().includes("train") || (c.title || "").toLowerCase().includes("rail") || idx === 1
              ? "/img/by-train.png"
              : "/img/by-bus.png";

          return {
            title: c.title || (idx === 0 ? "By Air" : idx === 1 ? "By Train" : "By Bus"),
            subtitle: c.subtitle || "",
            desc: c.desc || c.description || "",
            imageSrc: (rawImage && isImageUrl(rawImage)) ? rawImage : fallbackImage,
            imageAlt: c.title || "How to reach Jodhpur",
          };
        })
      : [
          {
            title: "By Air",
            subtitle: "Direct Flights",
            desc: "Jodhpur Airport (JDH) is located just 5 km from the city center, offering frequent daily direct flights connecting Mumbai, Delhi, Bengaluru, and Ahmedabad.",
            imageSrc: "/img/by-air.png",
            imageAlt: "By Air Jodhpur",
          },
          {
            title: "By Train",
            subtitle: "Superfast Express Trains",
            desc: "Jodhpur Junction Railway Station (JU) is a major rail hub well-connected with daily superfast express trains operating from New Delhi, Jaipur, Mumbai, and Ahmedabad.",
            imageSrc: "/img/by-train.png",
            imageAlt: "By Train Jodhpur",
          },
          {
            title: "By Bus",
            subtitle: "National Highways & Buses",
            desc: "Jodhpur is connected by smooth 4-lane national highways (NH62 & NH25). Regular luxury Volvo sleeper buses, private cabs, and self-drive cars operate daily from Jaipur, Udaipur, and Ahmedabad.",
            imageSrc: "/img/by-bus.png",
            imageAlt: "By Bus Jodhpur",
          },
        ];

  // --- Places to Visit in Jodhpur ---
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
              description:
                pageData.hero.subtitle ||
                (pageData.hero as any).description ||
                "Plan a royal destination wedding in Jodhpur with Fiestro Events. From heritage palaces and luxury resorts to complete wedding planning, décor, hospitality, and entertainment, we create unforgettable celebrations in the Blue City.",
              button_text: pageData.hero.cta_btn_text,
              button_link: pageData.hero.cta_btn_link,
            }}
          />
        )}

        {/* Why Choose Jodhpur Section (Interactive Image + Vertical Tabs) */}
        {Boolean(pageData.whyChoose?.is_active) && (
          <JodhpurWhyChooseSection
            title={pageData.whyChoose.title || "Why Choose Jodhpur for a Destination Wedding?"}
            subtitle={pageData.whyChoose.subtitle}
            items={whyChooseItems}
            imageSrc={pageData.whyChoose.side_image || "/img/jodhpur-tab-1.png"}
            imageAlt={pageData.whyChoose.title || "Why Choose Jodhpur for a Destination Wedding"}
          />
        )}

        {/* Sub-Destinations Tabs (if CMS activates) */}
        {pageData.subDestinationsTabs && Boolean(pageData.subDestinationsTabs.is_active) && (
          <UAEDestinationTabsSection
            title={pageData.subDestinationsTabs.title}
            subtitle={pageData.subDestinationsTabs.subtitle}
            tabs={pageData.subDestinationsTabs.tabs}
          />
        )}

        {/* How to Reach Jodhpur for Your Wedding Section */}
        {Boolean(pageData.howToReach?.is_active) && (
          <HowToReachSection
            title={pageData.howToReach.title || "How to Reach Jodhpur for Your Wedding"}
            subtitle={pageData.howToReach.subtitle}
            options={reachOptions}
          />
        )}

        {/* Travel Guide Section (if CMS activates) */}
        {pageData.travelGuide && Boolean(pageData.travelGuide.is_active) && (
          <GettingToUAESection
            title={pageData.travelGuide.title}
            subtitle={pageData.travelGuide.subtitle}
            contentTitle={pageData.travelGuide.guide_title || (pageData.travelGuide as any).contentTitle}
            contentDesc={pageData.travelGuide.guide_description || (pageData.travelGuide as any).contentDesc}
            imageSrc={pageData.travelGuide.badge_image || (pageData.travelGuide as any).imageSrc}
          />
        )}

        {/* Best Wedding Venues in Jodhpur */}
        {Boolean(pageData.venuesCarousel?.is_active) && (
          <div>
            <h2
              className="text-center my-4"
              style={{ fontFamily: "FuturaLT", fontWeight: 400, color: "#232323" }}
            >
              {pageData.venuesCarousel.title || "Best Wedding Venues in Jodhpur"}
            </h2>
            <TopVenuesSection
              showHeading={false}
              activeCity="Jodhpur"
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
                      rooms: v.rooms || v.rooms_count || "70+",
                      capacity: v.capacity || v.capacity_text || "1000",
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

        {/* Weather in Jodhpur for Weddings Section */}
        {Boolean(pageData.weather?.is_active) && (
          <WeatherWeddingSection
            city="Jodhpur"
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
              description: pageData.typesOfWedding.subtitle || (pageData.typesOfWedding as any).description,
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

        {/* Frequently Asked Questions Section */}
        {Boolean(pageData.faqs?.is_active) && (
          <FaqSection data={{ title: pageData.faqs.title, items: pageData.faqs.faqs }} />
        )}

        {/* Brand Story Section */}
        {Boolean(pageData.seoFooter?.is_active) && (
          <BrandStorySection
            data={{ title: pageData.seoFooter.title, content: pageData.seoFooter.content }}
          />
        )}

      </main>
    </div>
  );
}
