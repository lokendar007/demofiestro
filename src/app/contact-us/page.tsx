import Image from "next/image";
import { Metadata } from "next";
import ContactLeadForm from "@/components/contact/ContactLeadForm";
import { fetchContactUsPage } from "@/services/pagesService";

export const revalidate = 60; // ISR cache revalidation every 60 seconds

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchContactUsPage();

  const title = data.seo_title || data.title || "Contact Us | Fiestro Events";
  const description = data.meta_description || data.hero.description;
  const canonicalUrl = data.canonical_url || "https://fiestroevents.com/contact-us";
  const ogImage = data.og_image || "/img/fiestro-logo.svg";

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

export default async function ContactUsPage() {
  const pageData = await fetchContactUsPage();
  const { hero, infoBar, planning, custom_schema } = pageData;

  return (
    <>
      {/* 1. Structured Data / JSON-LD */}
      {custom_schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: typeof custom_schema === "string" ? custom_schema : JSON.stringify(custom_schema),
          }}
        />
      )}

      {/* 2. Main Page Content (SSR) */}
      <div className="min-vh-100 d-flex flex-column bg-white pt-5 contact-us-page">
        <main className="flex-grow-1">
          {/* Section 1: Page Title & Intro */}
          <section className="text-center mb-5 container-width" aria-labelledby="contact-main-heading">
            <h1 id="contact-main-heading" className="gallery-page-title mb-3">
              {hero.title}
            </h1>
            <p className="gallery-page-desc mx-auto mb-0">{hero.description}</p>
          </section>

          {/* Section 2: Contact Info Banner */}
          <section className="contact-banner-section mb-5" aria-label="Contact Information">
            <div className="container-width">
              <div className="row gy-4 gx-lg-5 justify-content-between align-items-center">
                {/* Card 1: Our Office */}
                <div className="col-12 col-md-4">
                  <div className="contact-info-card">
                    <div className="contact-info-icon-wrapper">
                      <Image
                        src={infoBar.office_icon || "/img/contact-icon-1.svg"}
                        alt={infoBar.office_title || "Our Office"}
                        width={100}
                        height={100}
                        className="img-fluid"
                      />
                    </div>
                    <div>
                      <h2 className="contact-info-title">{infoBar.office_title}</h2>
                      <p className="contact-info-text">{infoBar.office_address}</p>
                    </div>
                  </div>
                </div>

                {/* Card 2: Call Us */}
                <div className="col-12 col-md-3 d-flex justify-content-center">
                  <div className="contact-info-card">
                    <div className="contact-info-icon-wrapper">
                      <Image
                        src={infoBar.phone_icon || "/img/contact-icon-2.svg"}
                        alt={infoBar.phone_title || "Call Us"}
                        width={100}
                        height={100}
                        className="img-fluid"
                      />
                    </div>
                    <div>
                      <h2 className="contact-info-title">{infoBar.phone_title}</h2>
                      <p className="contact-info-text">
                        <a
                          href={`tel:${infoBar.phone_number.replace(/[^+\d]/g, "")}`}
                          className="text-decoration-none text-reset fw-medium"
                        >
                          {infoBar.phone_number}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card 3: Mail Us */}
                <div className="col-12 col-md-4 d-flex justify-content-end">
                  <div className="contact-info-card">
                    <div className="contact-info-icon-wrapper">
                      <Image
                        src={infoBar.mail_icon || "/img/contact-icon-3.svg"}
                        alt={infoBar.mail_title || "Mail Us"}
                        width={100}
                        height={100}
                        className="img-fluid"
                      />
                    </div>
                    <div>
                      <h2 className="contact-info-title">{infoBar.mail_title}</h2>
                      <p className="contact-info-text">
                        <a
                          href={`mailto:${infoBar.mail_address}`}
                          className="text-decoration-none text-reset fw-medium"
                        >
                          {infoBar.mail_address}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Let's Start Planning Form & Map Section */}
          <section className="mb-5 pb-lg-5 container-width" aria-label="Event Planning Form and Map">
            <div className="text-center mb-5">
              <h2 className="gallery-page-title mb-3">{planning.planning_title}</h2>
              <p className="gallery-page-desc mx-auto mb-0">{planning.planning_description}</p>
            </div>

            <div className="row gy-4 gx-lg-5 align-items-stretch">
              {/* Left Column: Google Map */}
              <div className="col-12 col-lg-6 d-flex flex-column">
                <div
                  className="contact-map-wrapper position-relative overflow-hidden w-100 flex-grow-1"
                  style={{ height: "440px", minHeight: "440px", borderRadius: "24px" }}
                >
                  <iframe
                    src={planning.map_iframe_url}
                    width="100%"
                    height="100%"
                    style={{ border: 0, width: "100%", height: "100%", minHeight: "440px", borderRadius: "24px" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Fiestro Events Office Location"
                  ></iframe>
                </div>
              </div>

              {/* Right Column: Planning Form Card */}
              <div className="col-12 col-lg-6 d-flex flex-column">
                <ContactLeadForm disclaimer={planning.form_disclaimer} />
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
