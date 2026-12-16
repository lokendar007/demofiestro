"use client";

import { useState, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import MussoorieHowToReachSection, {
  ReachOption,
} from "@/components/MussoorieHowToReachSection";
import CardStyleGroup2, {
  CardGroup2Item,
} from "@/components/CardStyleGroup2";
import GettingToUAESection from "@/components/GettingToUAESection";
import TopVenuesSection from "@/components/TopVenuesSection";
import WeddingTypesSection from "@/components/WeddingTypesSection";
import DecorIdeasSection from "@/components/DecorIdeasSection";
import WeatherWeddingSection from "@/components/WeatherWeddingSection";
import WeddingShoppingSection from "@/components/WeddingShoppingSection";
import PlacesToVisitSection, { PlaceItem } from "@/components/PlacesToVisitSection";
import WhyChooseFiestroSection from "@/components/WhyChooseFiestroSection";
import ReviewsSection from "@/components/ReviewsSection";
import FaqSection from "@/components/FaqSection";
import BrandStorySection from "@/components/BrandStorySection";
import {
  DestinationWeddingPageData,
  fetchDestinationWeddingPage,
} from "@/services/pagesService";

interface VietnamWeddingPlannerClientProps {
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
    /\.(png|jpg|jpeg|webp|svg|gif)($|\?)/i.test(val)
  );
}

// Parse PowerShell-style @{key=val; key2=val2} strings if present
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
  iconImage?: string;
  imageSrc?: string;
} {
  if (typeof f === "string" && f.startsWith("@{")) {
    const p = parsePSObject(f);
    const rawImg =
      p.imageSrc || p.iconImage || p.image || (p.icon && isImageUrl(p.icon) ? p.icon : undefined);
    return {
      title: p.title || p.name || "",
      description: p.description || p.desc || p.content || "",
      subtitle: p.subtitle || "",
      icon: p.icon || undefined,
      image: p.image || undefined,
      iconImage: p.iconImage || undefined,
      imageSrc: rawImg,
    };
  }
  if (typeof f === "object" && f !== null) {
    const rawImg =
      f.imageSrc || f.iconImage || f.image || (f.icon && isImageUrl(f.icon) ? f.icon : undefined);
    return {
      title: f.title || f.name || "",
      description: f.description || f.desc || f.content || "",
      subtitle: f.subtitle || "",
      icon: f.icon || undefined,
      image: f.image || undefined,
      iconImage: f.iconImage || undefined,
      imageSrc: rawImg,
    };
  }
  return { title: String(f), description: "" };
}

const getFeatureDescFallback = (title: string, desc?: string): string => {
  if (desc && desc.trim().length > 0) return desc.trim();
  const t = (title || "").toLowerCase();
  if (t.includes("cuisine") || t.includes("food") || t.includes("dining")) {
    return "Savor exquisite Vietnamese culinary delights blended with royal Indian wedding catering, fresh seafood, and custom banquets.";
  }
  if (t.includes("experience") || t.includes("unique")) {
    return "From Ha Long Bay luxury cruise galas to lantern ceremonies in ancient Hoi An and sunset beach mandaps in Danang.";
  }
  if (t.includes("beach") || t.includes("venue")) {
    return "Host grand celebrations across iconic white-sand shores, scenic cliffside estates, and private beachfront resorts.";
  }
  if (t.includes("resort") || t.includes("luxury")) {
    return "World-class 5-star international hospitality, palatial villas, and complete guest comfort for destination wedding guests.";
  }
  if (t.includes("culture") || t.includes("tradition")) {
    return "Direct flight connectivity, fast e-visas, warm hospitality, and rich cultural traditions for unforgettable weddings.";
  }
  return "Experience world-class hospitality and breathtaking settings crafted for your dream destination wedding.";
};

