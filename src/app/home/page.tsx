import type { Metadata } from "next";
import styles from "./home.module.css";
import HomeHeroPopup from "./HomeHeroPopup";
import HomeHeroSlider from "./HomeHeroSlider";
import HomeDestinationsSection from "./HomeDestinationsSection";
import HomeVenuesSection from "./HomeVenuesSection";
import HomeServicesSection from "./HomeServicesSection";
import HomeStatsSection from "./HomeStatsSection";
import HomeWeddingTypesSection from "./HomeWeddingTypesSection";
import HomeFeaturedSection from "./HomeFeaturedSection";
import HomeRealWeddingsSection from "./HomeRealWeddingsSection";
import HomeFaqSection from "./HomeFaqSection";
import { fetchHomePage } from "@/services/pagesService";
import { fetchPublicVenues } from "@/services/venuesService";
import HeroSection from "@/components/HeroSection";
import DestinationsSection from "@/components/DestinationsSection";
import HomeVenuesExplorer from "@/components/HomeVenuesExplorer";
import ServicesSection from "@/components/ServicesSection";
import StatsSection from "@/components/StatsSection";
import WeddingTypesSection from "@/components/WeddingTypesSection";
import FeaturedPlatformsSection from "@/components/FeaturedPlatformsSection";
import RealWeddingsSection from "@/components/RealWeddingsSection";
import ReviewsSection from "@/components/ReviewsSection";
import FaqSection from "@/components/FaqSection";
import PopularSearchesSection from "@/components/PopularSearchesSection";
import BrandStorySection from "@/components/BrandStorySection";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchHomePage();
  const canonical = page.canonical_url || "https://fiestroevents.com";

  return {
    title: page.seo_title || page.title,
    description: page.meta_description,
    keywords: page.focus_keywords,
    alternates: {
      canonical: canonical,
    },
    openGraph: {
      title: page.og_title || page.seo_title || page.title,
      description: page.og_description || page.meta_description,
      type: (page.og_type as any) || "website",
      url: page.og_url || canonical,
      siteName: "Fiestro Events",
      images: page.og_image
        ? [
          {
            url: page.og_image,
            width: 1200,
            height: 630,
            alt: page.title,
          },
        ]
        : undefined,
    },
    twitter: {
      card: (page.twitter_card_type as any) || "summary_large_image",
      title: page.twitter_title || page.seo_title || page.title,
      description: page.twitter_description || page.meta_description,
      images: page.twitter_image ? [page.twitter_image] : undefined,
      creator: page.twitter_creator,
    },
    robots: {
      index: page.sitemap_include ?? true,
      follow: page.sitemap_include ?? true,
      googleBot: {
        index: page.sitemap_include ?? true,
        follow: page.sitemap_include ?? true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function Home() {
  const pageData = await fetchHomePage();
  const defaultCity = pageData.topVenues?.default_city || "Jaipur";

  // Pre-fetch initial top venues for the default city (SSR)
  const initialVenuesRes = await fetchPublicVenues({
    city: defaultCity,
    limit: 4,
  });

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      {/* Enterprise SEO Structured Data (JSON-LD) */}
      {pageData.custom_schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(pageData.custom_schema),
          }}
        />
      )}

      <main className="flex-grow-1">
        {/* 1. Hero Section (Experiment) */}
        <section className={styles.heroSection}>
          <div className={styles.heroInner}>
            <div className={styles.heroBadge}>
              <span className={styles.heroBadgeDot} />
              JAIPUR &bull; UDAIPUR &bull; GLOBAL ESTATES
            </div>

            <h1 className={styles.heroTitle}>
              Crafting <br className="d-sm-none" />
              Unforgettable <br className="d-sm-none" />
              <span className={styles.heroWordSlider}>
                <span className={styles.heroWordTrack}>
                  <span>Events</span>
                  <span>Weddings</span>
                  <span>Celebrations</span>
                  <span>Events</span>
                </span>
              </span>
            </h1>

            <p className={styles.heroSubtitle}>
              From royal palace weddings and iconic luxury venues to bespoke
              corporate galas and world-class hospitality, discover everything
              you need to orchestrate timeless celebrations—all in one place.
            </p>

            <div className={styles.heroActions}>
              <HomeHeroPopup />
              <a href="#destinations" className={styles.heroBtnSecondary}>
                Explore Destinations
              </a>
            </div>
          </div>

          <HomeHeroSlider />
        </section>

        {/* 2. Fiestro Destination Section (Experiment) */}
        <HomeDestinationsSection />

        {/* 3 & 4. Popular Venues + Top Venues (Custom) */}
        <HomeVenuesSection
          popularCitiesData={pageData.popularVenuesCities}
          topVenuesData={pageData.topVenues}
          initialVenues={initialVenuesRes?.items || []}
        />

        {/* 5. Comprehensive Wedding & Event Planning Services (Custom) */}
        <HomeServicesSection />

        {/* 6. Milestones & Statistics (Custom) */}
        <HomeStatsSection title={pageData.stats.title} stats={pageData.stats.stats} />

        {/* 7. Types Of Wedding (Duplicated) */}
        <HomeWeddingTypesSection data={pageData.typesOfWedding} />

        {/* Featured On Section (Redesigned) */}
        {pageData.featuredOn && pageData.featuredOn.platforms && pageData.featuredOn.platforms.length > 0 && (
          <HomeFeaturedSection
            title={pageData.featuredOn.title}
            platforms={pageData.featuredOn.platforms}
          />
        )}
        {/* 8. Real Weddings (4-Column) */}
        <HomeRealWeddingsSection
          title={pageData.realWeddings.title}
          description={(pageData.realWeddings as any).description || (pageData.realWeddings as any).subtitle}
          weddings={[
            ...(pageData.realWeddings.weddings || []),
            {
              title: "Aarav & Meera",
              couple_name: "Aarav & Meera",
              venue: "Umaid Bhawan Palace, Jodhpur",
              description:
                "A royal celebration under the desert stars, blending timeless Marwari traditions with modern luxury and heartfelt moments.",
              image:
                "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80",
            } as any,
          ]}
        />

        {/* 9. Reviews That Speak Our Work */}
        <ReviewsSection data={pageData.reviews} />

        {/* 10. Frequently Asked Questions (3 Left / 3 Right) */}
        <HomeFaqSection data={pageData.faqs} />

        {/* 11. Popular Searches */}
        <PopularSearchesSection data={pageData.popularSearches} />

        {/* 12. Brand Story / SEO Footer Content */}
        <BrandStorySection data={pageData.seoFooter} />
      </main>
    </div>
  );
}