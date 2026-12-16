"use client";

import { useState, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import MussoorieHowToReachSection, {
  ReachOption,
} from "@/components/MussoorieHowToReachSection";
import MussoorieWhyChooseSection, {
  MussoorieFeatureItem,
} from "@/components/MussoorieWhyChooseSection";
import CardStyleGroup2, {
  CardGroup2Item,
} from "@/components/CardStyleGroup2";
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

interface UdaipurWeddingPlannerClientProps {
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

// Parse PowerShell-style @{key=val; key2=val2} strings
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

export default function UdaipurWeddingPlannerClient({
  initialData,
  slug,
}: UdaipurWeddingPlannerClientProps) {
  const [pageData, setPageData] = useState<DestinationWeddingPageData>(initialData);

  const targetSlug =
    slug ||
    (typeof window !== "undefined"
      ? window.location.pathname.replace(/^\/+|\/+$/g, "")
      : "") ||
    "destination-wedding-in-udaipur";

  useEffect(() => {
    fetchDestinationWeddingPage(targetSlug).then((data) => {
      if (data) setPageData(data);
    });
  }, [targetSlug]);

  // --- Section 2: Why Choose cards for MussoorieHowToReachSection (Cards on left, Palace on right) ---
  const whyChooseOptions: ReachOption[] =
    pageData.whyChoose?.features && pageData.whyChoose.features.length > 0
      ? pageData.whyChoose.features.map((f: any) => {
          const parsed = parseFeature(f);
          return {
            title: parsed.title,
            desc: parsed.description,
            subtitle: parsed.subtitle,
            icon: parsed.icon,
            image: parsed.image,
            iconImage: parsed.iconImage,
            imageSrc: parsed.imageSrc,
          };
        })
      : [
          {
            title: "Scenic Lake & Palace Views",
            desc: "Surrounded by tranquil lakes, rolling Aravalli Hills, and majestic royal palaces, Udaipur offers spectacular settings for wedding ceremonies, receptions, and pre-wedding festivities. Every venue combines timeless elegance with breathtaking natural beauty.",
          },
          {
            title: "Romantic Lakefront Palaces & Island Venues",
            desc: "Host iconic royal weddings at world-famous lake palaces, island resorts, and historic palace courtyards along Lake Pichola and Fateh Sagar Lake for a romantic fairytale setting.",
          },
          {
            title: "Venice of the East Heritage Charm",
            desc: "Experience grand boat mandap arrivals, glowing sunset lake panoramas, and intricate Mewari architecture that provide a royal backdrop for your multi-day celebrations.",
          },
          {
            title: "World-Class 5-Star Heritage Luxury",
            desc: "Choose from legendary luxury heritage hotels offering royal hospitality, sprawling lakeside lawns, grand ballroom banquets, and opulent royal suites.",
          },
        ];

  // --- Section 3: How to Reach cards for CardStyleGroup2 (Bus, Train, Air with lake landscape banner) ---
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
            title: "By Bus",
            desc: "Udaipur is connected by smooth 4-lane national highways (NH48). Regular luxury Volvo sleeper buses, private cabs, and self-drive cars operate daily from Ahmedabad, Jaipur, Jodhpur, and Vadodara.",
          },
          {
            title: "By Train",
            desc: "Udaipur City Railway Station (UDZ) is well-connected with daily superfast express trains operating from New Delhi, Jaipur, Ahmedabad, and Mumbai.",
          },
          {
            title: "By Air",
            desc: "Maharana Pratap Airport (UDR) in Dabok is located 22 km from the city center, offering multiple daily direct flights connecting Mumbai, Delhi, Bengaluru, Hyderabad, and Jaipur.",
          },
        ];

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

        {/* 2nd Section: Why Choose Udaipur (Vietnam Section 2 Design: Card on Left, Palace Cutout on Right) */}
        {Boolean(pageData.whyChoose?.is_active) && (
          <MussoorieHowToReachSection
            title={pageData.whyChoose.title || "Why Choose Udaipur for a Destination Wedding?"}
            subtitle={pageData.whyChoose.subtitle}
            options={whyChooseOptions}
            imageSrc={pageData.whyChoose.side_image || "/img/udaipur-palace.png"}
            imageAlt={pageData.whyChoose.title || "Why Choose Udaipur for a Destination Wedding"}
            reverseLayout={true}
          />
        )}

        {/* 3rd Section: How to Reach Udaipur (CardStyleGroup2: 3 Cards Row + Bottom Lake Landscape Banner) */}
        {Boolean(pageData.howToReach?.is_active) && (
          <CardStyleGroup2
            title={pageData.howToReach.title || "How to Reach Udaipur for Your Wedding"}
            subtitle={pageData.howToReach.subtitle}
            items={reachCardsGroup2}
            showBanner={true}
            bannerImg={
              (pageData.howToReach as any).banner_image ||
              pageData.howToReach.side_image ||
              "/img/udaipur-forest-img.png"
            }
          />
        )}

        {/* Best Wedding Venues in Udaipur */}
        {Boolean(pageData.venuesCarousel?.is_active) && (
          <div>
            <h2
              className="text-center my-4"
              style={{ fontFamily: "FuturaLT", fontWeight: 400, color: "#232323" }}
            >
              {pageData.venuesCarousel.title || "Best Wedding Venues in Udaipur"}
            </h2>
            <TopVenuesSection
              showHeading={false}
              venuesList={
                pageData.venuesCarousel.venues && pageData.venuesCarousel.venues.length > 0
                  ? pageData.venuesCarousel.venues.map((v: any) => ({
                    name: v.name || v.title || "",
                    img: v.img || v.image || v.image_url || "/img/fiestro-destination-5.png",
                    slug: v.slug || (v.linkUrl ? v.linkUrl.replace(/^\/venues\/?/, "") : ""),
                    rating: typeof v.rating === "number" ? v.rating : !isNaN(Number(v.rating)) && Number(v.rating) > 0 ? Number(v.rating) : 4.5,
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

        {/* Weather in Udaipur for Weddings Section */}
        {Boolean(pageData.weather?.is_active) && (
          <WeatherWeddingSection
            city="Udaipur"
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
              reviews: pageData.reviews.reviews && pageData.reviews.reviews.length > 0
                ? pageData.reviews.reviews.map((r: any) => ({
                  title: r.title || r.name || "Happy Couple",
                  subtitle: r.subtitle || "",
                  description: r.description || r.text || "",
                  image: r.image || r.avatar || "/img/fiestro-destination-5.png",
                  rating: typeof r.rating === "number" ? r.rating : !isNaN(Number(r.rating)) && Number(r.rating) > 0 ? Number(r.rating) : 5,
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
