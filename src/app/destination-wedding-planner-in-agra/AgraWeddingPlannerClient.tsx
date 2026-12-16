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
import UAEDestinationTabsSection from "@/components/UAEDestinationTabsSection";
import GettingToUAESection from "@/components/GettingToUAESection";
import {
  DestinationWeddingPageData,
  fetchDestinationWeddingPage,
} from "@/services/pagesService";

interface AgraWeddingPlannerClientProps {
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

function parseFeature(f: any): { title: string; description: string; image?: string; icon?: string; iconImage?: string; iconSrc?: string } {
  if (typeof f === "string" && f.startsWith("@{")) {
    const p = parsePSObject(f);
    const iconVal = p.icon || p.iconImage || p.iconSrc || p.image || undefined;
    const imageVal = p.image || p.iconImage || p.iconSrc || p.icon || undefined;
    return {
      title: p.title || "",
      description: p.description || p.desc || "",
      image: imageVal,
      icon: iconVal,
      iconImage: p.iconImage || iconVal,
      iconSrc: p.iconSrc || iconVal,
    };
  }
  if (typeof f === "object" && f !== null) {
    const iconVal = f.icon || f.iconImage || f.iconSrc || f.icon_image || f.icon_url || f.image || undefined;
    const imageVal = f.image || f.iconImage || f.iconSrc || f.icon || undefined;
    return {
      title: f.title || f.name || "",
      description: f.description || f.desc || "",
      image: imageVal,
      icon: iconVal,
      iconImage: f.iconImage || f.iconSrc || iconVal,
      iconSrc: f.iconSrc || f.iconImage || iconVal,
    };
  }
  return { title: String(f), description: "" };
}

export default function AgraWeddingPlannerClient({
  initialData,
  slug,
}: AgraWeddingPlannerClientProps) {
  const [pageData, setPageData] = useState<DestinationWeddingPageData>(initialData);

  const targetSlug = slug || initialData?.slug || "destination-wedding-planner-in-agra";

  useEffect(() => {
    setPageData(initialData);
  }, [initialData]);

  // Client-side cache-busting fetch so updates from CMS admin panel reflect immediately
  useEffect(() => {
    fetchDestinationWeddingPage(targetSlug).then((data) => {
      if (data) setPageData(data);
    });
  }, [targetSlug]);

  // --- Why Choose Agra features mapped to AgraFeatureItem[] ---
  const whyChooseFeatures: AgraFeatureItem[] | undefined =
    pageData.whyChoose.features && pageData.whyChoose.features.length > 0
      ? pageData.whyChoose.features.map((f: any) => {
          const parsed = parseFeature(f);
          return {
            title: parsed.title,
            desc: parsed.description,
            image: parsed.image,
            icon: parsed.icon,
            iconImage: parsed.iconImage,
            iconSrc: parsed.iconSrc,
          };
        })
      : undefined;

  // --- How to Reach Agra options ---
  const reachOptions: ReachOption[] =
    pageData.howToReach.cards && pageData.howToReach.cards.length > 0
      ? pageData.howToReach.cards.map((c: any) => {
          const imageUrl = isImageUrl(c.image || "")
            ? c.image
            : isImageUrl(c.icon || "")
            ? c.icon
            : undefined;
          const fallbackImage = c.title?.toLowerCase().includes("air")
            ? "/img/by-air.png"
            : c.title?.toLowerCase().includes("train")
            ? "/img/by-train.png"
            : "/img/by-bus.png";
          return {
            title: c.title || "",
            desc: c.desc || c.description || "",
            imageSrc: imageUrl || fallbackImage,
            imageAlt: c.title || "How to reach Agra",
          };
        })
      : [
          {
            title: "By Air",
            desc: "Agra Airport (AGR) serves domestic flights, while Indira Gandhi International Airport (DEL) in Delhi (2 hours away via Yamuna Expressway) offers direct global connectivity.",
            imageSrc: "/img/by-air.png",
            imageAlt: "By Air Agra",
          },
          {
            title: "By Train",
            desc: "Agra Cantt (AGC) is a major junction on main north-south rail lines, connected by high-speed Vande Bharat, Gatimaan, and Shatabdi Express trains from Delhi, Jaipur, and Mumbai.",
            imageSrc: "/img/by-train.png",
            imageAlt: "By Train Agra",
          },
          {
            title: "By Bus",
            desc: "Agra is seamlessly connected via the 6-lane Yamuna Expressway and Agra-Lucknow Expressway. Daily luxury Volvo sleeper buses and private fleets operate from Delhi NCR.",
            imageSrc: "/img/by-bus.png",
            imageAlt: "By Bus Agra",
          },
        ];

  // --- Places to Visit in Agra ---
  const placesItems: PlaceItem[] | undefined =
    pageData.placesToVisit.places && pageData.placesToVisit.places.length > 0
      ? pageData.placesToVisit.places.map((p: any) => ({
          title: p.title || p.name || "",
          desc: p.desc || p.description || "",
          img: p.img || p.image || "/img/taj-mahal.png",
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
                "Celebrate eternal love in the city of the Taj Mahal. Agra offers majestic Mughal grandeur, world-class 5-star heritage resorts, and royal hospitality for an unforgettable destination wedding.",
              button_text: pageData.hero.cta_btn_text,
              button_link: pageData.hero.cta_btn_link,
            }}
          />
        )}

        {/* Why Choose Agra Section (Taj Mahal Cutout + 1-Card Vertical Slider matching Image 2) */}
        {Boolean(pageData.whyChoose?.is_active) && (
          <TajMahalWhyChooseSection
            title={pageData.whyChoose.title}
            subtitle={pageData.whyChoose.subtitle}
            features={whyChooseFeatures}
            imageSrc={pageData.whyChoose.side_image || "/img/taj-mahal.png"}
            imageAlt={pageData.whyChoose.title || "Taj Mahal Destination Wedding"}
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

        {/* How to Reach Agra for Your Wedding Section */}
        {Boolean(pageData.howToReach?.is_active) && (
          <HowToReachSection
            title={pageData.howToReach.title}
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

        {/* Best Wedding Venues in Agra */}
        {Boolean(pageData.venuesCarousel?.is_active) && (
          <div>
            <h2
              className="text-center my-4"
              style={{ fontFamily: "FuturaLT", fontWeight: 400, color: "#232323" }}
            >
              {pageData.venuesCarousel.title || "Best Wedding Venues in Agra"}
            </h2>
            <TopVenuesSection
              showHeading={false}
              activeCity="Agra"
              venuesList={
                pageData.venuesCarousel.venues && pageData.venuesCarousel.venues.length > 0
                  ? pageData.venuesCarousel.venues.map((v: any) => ({
                      name: v.name || v.title || "",
                      img: v.img || v.image || v.image_url || "/img/taj-mahal.png",
                      slug: v.slug || (v.linkUrl ? v.linkUrl.replace(/^\/venues\/?/, "") : ""),
                      rating:
                        typeof v.rating === "number"
                          ? v.rating
                          : !isNaN(Number(v.rating)) && Number(v.rating) > 0
                          ? Number(v.rating)
                          : 4.8,
                      rooms: v.rooms || v.rooms_count || "200+",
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

        {/* Weather in Agra for Weddings Section */}
        {Boolean(pageData.weather?.is_active) && (
          <WeatherWeddingSection
            city="Agra"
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
