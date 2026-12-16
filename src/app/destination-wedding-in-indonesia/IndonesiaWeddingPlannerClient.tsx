"use client";
import { useState, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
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
import GettingToUAESection from "@/components/GettingToUAESection";
import JodhpurWhyChooseSection, { JodhpurTabItem } from "@/components/JodhpurWhyChooseSection";
import { DestinationWeddingPageData, fetchDestinationWeddingPage } from "@/services/pagesService";

function parseFeature(f: any): JodhpurTabItem {
  if (typeof f === "object" && f !== null) {
    return {
      title: f.title || f.name || "",
      desc: f.description || f.desc || "",
      icon: f.icon || f.iconImage || f.icon_image || f.iconSrc || f.icon_src || undefined,
      image: f.image || undefined,
      imageSrc: f.imageSrc || f.image || "/img/travel-guide-uae.png",
    };
  }
  return { title: String(f), desc: "" };
}

export default function IndonesiaWeddingPlannerClient({
  initialData,
  slug,
}: {
  initialData: DestinationWeddingPageData;
  slug?: string;
}) {
  const [pageData, setPageData] = useState<DestinationWeddingPageData>(initialData);

  const targetSlug = slug || initialData?.slug || "destination-wedding-in-indonesia";

  useEffect(() => {
    setPageData(initialData);
  }, [initialData]);
  useEffect(() => {
    fetchDestinationWeddingPage(targetSlug).then((data) => {
      if (data) setPageData(data);
    });
  }, [targetSlug]);

  const whyChooseItems: JodhpurTabItem[] | undefined =
    pageData.whyChoose.features && pageData.whyChoose.features.length > 0
      ? pageData.whyChoose.features.map((f: any) => parseFeature(f))
      : undefined;

  const sideGraphicImage =
    pageData.whyChoose.side_image ||
    (pageData.whyChoose as any).side_graphic ||
    (pageData.whyChoose as any).sideGraphic ||
    (pageData.whyChoose as any).side_img ||
    (pageData.whyChoose as any).sideImage ||
    (pageData.whyChoose as any).image ||
    "/img/travel-guide-uae.png";

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <main className="flex-grow-1">
        <HeroSection
          data={{
            title: pageData.hero.title || "Creating Unforgettable Events in Bali",
            colored_text: pageData.hero.colored_text || "Bali",
            description:
              pageData.hero.subtitle ||
              "Plan your dream destination wedding in Bali, Indonesia. From clifftop temples to overwater villas, Fiestro Events crafts extraordinary Bali weddings.",
            button_text: pageData.hero.cta_btn_text || "Plan My Event",
            button_link: pageData.hero.cta_btn_link || "/contact-us",
          }}
        />
        {Boolean(pageData.whyChoose?.is_active) && (
          <JodhpurWhyChooseSection
            title={pageData.whyChoose.title}
            subtitle={pageData.whyChoose.subtitle}
            items={whyChooseItems}
            cardFirstOnMobile={true}
            imageSrc={sideGraphicImage}
            sideGraphic={sideGraphicImage}
            imageAlt={pageData.whyChoose.title || "Why Choose Indonesia for a Destination Wedding"}
          />
        )}
        <GettingToUAESection
          imagePosition="right"
          title={pageData.travelGuide?.title || "Getting to Indonesia (Bali) for Your Wedding"}
          subtitle={
            pageData.travelGuide?.subtitle ||
            "Bali is easily accessible via Ngurah Rai International Airport with direct and connecting flights from all major Indian and international cities."
          }
          contentTitle={pageData.travelGuide?.guide_title || "Travel Guide to Bali"}
          contentDesc={
            pageData.travelGuide?.guide_description ||
            "Bali is one of the world's most sought-after destination wedding locations, celebrated for its breathtaking terraced rice fields, sacred temple backdrops, azure Indian Ocean coastline, and world-class luxury clifftop resorts. Whether you envision a romantic beachfront ceremony in Nusa Dua, a jungle lux wedding in Ubud, or a glamorous cliff-top celebration in Uluwatu, Bali offers iconic venues for every wedding style. With warm Balinese hospitality, gourmet cuisine, and seamless international connectivity, Fiestro Events curates an extraordinary celebration you'll cherish forever."
          }
          imageSrc={pageData.travelGuide?.badge_image || pageData.whyChoose?.side_image || "/img/travel-guide-uae.png"}
        />
        {Boolean(pageData.venuesCarousel?.is_active) && (
          <div>
            <h2
              className="text-center my-4"
              style={{ fontFamily: "FuturaLT", fontWeight: 400, color: "#232323" }}
            >
              {pageData.venuesCarousel.title || "Best Wedding Venues in Bali"}
            </h2>
            <TopVenuesSection
              showHeading={false}
              activeCity="Indonesia"
              venuesList={
                pageData.venuesCarousel.venues && pageData.venuesCarousel.venues.length > 0
                  ? pageData.venuesCarousel.venues.map((v: any) => ({
                      name: v.name || v.title || "",
                      img: v.img || v.image || "/img/fiestro-destination-5.png",
                      slug: v.slug || "",
                      rating: typeof v.rating === "number" ? v.rating : 4.8,
                      rooms: v.rooms || v.rooms_count || "100+ Rooms",
                      capacity: v.capacity || v.capacity_text || "500 Guests",
                    }))
                  : undefined
              }
            />
          </div>
        )}
        {Boolean(pageData.typesOfWedding?.is_active) && (
          <WeddingTypesSection
            data={{
              title: pageData.typesOfWedding.title,
              description:
                pageData.typesOfWedding.subtitle || (pageData.typesOfWedding as any).description,
              wedding_types: pageData.typesOfWedding.wedding_types,
            }}
          />
        )}
        {Boolean(pageData.decorIdeas?.is_active) && <DecorIdeasSection data={pageData.decorIdeas} />}
        {Boolean(pageData.weather?.is_active) && (
          <WeatherWeddingSection
            city="Bali"
            data={pageData.weather}
            suggestedVenuesData={pageData.suggestedVenues}
          />
        )}
        {Boolean(pageData.shopping?.is_active) && <WeddingShoppingSection data={pageData.shopping} />}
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
        {Boolean(pageData.whyChooseFiestro?.is_active) && (
          <WhyChooseFiestroSection data={pageData.whyChooseFiestro} />
        )}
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
        {Boolean(pageData.faqs?.is_active) && (
          <FaqSection data={{ title: pageData.faqs.title, items: pageData.faqs.faqs }} />
        )}
        {Boolean(pageData.seoFooter?.is_active) && (
          <BrandStorySection data={{ title: pageData.seoFooter.title, content: pageData.seoFooter.content }} />
        )}
      </main>
    </div>
  );
}
