"use client";

import { useState, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import JodhpurWhyChooseSection, { JodhpurTabItem } from "@/components/JodhpurWhyChooseSection";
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

interface NainitalWeddingPlannerClientProps {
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

function parseFeature(f: any): { title: string; description: string; image?: string; icon?: string } {
  if (typeof f === "string" && f.startsWith("@{")) {
    const p = parsePSObject(f);
    return {
      title: p.title || "",
      description: p.description || p.desc || "",
      image: p.image || undefined,
      icon: p.icon || p.iconImage || p.icon_image || p.iconSrc || p.image || undefined,
    };
  }
  if (typeof f === "object" && f !== null) {
    return {
      title: f.title || f.name || "",
      description: f.description || f.desc || "",
      image: f.image || undefined,
      icon: f.icon || f.iconImage || f.icon_image || f.iconSrc || f.image || undefined,
    };
  }
  return { title: String(f), description: "" };
}

export default function NainitalWeddingPlannerClient({
  initialData,
  slug,
}: NainitalWeddingPlannerClientProps) {
  const [pageData, setPageData] = useState<DestinationWeddingPageData>(initialData);

  const targetSlug = slug || initialData?.slug || "destination-wedding-planner-in-nainital";

  useEffect(() => {
    setPageData(initialData);
  }, [initialData]);

  // Client-side cache-busting fetch so updates from CMS admin panel reflect immediately
  useEffect(() => {
    fetchDestinationWeddingPage(targetSlug).then((data) => {
      if (data) setPageData(data);
    });
  }, [targetSlug]);

  const sideGraphicImage =
    pageData.whyChoose.side_image ||
    (pageData.whyChoose as any).side_graphic ||
    (pageData.whyChoose as any).sideGraphic ||
    "/img/delhi-gate.png";

  // --- Why Choose Nainital features mapped to interactive tab items ---
  const whyChooseItems: JodhpurTabItem[] | undefined =
    pageData.whyChoose.features && pageData.whyChoose.features.length > 0
      ? pageData.whyChoose.features.map((f: any, idx: number) => {
          const parsed = parseFeature(f);
          const fallbackImages = [
            sideGraphicImage,
            "/img/wedding-gallery-1.png",
            "/img/jodhpur-tab-1.png",
            "/img/jaisalmer-killa.png",
          ].filter(Boolean) as string[];

          const rawIcon =
            (typeof f === "object" && (f.icon || f.iconImage || f.icon_image || f.iconSrc)) ||
            parsed.icon;

          return {
            title: parsed.title,
            desc: parsed.description,
            imageSrc:
              parsed.image && isImageUrl(parsed.image) && !parsed.image.toLowerCase().endsWith(".svg") && !parsed.image.includes(".svg")
                ? parsed.image
                : fallbackImages[idx % fallbackImages.length],
            image: parsed.image || (f as any).image,
            icon: rawIcon,
          };
        })
      : undefined;

  // --- How to Reach Nainital options for HowToReachSection ---
  const defaultNainitalReachOptions: ReachOption[] = [
    {
      title: "By Air",
      desc: "Pantnagar Airport (PGH) is located 60 km (1.5 hours drive) from Nainital with direct flights from Delhi. Delhi IGI Airport (300 km) is the primary international hub.",
      imageSrc: "/img/by-air.png",
      imageAlt: "By Air Nainital",
    },
    {
      title: "By Train",
      desc: "Kathgodam Railway Station (KGM) is just 34 km away, connecting Nainital directly with New Delhi via daily superfast Shatabdi and Ranikhet Express trains.",
      imageSrc: "/img/by-train.png",
      imageAlt: "By Train Nainital",
    },
    {
      title: "By Bus",
      desc: "Nainital is well-connected via well-maintained mountain highways (NH109). Regular luxury Volvo sleeper buses and private fleets operate daily from Delhi NCR.",
      imageSrc: "/img/by-bus.png",
      imageAlt: "By Bus Nainital",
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
            imageAlt: c.title || "Travel to Nainital",
          };
        })
      : defaultNainitalReachOptions;

  // --- How to Reach cards for CardStyleGroup2 (if layout_style is card_group2) ---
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
            desc: "Pantnagar Airport (PGH) is located 60 km (1.5 hours drive) from Nainital with direct flights from Delhi. Delhi IGI Airport (300 km) is the primary international hub.",
            icon: "bi-airplane",
          },
          {
            title: "By Train",
            desc: "Kathgodam Railway Station (KGM) is just 34 km away, connecting Nainital directly with New Delhi via daily superfast Shatabdi and Ranikhet Express trains.",
            icon: "bi-train-front",
          },
          {
            title: "By Bus",
            desc: "Nainital is well-connected via well-maintained mountain highways (NH109). Regular luxury Volvo sleeper buses and private fleets operate daily from Delhi NCR.",
            icon: "bi-bus-front",
          },
        ];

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

        {/* Why Choose Nainital Section */}
        {Boolean(pageData.whyChoose?.is_active) && (
          <JodhpurWhyChooseSection
            title={pageData.whyChoose.title}
            subtitle={pageData.whyChoose.subtitle}
            items={whyChooseItems}
            cardFirstOnMobile={true}
            imageSrc={sideGraphicImage}
            sideGraphic={sideGraphicImage}
            imageAlt={pageData.whyChoose.title || "Why Choose Nainital for a Destination Wedding"}
          />
        )}

        {/* Sub-Destinations Tabs (if active in CMS) */}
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

        {/* How to Reach Nainital for Your Wedding Section */}
        {Boolean(pageData.howToReach?.is_active) && (
          pageData.howToReach.layout_style === "card_group2" ? (
            <CardStyleGroup2
              title={pageData.howToReach.title || "How to Reach Nainital for Your Wedding"}
              subtitle={
                pageData.howToReach.subtitle ||
                "Nainital is one of North India's most scenic hill station wedding destinations, easily accessible via Kathgodam railhead and direct Delhi highway routes."
              }
              items={reachCardsGroup2}
              showBanner={Boolean(pageData.howToReach.side_image)}
              bannerImg={
                pageData.howToReach.side_image && isImageUrl(pageData.howToReach.side_image)
                  ? pageData.howToReach.side_image
                  : "/img/udaipur-forest-img.png"
              }
            />
          ) : (
            <HowToReachSection
              title={pageData.howToReach.title || "How to Reach Nainital for Your Wedding"}
              subtitle={
                pageData.howToReach.subtitle ||
                "Nainital is one of North India's most scenic hill station wedding destinations, easily accessible via Kathgodam railhead and direct Delhi highway routes."
              }
              options={reachOptions}
            />
          )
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

        {/* Best Wedding Venues in Nainital */}
        {Boolean(pageData.venuesCarousel?.is_active) && (
          <div>
            <h2
              className="text-center my-4"
              style={{ fontFamily: "FuturaLT", fontWeight: 400, color: "#232323" }}
            >
              {pageData.venuesCarousel.title || "Best Wedding Venues in Nainital"}
            </h2>
            <TopVenuesSection
              showHeading={false}
              activeCity="Nainital"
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
                      rooms: v.rooms || v.rooms_count || "50+",
                      capacity: v.capacity || v.capacity_text || "400",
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

        {/* Weather in Nainital for Weddings Section (with Suggested Venues) */}
        {Boolean(pageData.weather?.is_active) && (
          <WeatherWeddingSection
            city="Nainital"
            data={pageData.weather}
            suggestedVenuesData={pageData.suggestedVenues}
          />
        )}

        {/* Wedding Shopping in Nainital Section */}
        {Boolean(pageData.shopping?.is_active) && (
          <WeddingShoppingSection data={pageData.shopping} />
        )}

        {/* Types of Wedding We Plan in Nainital Section */}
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

        {/* Places to Visit in Nainital During Your Wedding Section */}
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

        {/* Why Choose Fiestro for Your Wedding Planning Section */}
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
          <FaqSection
            data={{
              title: pageData.faqs.title,
              items: pageData.faqs.faqs,
            }}
          />
        )}

        {/* BrandStory / SEO Footer Section */}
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