export default function VietnamWeddingPlannerClient({
  initialData,
  slug,
}: VietnamWeddingPlannerClientProps) {
  const [pageData, setPageData] = useState<DestinationWeddingPageData>(initialData);

  const targetSlug =
    slug ||
    (typeof window !== "undefined"
      ? window.location.pathname.replace(/^\/+|\/+$/g, "")
      : "") ||
    "destination-wedding-in-vietnam";

  useEffect(() => {
    fetchDestinationWeddingPage(targetSlug).then((data) => {
      if (data) setPageData(data);
    });
  }, [targetSlug]);

  // --- Section 2: Why Choose cards for MussoorieHowToReachSection (Image on Left, Card on Right) ---
  const whyChooseOptions: ReachOption[] =
    pageData.whyChoose?.features && pageData.whyChoose.features.length > 0
      ? pageData.whyChoose.features.map((f: any) => {
          const parsed = parseFeature(f);
          return {
            title: parsed.title,
            desc: getFeatureDescFallback(parsed.title, parsed.description),
            subtitle: parsed.subtitle,
            icon: parsed.icon,
            image: parsed.image,
            iconImage: parsed.iconImage,
            imageSrc: parsed.imageSrc,
          };
        })
      : [
          {
            title: "Beautiful Beach Venues",
            desc: "Host romantic celebrations across pristine white-sand shores, emerald coastlines, and private beachfront resort sanctuaries.",
            imageSrc: "/img/fiestro-destination-5.png",
          },
          {
            title: "Luxury Resort Settings",
            desc: "World-class 5-star international hospitality, clifftop ocean-facing villas, and palatial suites crafted for bespoke wedding comfort.",
            imageSrc: "/img/wedding-gallery-2.png",
          },
          {
            title: "Scenic Natural Landscapes",
            desc: "Dramatic limestone karst backdrops, serene Ha Long Bay emerald waters, and lantern-lit historic streets providing unforgettable photography.",
            imageSrc: "/img/fiestro-destination-3.png",
          },
          {
            title: "Rich Vietnamese Culture",
            desc: "Direct flight connectivity from major domestic and international hubs for smooth travel, warm hospitality, and traditional rituals.",
            imageSrc: "/img/fiestro-destination-4.png",
          },
        ];

  // --- Section 3: How to Reach cards (CardStyleGroup2 if active) ---
  const reachCardsGroup2: CardGroup2Item[] =
    pageData.howToReach?.cards && pageData.howToReach.cards.length > 0
      ? pageData.howToReach.cards.map((c: any) => ({
          title: c.title || "",
          desc: c.desc || c.description || "",
          subtitle: c.subtitle || "",
          icon: c.icon,
          image: c.image,
          iconSrc: c.iconSrc || c.image || c.icon,
        }))
      : [
          {
            title: "By Air",
            desc: "Direct flights to Danang (DAD), Hanoi (HAN), and Ho Chi Minh (SGN) from major Indian cities and international hubs.",
          },
          {
            title: "Luxury Transfers",
            desc: "VIP private luxury cars, coach escorts, and yacht transfers directly to your beachfront resort.",
          },
          {
            title: "E-Visa Processing",
            desc: "Hassle-free 30-day online e-visa applications for all international wedding guests with dedicated concierge assistance.",
          },
        ];

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <main className="flex-grow-1">
        {/* Hero Section */}
        {Boolean(pageData.hero?.is_active) && (
          <HeroSection
            data={{
              title: pageData.hero.title || "Creating Unforgettable Events in Vietnam",
              colored_text: pageData.hero.colored_text || "Vietnam",
              description:
                pageData.hero.subtitle ||
                "Plan your dream destination wedding in Vietnam. From Ha Long Bay to Hoi An's ancient charm, Fiestro Events crafts extraordinary Vietnam weddings.",
              button_text: pageData.hero.cta_btn_text || "Plan My Event",
              button_link: pageData.hero.cta_btn_link || "/contact-us",
            }}
          />
        )}

        {/* 2nd Section: Why Choose Vietnam (Same design as Udaipur Section 2: Image on Left, Card on Right -> reverseLayout={false}) */}
        {Boolean(pageData.whyChoose?.is_active) && (
          <MussoorieHowToReachSection
            title={pageData.whyChoose.title || "Why Choose Vietnam for Your Destination Wedding?"}
            subtitle={pageData.whyChoose.subtitle}
            options={whyChooseOptions}
            imageSrc={pageData.whyChoose.side_image || "/img/beach-img.png"}
            imageAlt={pageData.whyChoose.title || "Why Choose Vietnam for Your Destination Wedding"}
            reverseLayout={false}
            fallbackImageSrc="/img/beach-img.png"
          />
        )}

        {/* 3rd Section: How to Reach Vietnam (CardStyleGroup2 if active in CMS) */}
        {Boolean(pageData.howToReach?.is_active) && (
          <CardStyleGroup2
            title={pageData.howToReach.title || "How to Reach Vietnam for Your Wedding"}
            subtitle={pageData.howToReach.subtitle}
            items={reachCardsGroup2}
            showBanner={true}
            bannerImg={
              (pageData.howToReach as any).banner_image ||
              pageData.howToReach.side_image ||
              "/img/beach-img.png"
            }
          />
        )}

        {/* Getting to Vietnam / Travel Guide */}
        <GettingToUAESection
          imagePosition="right"
          title={pageData.travelGuide?.title || "Getting to Vietnam for Your Wedding"}
          subtitle={
            pageData.travelGuide?.subtitle ||
            "Vietnam is easily accessible via Danang, Hanoi, and Ho Chi Minh City international airports with direct and connecting flights from major Indian cities."
          }
          contentTitle={pageData.travelGuide?.guide_title || "Travel Guide to Vietnam"}
          contentDesc={
            pageData.travelGuide?.guide_description ||
            "Vietnam is one of Southeast Asia's most captivating destination wedding locations, celebrated for its stunning Ha Long Bay seascapes, Hoi An lantern-lit ancient town charm, dramatic Da Nang coastal cliffs, and world-class luxury beach resorts. Whether you envision a romantic beachfront ceremony, a heritage-town celebration in Hoi An, or a glamorous clifftop resort wedding, Vietnam offers breathtaking settings for every couple. With warm Vietnamese hospitality, rich culinary traditions, and seamless connectivity, Fiestro Events crafts an unforgettable destination wedding experience."
          }
          imageSrc={
            pageData.travelGuide?.badge_image ||
            (pageData.travelGuide as any)?.image ||
            "/img/travel-guide-uae.png"
          }
        />

        {/* Venues Carousel */}
        {Boolean(pageData.venuesCarousel?.is_active) && (
          <div>
            <h2
              className="text-center my-4"
              style={{ fontFamily: "FuturaLT", fontWeight: 400, color: "#232323" }}
            >
              {pageData.venuesCarousel.title || "Best Wedding Venues in Vietnam"}
            </h2>
            <TopVenuesSection
              showHeading={false}
              activeCity="Vietnam"
              venuesList={
                pageData.venuesCarousel.venues && pageData.venuesCarousel.venues.length > 0
                  ? pageData.venuesCarousel.venues.map((v: any) => ({
                      name: v.name || v.title || "",
                      img: v.img || v.image || "/img/fiestro-destination-5.png",
                      slug: v.slug || "",
                      rating: typeof v.rating === "number" ? v.rating : 4.8,
                      rooms: v.rooms || v.rooms_count || "100+ Rooms",
                      capacity: v.capacity || v.capacity_text || "300 Guests",
                    }))
                  : undefined
              }
            />
          </div>
        )}

        {/* Types of Wedding */}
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

        {/* Decor Ideas */}
        {Boolean(pageData.decorIdeas?.is_active) && (
          <DecorIdeasSection data={pageData.decorIdeas} />
        )}

        {/* Weather Section */}
        {Boolean(pageData.weather?.is_active) && (
          <WeatherWeddingSection
            city="Vietnam"
            data={pageData.weather}
            suggestedVenuesData={pageData.suggestedVenues}
          />
        )}

        {/* Wedding Shopping */}
        {Boolean(pageData.shopping?.is_active) && (
          <WeddingShoppingSection data={pageData.shopping} />
        )}

        {/* Places to Visit */}
        {Boolean(pageData.placesToVisit?.is_active) && (
          <PlacesToVisitSection
            title={pageData.placesToVisit.title}
            places={
              pageData.placesToVisit.places && pageData.placesToVisit.places.length > 0
                ? pageData.placesToVisit.places.map((p: any) => ({
                    title: p.title || "",
                    desc: p.desc || p.description || "",
                    img: p.img || p.image || "/img/wedding-gallery-1.png",
                  }))
                : (undefined as PlaceItem[] | undefined)
            }
          />
        )}

        {/* Why Choose Fiestro */}
        {Boolean(pageData.whyChooseFiestro?.is_active) && (
          <WhyChooseFiestroSection data={pageData.whyChooseFiestro} />
        )}

        {/* Reviews */}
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
                      rating: typeof r.rating === "number" ? r.rating : 5,
                    }))
                  : undefined,
            }}
          />
        )}

        {/* FAQs */}
        {Boolean(pageData.faqs?.is_active) && (
          <FaqSection data={{ title: pageData.faqs.title, items: pageData.faqs.faqs }} />
        )}

        {/* SEO Brand Story Footer */}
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
