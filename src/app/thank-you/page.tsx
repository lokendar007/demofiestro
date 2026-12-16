import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageJsonLd from "@/components/seo/PageJsonLd";

export const metadata: Metadata = {
  title: "Thank You | Fiestro Events",
  description:
    "Thank you for reaching out to Fiestro Events. We have received your enquiry and are excited to learn more about your celebration.",
};

function DashedDivider() {
  return (
    <div
      className="mx-auto my-4 my-md-5 w-100"
      style={{
        maxWidth: "1064px",
        height: "1.5px",
        minHeight: "1.5px",
        backgroundImage:
          "linear-gradient(90deg, #FFFFFF 0%, rgba(255, 255, 255, 0) 10%, rgba(255, 255, 255, 0) 90%, #FFFFFF 100%), repeating-linear-gradient(90deg, #9B9B9B 0px, #9B9B9B 11px, transparent 11px, transparent 22px)",
      }}
      aria-hidden="true"
    />
  );
}

export default function ThankYouPage() {
  const steps = [
    {
      icon: "/enquiry-received.svg",
      title: "Enquiry received",
      description: "Your details are safely with our planning team.",
    },
    {
      icon: "/lets-connect.svg",
      title: "Let's connect",
      description:
        "Our team will reach out to understand your vision and requirements.",
    },
    {
      icon: "/start-planning.svg",
      title: "Start planning",
      description:
        "Together, we'll explore the possibilities for your special day.",
    },
  ];

  return (
    <div className="thank-you-wrapper">
      <PageJsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Thank You | Fiestro Events",
          "url": "https://www.fiestroevents.com/thank-you",
        }}
      />
      {/* Top-Right Decorative Floral Pattern */}
      <div className="thank-you-pattern-top" aria-hidden="true">
        <Image
          src="/right-top.png"
          alt=""
          width={356}
          height={392}
          priority
          className="w-100 h-auto object-fit-contain d-block"
        />
      </div>

      {/* Bottom-Left Decorative Floral Pattern */}
      <div className="thank-you-pattern-bottom" aria-hidden="true">
        <Image
          src="/left-bottom.png"
          alt=""
          width={362}
          height={392}
          priority
          className="w-100 h-auto object-fit-contain d-block"
        />
      </div>

      {/* Main Centered Content */}
      <main
        className="container position-relative py-5 my-auto text-center"
        style={{ zIndex: 1, maxWidth: "1120px" }}
      >
        {/* Main Title (36px Futura LT Regular #232323) */}
        <h1
          className="thank-you-title mb-3 text-center"
          style={{
            fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
            fontSize: "36px",
            fontWeight: 400,
            color: "#232323",
            lineHeight: 1.2,
            letterSpacing: "0%",
          }}
        >
          Thank You for Reaching Out to Us!
        </h1>

        {/* Subtitle (20px Jost Regular #474747) */}
        <p
          className="thank-you-subtitle mx-auto mb-2 text-center"
          style={{
            fontFamily: "var(--font-jost), Jost, sans-serif",
            fontSize: "20px",
            fontWeight: 400,
            color: "#474747",
            lineHeight: 1.4,
            maxWidth: "920px",
            letterSpacing: "0%",
          }}
        >
          Thank you for reaching out to Fiestro Events. We&apos;ve received your enquiry
          and are excited to learn more about your celebration.
        </p>

        {/* Exact Figma Dashed Divider 1 (1064px, dashes 11px / gap 11px, linear-gradient fade) */}
        <DashedDivider />

        {/* What Happens Next Section */}
        <section aria-labelledby="what-happens-next-heading">
          {/* Section Heading (24px Futura LT Regular #232323) */}
          <h2
            id="what-happens-next-heading"
            className="mb-4 mb-md-5 text-center"
            style={{
              fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
              fontSize: "24px",
              fontWeight: 400,
              color: "#232323",
              letterSpacing: "0%",
            }}
          >
            What happens next?
          </h2>

          {/* 3 Step Cards */}
          <div className="row justify-content-center g-4 g-lg-5 mb-2">
            {steps.map((step, idx) => (
              <div key={idx} className="col-12 col-md-4 d-flex flex-column align-items-center">
                {/* Step Icon */}
                <div
                  className="mb-3 d-flex align-items-center justify-content-center"
                  style={{ width: "72px", height: "72px" }}
                >
                  <Image
                    src={step.icon}
                    alt={step.title}
                    width={64}
                    height={64}
                    className="object-fit-contain"
                  />
                </div>

                {/* Step Title (20px Futura LT Regular #232323) */}
                <h3
                  className="mb-2 text-center"
                  style={{
                    fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                    fontSize: "20px",
                    fontWeight: 400,
                    color: "#232323",
                    letterSpacing: "0%",
                  }}
                >
                  {step.title}
                </h3>

                {/* Step Description (16px Jost Regular #474747, max-width 271px) */}
                <p
                  className="m-0 text-center"
                  style={{
                    fontFamily: "var(--font-jost), Jost, sans-serif",
                    fontSize: "16px",
                    fontWeight: 400,
                    lineHeight: "22px",
                    color: "#474747",
                    maxWidth: "271px",
                    letterSpacing: "0%",
                  }}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Exact Figma Dashed Divider 2 (1064px, dashes 11px / gap 11px, linear-gradient fade) */}
        <DashedDivider />

        {/* While you wait inspiration (16px Jost Regular #474747) */}
        <p
          className="mx-auto mb-4 text-center"
          style={{
            fontFamily: "var(--font-jost), Jost, sans-serif",
            fontSize: "16px",
            fontWeight: 400,
            color: "#474747",
          }}
        >
          While you wait, discover more inspiration for your celebration.
        </p>

        {/* Action Buttons */}
        <div className="d-flex align-items-center justify-content-center gap-3 flex-wrap">
          <Link
            href="/"
            className="btn rounded-pill px-4 py-2 text-white fw-medium text-decoration-none shadow-sm"
            style={{
              backgroundColor: "#F26633",
              borderColor: "#F26633",
              fontFamily: "var(--font-jost), Jost, sans-serif",
              fontSize: "16px",
              padding: "11px 32px",
              transition: "all 0.25s ease",
            }}
          >
            Explore Our Website
          </Link>
          <Link
            href="/blog"
            className="btn rounded-pill px-4 py-2 fw-medium text-decoration-none"
            style={{
              backgroundColor: "#ffffff",
              color: "#F26633",
              border: "1.5px solid #F26633",
              fontFamily: "var(--font-jost), Jost, sans-serif",
              fontSize: "16px",
              padding: "11px 32px",
              transition: "all 0.25s ease",
            }}
          >
            Read Our Blogs
          </Link>
        </div>
      </main>
    </div>
  );
}
