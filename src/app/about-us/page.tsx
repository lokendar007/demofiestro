import Image from "next/image";
import { Metadata } from "next";
import StatsSection from "@/components/StatsSection";
import FeaturedPlatformsSection from "@/components/FeaturedPlatformsSection";
import { fetchAboutUsPage } from "@/services/pagesService";
import AboutVisionMissionMobileTabs from "@/components/AboutVisionMissionMobileTabs";
import AboutCreatorBio from "@/components/AboutCreatorBio";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAboutUsPage();

  const title = data.seo_title || data.title || "About Us | Fiestro Events";
  const description = data.meta_description || data.hero.description;
  const canonicalUrl = data.canonical_url || "https://fiestroevents.com/about-us";
  const ogImage = data.og_image || "/img/udaipur-forest-img.png";

  return {
    title,
    description,
    keywords: data.focus_keywords && data.focus_keywords.length > 0 ? data.focus_keywords : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: data.og_title || title,
      description: data.og_description || description,
      url: data.og_url || canonicalUrl,
      siteName: "Fiestro Events",
      type: (data.og_type as any) || "website",
      images: ogImage
        ? [
          {
            url: ogImage,
            width: 1200,
            height: 630,
            alt: title,
          },
        ]
        : [],
    },
    twitter: {
      card: (data.twitter_card_type as any) || "summary_large_image",
      title: data.twitter_title || title,
      description: data.twitter_description || description,
      images: data.twitter_image ? [data.twitter_image] : ogImage ? [ogImage] : [],
      creator: data.twitter_creator || "@fiestroevents",
    },
    robots: {
      index: data.sitemap_include ?? true,
      follow: true,
      googleBot: {
        index: data.sitemap_include ?? true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function AboutUsPage() {
  const pageData = await fetchAboutUsPage();
  const { hero, vision, mission, creators, featuredOn, stats, custom_schema } = pageData;

  return (
    <>
      {/* 1. Structured Data / JSON-LD for Search Engine Crawlers */}
      {custom_schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: typeof custom_schema === "string" ? custom_schema : JSON.stringify(custom_schema),
          }}
        />
      )}

      {/* 2. Main Page Content (SSR) */}
      <div className="min-vh-100 d-flex flex-column bg-white py-5 about-us-page">
        <main className="flex-grow-1">
          <div className="container-width-1">
            {/* Section 1: Page Title & Intro Paragraphs */}
            <section className="text-center about-mobile-hero-card" aria-labelledby="about-main-heading">
              <h1 id="about-main-heading" className="about-page-title mb-3">
                {hero.title}
              </h1>
              <h2 className="about-page-tagline mb-3" style={{ whiteSpace: "pre-line" }}>
                {hero.tagline}
              </h2>
              <p className="about-page-desc mx-auto">{hero.description}</p>
            </section>
          </div>
          <div className="container-width top-bottom-space pb-5">
            {/* Section 2: Our Vision & Our Mission */}
            <section className="" aria-label="Our Vision and Mission">
              <AboutVisionMissionMobileTabs vision={vision} mission={mission} />
              <div className="d-none d-md-block">
              {/* Row 1: Our Vision */}
              <div className="row about-vision-mission-row gy-4 gx-lg-5 align-items-center">
                <div className="col-12 col-lg-6 about-content-col">
                  <h2 className="about-section-heading mb-3">{vision.title}</h2>
                  <p className="about-text-content">{vision.description}</p>
                </div>
                <div className="col-12 col-lg-6 about-img-col">
                  <div className="about-img-wrapper">
                    <Image
                      src={vision.image || "/img/udaipur-forest-img.png"}
                      alt={vision.title || "Our Vision"}
                      fill
                      className="about-img img-fluid"
                      priority
                      sizes="(max-width: 991px) 100vw, 600px"
                    />
                  </div>
                </div>
              </div>
              </div>
            </section>
          </div>
          <section className="top-bottom-space pt-3 d-none d-md-block">
            <div className="container-width">
              {/* Row 2: Our Mission */}
              <div className="row about-vision-mission-row gy-4 gx-lg-5 align-items-center">
                <div className="col-12 col-lg-6 order-2 order-lg-1 about-img-col">
                  <div className="about-img-wrapper">
                    <Image
                      src={mission.image || "/img/goa-beach-landscape.png"}
                      alt={mission.title || "Our Mission"}
                      fill
                      className="about-img img-fluid w-100"
                      loading="lazy"
                      sizes="(max-width: 991px) 100vw, 600px"
                    />
                  </div>
                </div>
                <div className="col-12 col-lg-6 order-1 order-lg-2 pr-80 about-content-col">
                  <h2 className="about-section-heading mb-3">{mission.title}</h2>
                  <p className="about-text-content">{mission.description}</p>
                </div>
              </div>
            </div>
          </section>
          <div className="container-width top-bottom-space">
            {/* Section 3: Meet The Creators */}
            <section className="" aria-label="Meet The Creators">
              <h2 className="about-page-title text-center mb-5">{creators.title}</h2>

              <div className="d-flex flex-column gap-5 creators-mobile-row">
                {creators.creators?.map((creator, index) => {
                  const isEven = index % 2 === 0;
                  return (
                    <article key={index} className="creator-card px-4 pt-4 px-md-5 pt-md-5 pb-0">
                      <div className="row align-items-end gy-4">
                        {isEven ? (
                          <>
                            <div className="col-12 col-lg-7 pb-4 pb-md-5">
                              <h3 className="creator-name mb-4">{creator.name}</h3>
                              <h4 className="creator-role mb-2">{creator.role}</h4>
                              <AboutCreatorBio bio={creator.bio} />
                            </div>
                            <div className="col-12 col-lg-5 text-center d-flex align-items-end justify-content-center">
                              <div className="creator-img-wrapper">
                                <Image
                                  src={creator.image || "/img/creators-2.png"}
                                  alt={`${creator.name} - ${creator.role}`}
                                  width={450}
                                  height={450}
                                  className="creator-img img-fluid"
                                  loading="lazy"
                                />
                              </div>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="col-12 col-lg-5 text-center order-2 order-lg-1 d-flex align-items-end justify-content-center">
                              <div className="creator-img-wrapper">
                                <Image
                                  src={creator.image || "/img/creators-1.png"}
                                  alt={`${creator.name} - ${creator.role}`}
                                  width={450}
                                  height={450}
                                  className="creator-img img-fluid"
                                  loading="lazy"
                                />
                              </div>
                            </div>
                            <div className="col-12 col-lg-7 order-1 order-lg-2 pb-4 pb-md-5">
                              <h3 className="creator-name mb-3">{creator.name}</h3>
                              <h4 className="creator-role mb-3">{creator.role}</h4>
                              <AboutCreatorBio bio={creator.bio} />
                            </div>
                          </>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
          <div className="container-width top-bottom-space">
            {/* Section 4: Featured On */}
            <FeaturedPlatformsSection
              title={featuredOn.title}
              platforms={featuredOn.platforms}
            />
          </div>
          {/* Section 5: Years of Creating Extraordinary Experiences */}
          <StatsSection title={stats.title} stats={stats.stats} />
        </main>
      </div>
    </>
  );
}
