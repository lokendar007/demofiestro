"use client";

import { usePathname } from "next/navigation";

export interface GettingToUAESectionProps {
  imagePosition?: "left" | "right";
  title?: string;
  subtitle?: string;
  contentTitle?: string;
  contentDesc?: string;
  imageSrc?: string;
  badge_image?: string;
  badgeImage?: string;
  image?: string;
  usePl80?: boolean;
}

function getSafeImageUrl(src?: string): string {
  if (!src || typeof src !== "string") return "/img/travel-guide-uae.png";
  const trimmed = src.trim();
  if (!trimmed) return "/img/travel-guide-uae.png";
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:")
  ) {
    try {
      return encodeURI(decodeURI(trimmed));
    } catch {
      return trimmed.replace(/ /g, "%20");
    }
  }
  return "/img/travel-guide-uae.png";
}

export default function GettingToUAESection({
  imagePosition = "left",
  title = "Getting to the United Arab Emirates",
  subtitle = "Traveling to the United Arab Emirates is simple and convenient, thanks to its world-class aviation network and modern infrastructure. With multiple international airports, excellent airline connectivity, and premium transportation services, your wedding guests can enjoy a smooth and comfortable journey from arrival to the celebration.",
  contentTitle = "Travel Guide to UAE",
  contentDesc = "Dubai is one of the world's most prestigious destination wedding locations, renowned for its unmatched luxury, iconic skyline, and exceptional hospitality. Whether you envision a romantic beachfront ceremony, a glamorous celebration in a five-star resort, or an elegant reception overlooking the city's breathtaking skyline, Dubai offers venues for every wedding style. With year-round sunshine, world-class hotels, seamless international connectivity, and premium wedding services, couples and guests enjoy a flawless celebration from start to finish. From luxurious accommodations and gourmet dining to unforgettable experiences and stunning photography locations, Dubai transforms your wedding into an extraordinary celebration and a memorable travel experience for everyone.",
  imageSrc,
  badge_image,
  badgeImage,
  image,
  usePl80: propUsePl80,
}: GettingToUAESectionProps) {
  const pathname = usePathname();
  const rawImage = imageSrc || badge_image || badgeImage || image;
  const safeImageSrc = getSafeImageUrl(rawImage);

  const usePl80 =
    propUsePl80 ??
    (pathname?.includes("destination-wedding-in-brazil") ||
      pathname?.includes("destination-wedding-in-indonesia") ||
      pathname?.includes("destination-wedding-in-vietnam") ||
      pathname?.includes("destination-wedding-planner-in-algeria") ||
      pathname?.includes("destination-wedding-in-maldives") ||
      pathname?.includes("destination-wedding-planner-in-maldives") ||
      pathname?.includes("destination-wedding-planner-in-afghanistan") ||
      pathname?.includes("destination-wedding-in-afghanistan"));
  const isImageRight = imagePosition === "right";

  return (
    <section className="top-bottom-space getting-to-uae-section">
      <div className="container-width-1">
        {/* Top Header */}
        <div className="text-center mb-4 mb-lg-5">
          <h2 className="getting-uae-title">{title}</h2>
          <p className="getting-uae-subtitle mx-auto">{subtitle}</p>
        </div>

        {/* 2-Column Row with responsive mobile ordering (Content first, Image after content) */}
        <div className="row align-items-center gy-4 gx-lg-5">
          {/* Travel Guide Content Column */}
          <div
            className={`col-12 col-lg-6 order-1 ${isImageRight ? "order-lg-1" : "order-lg-2"
              } ${usePl80 ? "pl-80" : "pr-80"}`}
          >
            <h3 className="getting-uae-content-title mb-3">{contentTitle}</h3>
            <p className="getting-uae-content-desc mb-0">{contentDesc}</p>
          </div>

          {/* Image Column */}
          <div
            className={`col-12 col-lg-6 text-center order-2 ${isImageRight ? "order-lg-2" : "order-lg-1"
              }`}
          >
            <div className="getting-uae-img-wrapper">
              <img
                src={safeImageSrc}
                alt={contentTitle || "Travel Guide"}
                width={560}
                height={460}
                className="getting-uae-img img-fluid"
                loading="eager"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.endsWith("/img/travel-guide-uae.png")) {
                    target.src = "/img/travel-guide-uae.png";
                  }
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
