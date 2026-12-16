"use client";

import { useState, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import WhyChooseDestinationSection, {
  WhyChooseFeatureItem,
} from "@/components/WhyChooseDestinationSection";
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

interface RanthamboreWeddingPlannerClientProps {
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
  image?: string;
  icon?: string;
  iconImage?: string;
  iconSrc?: string;
} {
  if (typeof f === "string" && f.startsWith("@{")) {
    const p = parsePSObject(f);
    return {
      title: p.title || "",
      description: p.description || p.desc || "",
      image: p.image || p.iconImage || p.icon_image || p.icon || undefined,
      icon: p.icon || p.iconImage || p.icon_image || p.iconSrc || p.image || undefined,
      iconImage: p.iconImage || p.icon_image || p.icon || undefined,
      iconSrc: p.iconSrc || p.icon_src || p.iconImage || p.icon || undefined,
    };
  }
  if (typeof f === "object" && f !== null) {
    return {
      title: f.title || f.name || "",
      description: f.description || f.desc || "",
      image: f.image || f.iconImage || f.icon_image || f.icon || undefined,
      icon: f.icon || f.iconImage || f.icon_image || f.iconSrc || f.image || undefined,
      iconImage: f.iconImage || f.icon_image || f.icon || undefined,
      iconSrc: f.iconSrc || f.icon_src || f.iconImage || f.icon || undefined,
    };
  }
  return { title: String(f), description: "" };
}

export default function RanthamboreWeddingPlannerClient({
  initialData,
  slug,
}: RanthamboreWeddingPlannerClientProps) {
  const [pageData, setPageData] = useState<DestinationWeddingPageData>(initialData);

  const targetSlug = slug || initialData?.slug || "destination-wedding-planner-in-ranthambore";

  useEffect(() => {
    setPageData(initialData);
  }, [initialData]);

  // Client-side cache-busting fetch so updates from CMS admin panel reflect immediately
  useEffect(() => {
    fetchDestinationWeddingPage(targetSlug).then((data) => {
      if (data) setPageData(data);
    });
  }, [targetSlug]);

  // --- Why Choose Ranthambore features mapped to WhyChooseFeatureItem[] ---
  const whyChooseFeatures: WhyChooseFeatureItem[] =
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
      : [
          {
            title: "Royal Wildlife & Forest Sanctuaries",
            desc: "Exchange vows surrounded by pristine tiger reserves, lush Aravalli hills, ancient banyan trees, and majestic heritage fortress ruins.",
          },
          {
            title: "5-Star Luxury Jungle Resorts & Camps",
            desc: "Host imperial nuptials at world-class 5-star wilderness resorts, royal tented camps, open amphitheaters, and private poolside lawns.",
          },
          {
            title: "Authentic Rajasthani Hospitality & Feasts",
            desc: "Delight your wedding guests with royal Marwari culinary delicacies, live acoustic folk recitals, bonfire cocktail nights, and jungle safari excursions.",
          },
          {
            title: "Pleasant Autumn & Winter Wedding Climate",
            desc: "Enjoy crisp sunny winter afternoons and starlit open-air jungle evenings from October through March, ideal for sangeet celebrations and gala mandaps.",
          },
          {
            title: "Unique Exotic Pre-Wedding Backdrops",
            desc: "Capture unforgettable pre-wedding memories against historic Ranthambore Fort walls, serene lakes, and scenic wilderness landscapes.",
          },
          {
            title: "Easy Airport & Express Rail Access",
            desc: "Conveniently accessible via Jaipur International Airport (JAI) and Sawai Madhopur Junction (WM) with superfast rail links from Delhi and Mumbai.",
          },
        ];

  // --- How to Reach Ranthambore options ---
  const reachOptions: ReachOption[] =
    pageData.howToReach.cards && pageData.howToReach.cards.length > 0
      ? pageData.howToReach.cards.map((c: any) => {
          let cardObj = c;
          if (typeof c === "string" && c.startsWith("@{")) {
            cardObj = parsePSObject(c);
          }
          const imageUrl = isImageUrl(cardObj.image || "")
            ? cardObj.image
            : isImageUrl(cardObj.icon || "")
            ? cardObj.icon
            : undefined;
          const fallbackImage = cardObj.title?.toLowerCase().includes("air")
            ? "/img/by-air.png"
            : cardObj.title?.toLowerCase().includes("train")
            ? "/img/by-train.png"
            : "/img/by-bus.png";
          return {
            title: (cardObj.title || "").trim(),
            subtitle: (cardObj.subtitle || "").trim(),
            desc: cardObj.desc || cardObj.description || "",
            imageSrc: imageUrl || fallbackImage,
            image: cardObj.image,
            icon: cardObj.icon,
            iconSrc: cardObj.iconSrc || cardObj.image || cardObj.icon,
            iconImage: cardObj.iconImage,
            imageAlt: cardObj.title || "How to reach Ranthambore",
          };
        })
      : [
          {
            title: "By Air",
            subtitle: "Domestic & Global Flights",
            desc: "Jaipur International Airport (JAI) is the nearest major airport, located approx 160 km from Ranthambore, offering daily direct flights from Delhi, Mumbai, Bengaluru, and Hyderabad.",
            imageSrc: "/img/by-air.png",
            imageAlt: "By Air Ranthambore",
          },
          {
            title: "By Train",
            subtitle: "Superfast Express Trains",
            desc: "Sawai Madhopur Junction (WM) is located just 10 km from Ranthambore, serving as a primary rail hub on the Delhi-Mumbai line with superfast Rajdhani, Vande Bharat, and Shatabdi trains.",
            imageSrc: "/img/by-train.png",
            imageAlt: "By Train Ranthambore",
          },
          {
            title: "By Road",
            subtitle: "Expressway & Highway Convoys",
            desc: "Ranthambore is connected by smooth state and national highways (NH552 & Delhi-Mumbai Expressway). Luxury private cabs, Volvo buses, and self-drive cars operate daily from Jaipur and Delhi NCR.",
            imageSrc: "/img/by-bus.png",
            imageAlt: "By Bus Ranthambore",
          },
        ];

  // --- How to Reach Ranthambore cards for CardStyleGroup2 ---
  const reachCardsGroup2: CardGroup2Item[] = (() => {
    if (pageData.howToReach.cards && pageData.howToReach.cards.length > 0) {
      return pageData.howToReach.cards.map((c: any) => {
        let cardObj = c;
        if (typeof c === "string" && c.startsWith("@{")) {
          cardObj = parsePSObject(c);
        }
        return {
          title: (cardObj.title || "").trim(),
          subtitle: (cardObj.subtitle || "").trim(),
          desc: cardObj.desc || cardObj.description || "",
          icon: cardObj.icon || cardObj.iconImage || cardObj.icon_image || cardObj.icon_url || cardObj.iconSrc,
          image: cardObj.image || cardObj.iconImage || cardObj.img || cardObj.image_url,
          iconSrc: cardObj.iconSrc || cardObj.icon_src || cardObj.iconImage || cardObj.icon_image || cardObj.icon_url || cardObj.icon || cardObj.image,
          iconImage: cardObj.iconImage || cardObj.icon_image || cardObj.icon_url || cardObj.icon,
        };
      });
    }

    return [
      {
        title: "By Air",
        subtitle: "Domestic & Global Flights",
        desc: "Jaipur International Airport (JAI) is the nearest major airport, located approx 160 km from Ranthambore, offering daily direct flights from Delhi, Mumbai, Bengaluru, and Hyderabad.",
        icon: "bi-airplane",
        image: "/img/by-air.png",
      },
      {
        title: "By Train",
        subtitle: "Superfast Express Trains",
        desc: "Sawai Madhopur Junction (WM) is located just 10 km from Ranthambore, serving as a primary rail hub on the Delhi-Mumbai line with superfast Rajdhani, Vande Bharat, and Shatabdi trains.",
        icon: "bi-train-front",
        image: "/img/by-train.png",
      },
      {
        title: "By Road",
        subtitle: "Expressway & Highway Convoys",
        desc: "Ranthambore is connected by smooth state and national highways (NH552 & Delhi-Mumbai Expressway). Luxury private cabs, Volvo buses, and self-drive cars operate daily from Jaipur and Delhi NCR.",
        icon: "bi-bus-front",
        image: "/img/by-bus.png",
      },
    ];
  })();

  // --- Places to Visit in Ranthambore ---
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
              description:
                pageData.hero.subtitle ||
                (pageData.hero as any).description ||
                "Celebrate your love amidst royal wilderness and majestic Aravali landscapes. Ranthambore offers 5-star luxury jungle resorts, royal heritage tents, historic fortress backdrops, and unforgettable tiger safari hospitality.",
              button_text: pageData.hero.cta_btn_text,
              button_link: pageData.hero.cta_btn_link,
            }}
          />
        )}

        {/* Why Choose Ranthambore Section (Palm Leaf Frame Variant) */}
        {Boolean(pageData.whyChoose?.is_active) && (
          <WhyChooseDestinationSection
            title={pageData.whyChoose.title}
            subtitle={pageData.whyChoose.subtitle}
            features={whyChooseFeatures}
            leafVariant="palm"
          />
        )}

        {/* Sub-Destinations Tabs or CardStyleGroup2 Experiences */}
        {pageData.subDestinationsTabs && Boolean(pageData.subDestinationsTabs.is_active) && (
          pageData.subDestinationsTabs.tabs && pageData.subDestinationsTabs.tabs.length > 0 ? (
            <UAEDestinationTabsSection
              title={pageData.subDestinationsTabs.title}
              subtitle={pageData.subDestinationsTabs.subtitle}
              tabs={pageData.subDestinationsTabs.tabs}
            />
          ) : (
            <CardStyleGroup2
              title={pageData.subDestinationsTabs.title || "Fiestro Experiences in Ranthambore"}
              subtitle={
                pageData.subDestinationsTabs.subtitle ||
                "From royal jungle tent setups to bespoke safari itineraries for wedding guests, we plan luxury wilderness celebrations in Ranthambore."
              }
            />
          )
        )}

        {/* How to Reach Ranthambore for Your Wedding Section (CardStyleGroup2) */}
        {Boolean(pageData.howToReach?.is_active) && (
          <CardStyleGroup2
            title={pageData.howToReach.title || "How to Reach Ranthambore for Your Wedding"}
            subtitle={
              pageData.howToReach.subtitle ||
              "Ranthambore is well-connected through major aviation, superfast rail, and expressway networks from Delhi, Mumbai, and Jaipur, allowing guests from across India and abroad to travel comfortably."
            }
            items={reachCardsGroup2}
            showBanner={true}
            bannerImg={
              pageData.howToReach.side_image &&
              isImageUrl(pageData.howToReach.side_image) &&
              !pageData.howToReach.side_image.includes("by-air")
                ? pageData.howToReach.side_image
                : "/img/ranthambore-landscape.png"
            }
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

        {/* Best Wedding Venues in Ranthambore */}
        {Boolean(pageData.venuesCarousel?.is_active) && (
          <div>
            <h2
              className="text-center my-4"
              style={{ fontFamily: "FuturaLT", fontWeight: 400, color: "#232323" }}
            >
              {pageData.venuesCarousel.title || "Best Wedding Venues in Ranthambore"}
            </h2>
            <TopVenuesSection
              showHeading={false}
              activeCity="Ranthambore"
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
                      rooms: v.rooms || v.rooms_count || "25+",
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

        {/* Weather in Ranthambore for Weddings Section */}
        {Boolean(pageData.weather?.is_active) && (
          <WeatherWeddingSection
            city="Ranthambore"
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
