"use client";
import { useState, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import CardStyleGroup1, { CardGroupItem } from "@/components/CardStyleGroup1";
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
import GettingToUAESection from "@/components/GettingToUAESection";
import { DestinationWeddingPageData, fetchDestinationWeddingPage } from "@/services/pagesService";

function isImageUrl(val: string): boolean {
  if (!val) return false;
  return val.startsWith("http://") || val.startsWith("https://") || val.startsWith("data:") || val.startsWith("/") || /\.(png|jpg|jpeg|webp|svg|gif)$/i.test(val);
}
function parseFeature(f: any): { title: string; description: string; image?: string; icon?: string } {
  if (typeof f === "object" && f !== null) return { title: f.title || f.name || "", description: f.description || f.desc || "", image: f.image || f.icon || undefined, icon: f.icon || f.image || undefined };
  return { title: String(f), description: "" };
}

export default function MaldivesWeddingPlannerClient({
  initialData,
  slug,
}: {
  initialData: DestinationWeddingPageData;
  slug?: string;
}) {
  const [pageData, setPageData] = useState<DestinationWeddingPageData>(initialData);

  const targetSlug = slug || initialData?.slug || "destination-wedding-in-maldives";

  useEffect(() => {
    setPageData(initialData);
  }, [initialData]);
  useEffect(() => { fetchDestinationWeddingPage(targetSlug).then((data) => { if (data) setPageData(data); }); }, [targetSlug]);

  const whyChooseItems: CardGroupItem[] | undefined = pageData.whyChoose.features && pageData.whyChoose.features.length > 0
    ? pageData.whyChoose.features.map((f: any) => { const p = parseFeature(f); return { title: p.title, desc: p.description, image: p.image, icon: p.icon, iconSrc: p.image || p.icon }; })
    : undefined;

  const reachOptions: ReachOption[] = pageData.howToReach.cards && pageData.howToReach.cards.length > 0
    ? pageData.howToReach.cards.map((c: any, idx: number) => ({ title: c.title || "", desc: c.desc || c.description || "", imageSrc: (c.image || c.imageSrc) && isImageUrl(c.image || c.imageSrc) ? c.image || c.imageSrc : ["/img/by-air.png", "/img/by-train.png", "/img/by-bus.png"][idx % 3], imageAlt: c.title || "Travel to Maldives" }))
    : [{ title: "By Air", desc: "Direct flights to Male (MLE) from Delhi, Mumbai, Bengaluru.", imageSrc: "/img/by-air.png" }, { title: "Seaplane Transfer", desc: "Scenic seaplane flights from Male to your island resort.", imageSrc: "/img/by-train.png" }, { title: "Free Visa on Arrival", desc: "Maldives provides free 30-day tourist visa on arrival.", imageSrc: "/img/by-bus.png" }];

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <main className="flex-grow-1">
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
        {Boolean(pageData.whyChoose?.is_active) && <CardStyleGroup1 title={pageData.whyChoose.title} subtitle={pageData.whyChoose.subtitle} items={whyChooseItems} showBeachBanner={true} beachBannerImage={pageData.whyChoose.side_image && pageData.whyChoose.side_image !== "/img/delhi-gate.png" ? pageData.whyChoose.side_image : "/img/beach-img.png"} />}
        <GettingToUAESection
          imagePosition="right"
          title={pageData.travelGuide?.title || "Getting to the Maldives for Your Wedding"}
          subtitle={pageData.travelGuide?.subtitle || "The Maldives is easily accessible via Velana International Airport (MLE) in Male, with direct and connecting flights from all major Indian cities and global hubs."}
          contentTitle={pageData.travelGuide?.guide_title || (pageData.travelGuide as any)?.contentTitle || "Travel Guide to the Maldives"}
          contentDesc={pageData.travelGuide?.guide_description || (pageData.travelGuide as any)?.contentDesc || "The Maldives is the world's most iconic destination wedding location, celebrated for its overwater bungalows, crystal-clear turquoise lagoons, pristine white-sand beaches, and exclusive private island resorts. Whether you envision a romantic overwater villa ceremony, a sunset beach wedding, or a private island gala, the Maldives offers breathtaking venues for every dream wedding. With warm Maldivian hospitality, world-class cuisine, seamless seaplane transfers, and luxury 7-star resorts, Fiestro Events ensures an extraordinary and unforgettable celebration."}
          imageSrc={pageData.travelGuide?.badge_image && pageData.travelGuide.badge_image !== "/img/delhi-gate.png" && pageData.travelGuide.badge_image !== "" ? pageData.travelGuide.badge_image : "/img/travel-guide-uae.png"}
        />
        {Boolean(pageData.howToReach?.is_active) && <HowToReachSection title={pageData.howToReach.title || "How to Reach the Maldives"} subtitle={pageData.howToReach.subtitle || "The Maldives is easily accessible via Male International Airport."} options={reachOptions} />}
        {Boolean(pageData.venuesCarousel?.is_active) && (
          <div><h2 className="text-center my-4" style={{ fontFamily: "FuturaLT", fontWeight: 400, color: "#232323" }}>{pageData.venuesCarousel.title || "Best Wedding Venues in the Maldives"}</h2>
            <TopVenuesSection showHeading={false} activeCity="Maldives" venuesList={pageData.venuesCarousel.venues && pageData.venuesCarousel.venues.length > 0 ? pageData.venuesCarousel.venues.map((v: any) => ({ name: v.name || v.title || "", img: v.img || v.image || "/img/fiestro-destination-5.png", slug: v.slug || "", rating: typeof v.rating === "number" ? v.rating : 4.8, rooms: v.rooms || v.rooms_count || "50+ Villas", capacity: v.capacity || v.capacity_text || "200 Guests" })) : undefined} /></div>
        )}
        {Boolean(pageData.typesOfWedding?.is_active) && <WeddingTypesSection data={{ title: pageData.typesOfWedding.title, description: pageData.typesOfWedding.subtitle || (pageData.typesOfWedding as any).description, wedding_types: pageData.typesOfWedding.wedding_types }} />}
        {Boolean(pageData.decorIdeas?.is_active) && <DecorIdeasSection data={pageData.decorIdeas} />}
        {Boolean(pageData.weather?.is_active) && <WeatherWeddingSection city="Maldives" data={pageData.weather} suggestedVenuesData={pageData.suggestedVenues} />}
        {Boolean(pageData.shopping?.is_active) && <WeddingShoppingSection data={pageData.shopping} />}
        {Boolean(pageData.placesToVisit?.is_active) && <PlacesToVisitSection title={pageData.placesToVisit.title} places={pageData.placesToVisit.places && pageData.placesToVisit.places.length > 0 ? pageData.placesToVisit.places.map((p: any) => ({ title: p.title || "", desc: p.desc || p.description || "", img: p.img || p.image || "/img/wedding-gallery-1.png" })) : (undefined as PlaceItem[] | undefined)} />}
        {Boolean(pageData.whyChooseFiestro?.is_active) && <WhyChooseFiestroSection data={pageData.whyChooseFiestro} />}
        {pageData.reviews && Boolean(pageData.reviews.is_active) && <ReviewsSection data={{ title: pageData.reviews.title, reviews: pageData.reviews.reviews && pageData.reviews.reviews.length > 0 ? pageData.reviews.reviews.map((r: any) => ({ title: r.title || r.name || "Happy Couple", subtitle: r.subtitle || "", description: r.description || r.text || "", image: r.image || r.avatar || "/img/fiestro-destination-5.png", rating: typeof r.rating === "number" ? r.rating : 5 })) : undefined }} />}
        {Boolean(pageData.faqs?.is_active) && <FaqSection data={{ title: pageData.faqs.title, items: pageData.faqs.faqs }} />}
        {Boolean(pageData.seoFooter?.is_active) && <BrandStorySection data={{ title: pageData.seoFooter.title, content: pageData.seoFooter.content }} />}
      </main>
    </div>
  );
}
