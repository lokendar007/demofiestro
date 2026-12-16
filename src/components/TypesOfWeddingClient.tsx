"use client";
import { openPlanEventModal } from "@/components/PlanMyEventModal";
import PageJsonLd from "@/components/seo/PageJsonLd";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef, useMemo } from "react";
import {
  fetchTypesOfWeddingPage,
  TypesOfWeddingPageData,
  DEFAULT_TYPES_OF_WEDDING_DATA,
} from "@/services/pagesService";
import { fetchPublicVenues, Venue } from "@/services/venuesService";
import EventPlanningContactSection from "@/components/EventPlanningContactSection";
import WhyChooseRoyalPalaceSection from "@/components/WhyChooseRoyalPalaceSection";
import ExploreRoyalDestinationsSection from "@/components/ExploreRoyalDestinationsSection";
import RoyalServicesSection from "@/components/RoyalServicesSection";
import WeddingTypesSection from "@/components/WeddingTypesSection";
import PartnerLogosSection from "@/components/PartnerLogosSection";
import FaqSection from "@/components/FaqSection";

export interface TypesOfWeddingClientProps {
  initialData?: TypesOfWeddingPageData;
  slug?: string;
}

interface VenueDisplayItem {
  name: string;
  city: string;
  image: string;
  rating: number;
  rooms: string;
  capacity: string;
  slug: string;
}

export default function TypesOfWeddingClient({
  initialData,
  slug = "types-of-wedding",
}: TypesOfWeddingClientProps) {
  const [pageData, setPageData] = useState<TypesOfWeddingPageData>(
    initialData || DEFAULT_TYPES_OF_WEDDING_DATA
  );
  const [liveVenues, setLiveVenues] = useState<Venue[]>([]);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [popularVenuesIdx, setPopularVenuesIdx] = useState(0);
  const popularVenuesScrollRef = useRef<HTMLDivElement | null>(null);

  const handlePopularVenuesScrollLeft = () => {
    if (popularVenuesScrollRef.current) {
      const container = popularVenuesScrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      const scrollAmount = card ? card.offsetWidth + 16 : 300;
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    }
  };

  const handlePopularVenuesScrollRight = () => {
    if (popularVenuesScrollRef.current) {
      const container = popularVenuesScrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      const scrollAmount = card ? card.offsetWidth + 16 : 300;
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const handlePopularVenuesScroll = () => {
    if (popularVenuesScrollRef.current) {
      const container = popularVenuesScrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      const cardWidth = card ? card.offsetWidth + 16 : 300;
      const newIdx = Math.round(container.scrollLeft / cardWidth);
      setPopularVenuesIdx(newIdx);
    }
  };




  const [realWeddingsIdx, setRealWeddingsIdx] = useState(0);
  const realWeddingsScrollRef = useRef<HTMLDivElement | null>(null);

  const handleRealWeddingsScroll = () => {
    if (realWeddingsScrollRef.current) {
      const container = realWeddingsScrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      if (card) {
        const gap = 24;
        const step = card.offsetWidth + gap;
        const newIdx = Math.round(container.scrollLeft / step);
        setRealWeddingsIdx(Math.max(0, newIdx));
      }
    }
  };

  const handleSlideRealWeddings = (direction: "next" | "prev") => {
    if (realWeddingsScrollRef.current) {
      const container = realWeddingsScrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      if (card) {
        const gap = 24;
        const step = card.offsetWidth + gap;
        const currentScroll = container.scrollLeft;
        const target = direction === "next" ? currentScroll + step : currentScroll - step;
        container.scrollTo({ left: target, behavior: "smooth" });
      }
    }
  };

  const handleScrollToRealWedding = (dotIdx: number) => {
    if (realWeddingsScrollRef.current) {
      const container = realWeddingsScrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      if (card) {
        const gap = 24;
        const step = card.offsetWidth + gap;
        container.scrollTo({ left: step * dotIdx, behavior: "smooth" });
      }
      setRealWeddingsIdx(dotIdx);
    }
  };

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      if (!initialData || (slug && initialData.slug !== slug)) {
        try {
          const data = await fetchTypesOfWeddingPage(slug || "types-of-wedding");
          if (isMounted && data) {
            setPageData(data);
          }
        } catch (err) {
          console.warn("Failed to load Types of Wedding CMS data:", err);
        }
      }

      try {
        const venuesRes = await fetchPublicVenues({ limit: 100 });
        if (isMounted && venuesRes && Array.isArray(venuesRes.items)) {
          setLiveVenues(venuesRes.items);
        }
      } catch (err) {
        console.warn("Failed to load live venues for service page:", err);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, [slug, initialData]);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const defaultVenueCards: VenueDisplayItem[] = useMemo(
    () => [
      {
        name: "Rambagh Palace, Jaipur",
        city: "Jaipur, Rajasthan",
        image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/14/f1ab00aa-b1c5-4d46-b3d0-e08288ab242e-f685ba55fa4ee8d4f264c6892373b4cfb2eb77e7-5134x2720.webp",
        rating: 4.8,
        rooms: "100+",
        capacity: "500+",
        slug: "rambagh-palace-jaipur",
      },
      {
        name: "Fairmont Udaipur Palace",
        city: "Udaipur, Rajasthan",
        image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/52/95491829-2e90-4cba-a2d2-5a5b84a8d4bb-unnamed.webp",
        rating: 4.8,
        rooms: "100+",
        capacity: "500+",
        slug: "fairmont-udaipur-palace",
      },
      {
        name: "Taj Amer Jaipur",
        city: "Jaipur, Rajasthan",
        image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/17/d2785eac-c1b5-4e85-83a2-45fb9d977ca2-c34a9905aacbf175aac73f6f41fbe31f84ee7ced-1560x1087.webp",
        rating: 4.8,
        rooms: "100+",
        capacity: "500+",
        slug: "taj-amer-jaipur",
      },
      {
        name: "Le Amour Inn",
        city: "Jaipur, Rajasthan",
        image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/venues/2deedbc0-1.jpg",
        rating: 4.8,
        rooms: "100+",
        capacity: "500+",
        slug: "le-amour-inn",
      },
    ],
    []
  );

  const venuesToDisplay: VenueDisplayItem[] = useMemo(() => {
    // 1. Check if venues or items were explicitly added in the CMS admin panel
    const cmsVenues = pageData.popularVenues?.venues || (pageData.popularVenues as any)?.items;
    if (Array.isArray(cmsVenues) && cmsVenues.length > 0) {
      const parsed = cmsVenues
        .map((v: any) => {
          if (!v) return null;

          // If v is just an ID or object with ID but no name
          const idCandidate = typeof v === "object" ? (v.id || v.venue_id) : v;
          if (idCandidate && !v.name && !v.title) {
            const matched = liveVenues.find(
              (lv) => String(lv.id) === String(idCandidate) || lv.slug === String(idCandidate)
            );
            if (matched) {
              return {
                name: matched.name,
                city: `${matched.city}, ${matched.state}`,
                image: matched.hero_image || "/img/wedding-card-venue.png",
                rating: matched.rating || 4.8,
                rooms: matched.rooms_count || "100+",
                capacity: matched.capacity_text || `${matched.max_capacity}`,
                slug: matched.slug,
              };
            }
          }

          const name = v.name || v.title || v.venue_name;
          if (!name) return null;

          let rooms = v.rooms || v.rooms_count || "";
          let capacity = v.capacity || v.capacity_text || "";
          if (typeof v.description === "string") {
            const desc = v.description;
            const roomMatch = desc.match(/Room[s]?\s*(?:Available)?[:\s]+([0-9+]+)/i);
            if (roomMatch && !rooms) rooms = roomMatch[1];
            const capMatch = desc.match(/Capacity[:\s]+([0-9+]+)/i);
            if (capMatch && !capacity) capacity = capMatch[1];
          }

          let venueSlug = v.slug || "";
          if (!venueSlug && v.linkUrl) {
            venueSlug = v.linkUrl.replace(/^\/venues\//, "").replace(/^\/+/, "");
          } else if (!venueSlug && v.link) {
            venueSlug = v.link.replace(/^\/venues\//, "").replace(/^\/+/, "");
          } else if (!venueSlug && name) {
            venueSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
          }

          return {
            name,
            city: v.city ? (v.state ? `${v.city}, ${v.state}` : v.city) : (v.location || "Jaipur, Rajasthan"),
            image: v.image || v.hero_image || v.cover_image || v.img || "/img/wedding-card-venue.png",
            rating: typeof v.rating === "number" ? v.rating : !isNaN(Number(v.rating)) && Number(v.rating) > 0 ? Number(v.rating) : 4.8,
            rooms: rooms || "100+",
            capacity: capacity || "500+",
            slug: venueSlug,
          };
        })
        .filter((item): item is VenueDisplayItem => Boolean(item));

      if (parsed.length > 0) {
        return parsed;
      }
    }

    // 2. Check if venue_ids were specified in the CMS
    const cmsVenueIds = pageData.popularVenues?.venue_ids;
    if (Array.isArray(cmsVenueIds) && cmsVenueIds.length > 0 && liveVenues.length > 0) {
      const matched = cmsVenueIds
        .map((id) =>
          liveVenues.find(
            (lv) => String(lv.id) === String(id) || lv.slug === String(id)
          )
        )
        .filter((item): item is NonNullable<typeof item> => Boolean(item))
        .map((lv: any) => ({
          name: lv.name,
          city: `${lv.city}, ${lv.state}`,
          image: lv.hero_image || "/img/wedding-card-venue.png",
          rating: lv.rating || 4.8,
          rooms: lv.rooms_count || "100+",
          capacity: lv.capacity_text || `${lv.max_capacity}`,
          slug: lv.slug,
        }));

      if (matched.length > 0) {
        return matched;
      }
    }

    // 3. Default to the exact listed template venues selected in admin
    return defaultVenueCards;
  }, [pageData.popularVenues, liveVenues, defaultVenueCards]);

  const defaultDestinationsList = [
    {
      title: "Jaipur, Rajasthan",
      image: "/img/dest-jaipur-clean.jpg",
      link: "/destination-wedding-planner-in-jaipur",
    },
    {
      title: "Udaipur, Rajasthan",
      image: "/img/dest-udaipur-clean.jpg",
      link: "/destination-wedding-planner-in-udaipur",
    },
    {
      title: "Pushkar, Rajasthan",
      image: "/img/dest-pushkar-clean.jpg",
      link: "/venues?city=Pushkar",
    },
    {
      title: "Jaisalmer Rajasthan",
      image: "/img/dest-jaisalmer-clean.jpg",
      link: "/destination-wedding-planner-in-jaisalmer",
    },
  ];

  const destinationsFromAdmin = pageData.destinations?.destinations;
  const destinationsToDisplay = Array.isArray(destinationsFromAdmin)
    ? destinationsFromAdmin
        .filter((d) => d && (d.title?.trim() || d.image?.trim()))
        .map((d) => ({
          title: d.title?.trim() || "",
          image: d.image?.trim() || "/img/dest-jaipur-clean.jpg",
          link: (d as any).pageUrl?.trim() || (d as any).linkUrl?.trim() || (d as any).link?.trim() || "/venues",
          description: d.description,
        }))
    : [];

  return (
    <div className="bg-white text-slate-800" style={{ fontFamily: "var(--font-jost), Jost, sans-serif" }}>
      {pageData.custom_schema && <PageJsonLd schema={pageData.custom_schema} />}
      {/* 
        =========================================================
        SECTION 1: HERO HEADER SECTION
        =========================================================
      */}
      <section className="top-bottom-space text-center ">
        <div className="container-width">
          <h1
            className="mb-3 fs-24"
            style={{
              fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
              fontSize: "42px",
              fontWeight: 400,
              color: "#232323",
              lineHeight: "1.2",
            }}
          >
            {pageData.hero.title}
          </h1>
          <p
            className="mb-4 mx-auto text-slate-600"
            style={{
              lineHeight: "24px",
              maxWidth: "760px",
            }}
          >
            {pageData.hero.subtitle}
          </p>
          <div>
            {(() => {
              const rawLink = pageData.hero.cta_btn_link || "";
              const hasValidUrl =
                Boolean(rawLink) &&
                typeof rawLink === "string" &&
                rawLink.trim() !== "" &&
                rawLink.trim() !== "#" &&
                !rawLink.trim().startsWith("#inquiry") &&
                !rawLink.trim().startsWith("#contact");

              const btnStyle = {
                background: "linear-gradient(90deg, #FF875C 0%, #EB531C 100%)",
                border: "2px solid #FF672F",
                borderRadius: "50px",
                boxShadow: "0px 2px 24px rgba(235, 83, 28, 0.25)",
                fontSize: "16px",
                height: "46px",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              };

              return hasValidUrl ? (
                <a
                  href={rawLink}
                  className="btn text-white text-decoration-none shadow-sm px-5 py-2 fw-medium"
                  style={btnStyle}
                >
                  {pageData.hero.cta_btn_text || "Plan My Wedding"}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openPlanEventModal()}
                  data-open-plan-modal="true"
                  className="btn text-white text-decoration-none shadow-sm px-5 py-2 fw-medium"
                  style={btnStyle}
                >
                  {pageData.hero.cta_btn_text || "Plan My Wedding"}
                </button>
              );
            })()}
          </div>
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 2: WHY CHOOSE A ROYAL PALACE WEDDING?
        =========================================================
      */}
      <WhyChooseRoyalPalaceSection
        title={pageData.whyChoose.title}
        subtitle={pageData.whyChoose.description}
        features={pageData.whyChoose.features}
      />

      {/* 
        =========================================================
        SECTION 3: POPULAR WEDDING VENUES
        =========================================================
      */}
      <section className="top-bottom-space">
        <div className="container-width">
          <div className="text-center mb-4" style={{ maxWidth: "860px", margin: "0 auto" }}>
            <h2
              className="mb-3"
              style={{
                fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                fontSize: "36px",
                fontWeight: 400,
                color: "#232323",
              }}
            >
              {pageData.popularVenues?.title || "Featured Royal Palace Venues"}
            </h2>
            <p
              className="text-slate-600 mb-4"
              style={{ fontSize: "14px", lineHeight: "22px" }}
            >
              {pageData.popularVenues.subtitle}
            </p>
          </div>

          {/* Desktop Cards Grid (>= 768px) - Matching Reference Design */}
          <div className="d-none d-md-flex row g-3">
            {venuesToDisplay.map((venue, idx) => (
              <div key={idx} className="col-12 col-sm-6 col-lg-3">
                <div
                  className="popular-mobile-venue-card h-100 d-flex flex-column"
                  style={{
                    borderRadius: "24px",
                    border: "1px solid #ECECEC",
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
                    background: "#ffffff",
                    padding: "0",
                    overflow: "hidden",
                  }}
                >
                  <div
                    className="venue-detail-img-wrapper position-relative overflow-hidden w-100"
                    style={{
                      height: "205px",
                      borderRadius: "24px",
                    }}
                  >
                    <Image src={venue.image} alt={venue.name} fill unoptimized sizes="(max-width: 991px) 50vw, 25vw" style={{ objectFit: "cover" }} onError={(e) => { (e.currentTarget as any).src = "/img/fiestro-destination-5.png"; }} />
                  </div>

                  <div
                    className="venue-card-body d-flex flex-column flex-grow-1"
                    style={{ padding: "16px 18px 18px 18px" }}
                  >
                    <h4 className="venue-detail-name text-truncate"
                      style={{
                        fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                        fontSize: "18px",
                        fontWeight: 500,
                        color: "#232323",
                        marginTop: "0",
                        marginBottom: "8px",
                      }}
                      title={venue.name}
                    ><Link href={`/venues/${venue.slug}`} className="text-reset text-decoration-none">{venue.name}</Link></h4>

                    <div className="d-flex align-items-center gap-1 mb-3">
                      {[...Array(5)].map((_, sIdx) => (
                        <i
                          key={sIdx}
                          className={`bi bi-star-fill ${sIdx < 4 ? "text-warning" : "text-muted opacity-25"}`}
                          style={{ fontSize: "14px" }}
                        ></i>
                      ))}
                      <span
                        className="badge rounded-pill ms-2 text-white"
                        style={{
                          backgroundColor: "#48BB78",
                          fontSize: "12px",
                          padding: "3px 9px",
                          fontWeight: 700,
                        }}
                      >
                        {Number(venue.rating || 4).toFixed(1)}
                      </span>
                    </div>

                    <div className="d-flex align-items-center mb-4">
                      <div className="d-flex align-items-start gap-2 flex-grow-1">
                        <span className="text-dark d-flex align-items-center" style={{ marginTop: "1px", flexShrink: 0 }}>
                          <img
                            src="/Rooms.svg"
                            alt="Rooms"
                            width={22}
                            height={22}
                            style={{ display: "inline-block", verticalAlign: "middle" }}
                          />
                        </span>
                        <div className="d-flex flex-column">
                          <span style={{ fontSize: "11px", color: "#6B7280", lineHeight: "1.2", marginBottom: "2px" }}>Room Available</span>
                          <span style={{ fontSize: "16px", fontWeight: 700, color: "#111827", lineHeight: "1.2" }}>{venue.rooms}</span>
                        </div>
                      </div>
                      <div style={{ width: "1px", height: "30px", backgroundColor: "#E5E7EB", margin: "0 10px" }}></div>
                      <div className="d-flex align-items-start gap-2 flex-grow-1">
                        <span className="text-dark d-flex align-items-center" style={{ marginTop: "1px", flexShrink: 0 }}>
                          <img
                            src="/capacity-icon.svg"
                            alt="Capacity"
                            width={22}
                            height={22}
                            style={{ display: "inline-block", verticalAlign: "middle" }}
                          />
                        </span>
                        <div className="d-flex flex-column">
                          <span style={{ fontSize: "11px", color: "#6B7280", lineHeight: "1.2", marginBottom: "2px" }}>Capacity</span>
                          <span style={{ fontSize: "16px", fontWeight: 700, color: "#111827", lineHeight: "1.2" }}>{venue.capacity}</span>
                        </div>
                      </div>
                    </div>

                    <Link
                      href={`/venues/${venue.slug}`}
                      className="venue-explore-btn text-decoration-none mt-auto"
                      style={{
                        background: "linear-gradient(135deg, #FF6F3D 0%, #F05A28 100%)",
                        borderRadius: "14px",
                        fontSize: "14px",
                        fontWeight: 500,
                        padding: "12px 0",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        color: "#ffffff",
                        boxShadow: "0 4px 14px rgba(240, 90, 40, 0.25)",
                        transition: "all 0.25s ease",
                      }}
                    >
                      Explore Venue &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile View: Horizontal Slider matching Reference Design (< 768px) */}
          <div className="d-block d-md-none">
            <div
              ref={popularVenuesScrollRef}
              onScroll={handlePopularVenuesScroll}
              className="popular-venues-mobile-slider"
            >
              {venuesToDisplay.map((venue, idx) => (
                <div key={idx} className="popular-venue-card-col">
                  <div
                    className="popular-mobile-venue-card h-100 d-flex flex-column"
                    style={{
                      borderRadius: "24px",
                      border: "1px solid #ECECEC",
                      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
                      background: "#ffffff",
                      padding: "0",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      className="venue-detail-img-wrapper position-relative overflow-hidden w-100"
                      style={{
                        height: "205px",
                        borderRadius: "24px",
                      }}
                    >
                      <Image src={venue.image} alt={venue.name} fill unoptimized sizes="(max-width: 575px) 85vw, 320px" style={{ objectFit: "cover" }} onError={(e) => { (e.currentTarget as any).src = "/img/fiestro-destination-5.png"; }} />
                    </div>

                    <div
                      className="venue-card-body d-flex flex-column flex-grow-1"
                      style={{ padding: "16px 18px 18px 18px" }}
                    >
                      <h4 className="venue-detail-name text-truncate"
                        style={{
                          fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                          fontSize: "18px",
                          fontWeight: 500,
                          color: "#232323",
                          marginTop: "0",
                          marginBottom: "8px",
                        }}
                      ><Link href={`/venues/${venue.slug}`} className="text-reset text-decoration-none">{venue.name}</Link></h4>

                      <div className="d-flex align-items-center gap-1 mb-3">
                        {[...Array(5)].map((_, sIdx) => (
                          <i
                            key={sIdx}
                            className={`bi bi-star-fill ${sIdx < 4 ? "text-warning" : "text-muted opacity-25"}`}
                            style={{ fontSize: "14px" }}
                          ></i>
                        ))}
                        <span
                          className="badge rounded-pill ms-2 text-white"
                          style={{
                            backgroundColor: "#48BB78",
                            fontSize: "12px",
                            padding: "3px 9px",
                            fontWeight: 700,
                          }}
                        >
                          {Number(venue.rating || 4).toFixed(1)}
                        </span>
                      </div>

                      <div className="d-flex align-items-center mb-4">
                        <div className="d-flex align-items-start gap-2 flex-grow-1">
                          <span className="text-dark d-flex align-items-center" style={{ marginTop: "1px", flexShrink: 0 }}>
                            <img
                              src="/Rooms.svg"
                              alt="Rooms"
                              width={22}
                              height={22}
                              style={{ display: "inline-block", verticalAlign: "middle" }}
                            />
                          </span>
                          <div className="d-flex flex-column">
                            <span style={{ fontSize: "11px", color: "#6B7280", lineHeight: "1.2", marginBottom: "2px" }}>Room Available</span>
                            <span style={{ fontSize: "16px", fontWeight: 700, color: "#111827", lineHeight: "1.2" }}>{venue.rooms}</span>
                          </div>
                        </div>
                        <div style={{ width: "1px", height: "30px", backgroundColor: "#E5E7EB", margin: "0 10px" }}></div>
                        <div className="d-flex align-items-start gap-2 flex-grow-1">
                          <span className="text-dark d-flex align-items-center" style={{ marginTop: "1px", flexShrink: 0 }}>
                            <img
                              src="/capacity-icon.svg"
                              alt="Capacity"
                              width={22}
                              height={22}
                              style={{ display: "inline-block", verticalAlign: "middle" }}
                            />
                          </span>
                          <div className="d-flex flex-column">
                            <span style={{ fontSize: "11px", color: "#6B7280", lineHeight: "1.2", marginBottom: "2px" }}>Capacity</span>
                            <span style={{ fontSize: "16px", fontWeight: 700, color: "#111827", lineHeight: "1.2" }}>{venue.capacity}</span>
                          </div>
                        </div>
                      </div>

                      <Link
                        href={`/venues/${venue.slug}`}
                        className="venue-explore-btn text-decoration-none mt-auto"
                        style={{
                          background: "linear-gradient(135deg, #FF6F3D 0%, #F05A28 100%)",
                          borderRadius: "14px",
                          fontSize: "14px",
                          fontWeight: 500,
                          padding: "12px 0",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "8px",
                          color: "#ffffff",
                          boxShadow: "0 4px 14px rgba(240, 90, 40, 0.25)",
                        }}
                      >
                        Explore Venue &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Dots (Matching Image 2 - only dots, no arrows) */}
            <div className="d-flex justify-content-center align-items-center gap-2 mt-4 pt-1">
              {venuesToDisplay.slice(0, 3).map((_, dotIdx) => (
                <span
                  key={dotIdx}
                  onClick={() => {
                    if (popularVenuesScrollRef.current) {
                      const container = popularVenuesScrollRef.current;
                      const card = container.children[dotIdx] as HTMLElement;
                      if (card) {
                        container.scrollTo({ left: card.offsetLeft - 12, behavior: "smooth" });
                      }
                    }
                    setPopularVenuesIdx(dotIdx);
                  }}
                  style={{
                    width: popularVenuesIdx === dotIdx ? "32px" : "8px",
                    height: "8px",
                    borderRadius: "50px",
                    backgroundColor: popularVenuesIdx === dotIdx ? "#FF703D" : "#E5E7EB",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                    display: "inline-block",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 4: EXPLORE ROYAL WEDDING DESTINATIONS
        =========================================================
      */}
      {destinationsToDisplay.length > 0 && (
        <ExploreRoyalDestinationsSection
          title={pageData.destinations?.title || "Explore Royal Wedding Destinations"}
          destinations={destinationsToDisplay}
        />
      )}


      {/* 
        =========================================================
        SECTION 5: OUR ROYAL WEDDING SERVICES
        =========================================================
      */}
      {pageData.services?.services && pageData.services.services.length > 0 && (
        <RoyalServicesSection
          title={pageData.services.title || "Our Royal Wedding Services"}
          services={pageData.services.services}
        />
      )}

      {/* 
        =========================================================
        SECTION 6: TYPES OF WEDDING WE PLAN IN ROYAL THEME
        =========================================================
      */}
      <WeddingTypesSection
        data={{
          title: pageData.themes?.title || "Types of Wedding We Plan In Royal Theme",
          description:
            pageData.themes?.subtitle ||
            "From timeless heritage celebrations to contemporary palace weddings, explore our carefully curated royal wedding themes designed to match your vision, personality, and dream destination.",
          wedding_types:
            pageData.themes?.themes && pageData.themes.themes.length > 0
              ? pageData.themes.themes.map((t) => ({
                  title: t.title,
                  description: t.description || "",
                  image: t.image,
                  linkUrl: (t as any).pageUrl?.trim() || (t as any).linkUrl?.trim() || t.link?.trim() || "/types-of-wedding",
                }))
              : undefined,
        }}
      />

      {/* 
        =========================================================
        SECTION 7: REAL WEDDINGS (Slider: Show 3 on desktop, rest in slider, slide 1 by 1)
        =========================================================
      */}
      <section className="top-bottom-space">
        <style>{`
          .real-wedding-slide-item {
            flex: 0 0 calc((100% - 48px) / 3);
            min-width: calc((100% - 48px) / 3);
            max-width: calc((100% - 48px) / 3);
          }
          @media (max-width: 991px) {
            .real-wedding-slide-item {
              flex: 0 0 calc((100% - 24px) / 2);
              min-width: calc((100% - 24px) / 2);
              max-width: calc((100% - 24px) / 2);
            }
          }
          @media (max-width: 575px) {
            .real-wedding-slide-item {
              flex: 0 0 100%;
              min-width: 100%;
              max-width: 100%;
            }
          }
        `}</style>
        <div className="container-width">
          <h2
            className="text-center mb-4 mb-md-5"
            style={{
              fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
              fontSize: "clamp(28px, 5vw, 36px)",
              fontWeight: 400,
              color: "#232323",
            }}
          >
            {pageData.realWeddings.title}
          </h2>

          {/* Horizontal Slider: Shows 3 cards on desktop, rest in slider */}
          {(() => {
            const weddingsList =
              pageData.realWeddings?.weddings && pageData.realWeddings.weddings.length > 0
                ? pageData.realWeddings.weddings
                : DEFAULT_TYPES_OF_WEDDING_DATA.realWeddings.weddings;
            const total = weddingsList.length;
            const desktopDots = Math.max(0, total - 2);
            const tabletDots = Math.max(0, total - 1);
            const mobileDots = total;

            return (
              <>
                <div
                  ref={realWeddingsScrollRef}
                  onScroll={handleRealWeddingsScroll}
                  className="d-flex overflow-x-auto pb-2 flex-nowrap"
                  style={{
                    scrollBehavior: "smooth",
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                    gap: "24px",
                    WebkitOverflowScrolling: "touch",
                    padding: "4px 2px 16px 2px",
                  }}
                >
                  {weddingsList.map((item, idx) => {
                    const cardImage = item.image || "/img/wedding-gallery-1.png";
                    const avatarImage = item.avatar || cardImage;
                    const storyLink =
                      (item as any).pageUrl?.trim() ||
                      (item as any).linkUrl?.trim() ||
                      item.link?.trim() ||
                      ((item as any).slug ? `/real-weddings/${(item as any).slug}` : "/real-weddings");

                    return (
                      <div key={idx} className="real-wedding-slide-item">
                        <div
                          className="bg-white overflow-hidden shadow-sm h-100 d-flex flex-column"
                          style={{
                            borderRadius: "28px",
                            border: "1px solid #ECECEC",
                            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
                          }}
                        >
                          {/* Top Banner Image */}
                          <div
                            className="position-relative w-100"
                            style={{ height: "220px" }}
                          >
                            <Image
                              src={cardImage}
                              alt={item.title || "Real Wedding"}
                              fill
                              sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 33vw"
                              style={{ objectFit: "cover" }}
                            />
                          </div>

                          {/* Header Row: Avatar Profile Pic (Left) & Coral Location Badge (Right flush) */}
                          <div
                            className="d-flex justify-content-between align-items-end ps-4 pe-0 position-relative"
                            style={{ marginTop: "-38px", zIndex: 2 }}
                          >
                            <div
                              className="rounded-circle overflow-hidden position-relative flex-shrink-0"
                              style={{
                                width: "74px",
                                height: "74px",
                                border: "3.5px solid #FFFFFF",
                                boxShadow: "0 4px 14px rgba(0, 0, 0, 0.12)",
                                backgroundColor: "#FFFFFF",
                              }}
                            >
                              <Image
                                src={avatarImage}
                                alt={item.title || "Couple Avatar"}
                                fill
                                sizes="74px"
                                style={{ objectFit: "cover" }}
                              />
                            </div>

                            <div
                              className="d-inline-flex align-items-center flex-shrink-0"
                              style={{
                                border: "1.5px solid #FF8C66",
                                borderRight: "none",
                                borderRadius: "50px 0 0 50px",
                                background:
                                  "linear-gradient(90deg, #FFF1EB 0%, rgba(255, 241, 236, 0.85) 60%, rgba(255, 255, 255, 0.4) 100%)",
                                padding: "6px 20px 6px 14px",
                                gap: "6px",
                                marginBottom: "4px",
                              }}
                            >
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="#E85D26"
                                className="flex-shrink-0"
                              >
                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                              </svg>
                              <span
                                style={{
                                  fontFamily: "Jost, sans-serif",
                                  fontSize: "12.5px",
                                  fontWeight: 600,
                                  color: "#232323",
                                  lineHeight: 1,
                                  whiteSpace: "nowrap",
                                }}
                              >
                                {item.location || (item as any).venue || "Fairmont, Jaipur"}
                              </span>
                            </div>
                          </div>

                          {/* Card Body */}
                          <div className="px-4 pt-3 pb-4 d-flex flex-column flex-grow-1">
                            <h3
                              className="mb-2"
                              style={{
                                fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                                fontSize: "22px",
                                fontWeight: 400,
                                color: "#232323",
                              }}
                            >
                              {item.title}
                            </h3>
                            <p
                              className="mb-3 flex-grow-1"
                              style={{
                                fontFamily: "Jost, sans-serif",
                                fontSize: "13.5px",
                                lineHeight: "21px",
                                color: "#4E5152",
                                display: "-webkit-box",
                                WebkitLineClamp: 3,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                              }}
                            >
                              {item.description}
                            </p>

                            <Link
                              href={storyLink}
                              className="text-decoration-none d-inline-flex align-items-center mt-auto"
                              style={{
                                fontFamily: "Jost, sans-serif",
                                fontSize: "14px",
                                fontWeight: 600,
                                color: "#2563EB",
                                gap: "8px",
                              }}
                            >
                              <span>Read Their Story</span>
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                              </svg>
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Slider Pagination Dots (No arrows; dots match exact scrollable views) */}
                {total > 1 && (
                  <div className="mt-4 pt-2">
                    {/* Desktop (>= 992px): 3 visible at once -> total - 2 dots. If 4 cards, exactly 2 dots */}
                    {desktopDots > 1 && (
                      <div className="d-none d-lg-flex justify-content-center align-items-center gap-2">
                        {Array.from({ length: desktopDots }).map((_, dotIdx) => (
                          <span
                            key={dotIdx}
                            onClick={() => handleScrollToRealWedding(dotIdx)}
                            style={{
                              width: realWeddingsIdx === dotIdx ? "36px" : "8px",
                              height: "8px",
                              borderRadius: "50px",
                              backgroundColor: realWeddingsIdx === dotIdx ? "#FF703D" : "#E5E7EB",
                              transition: "all 0.3s ease",
                              cursor: "pointer",
                              display: "inline-block",
                            }}
                            aria-label={`Go to slide ${dotIdx + 1}`}
                            role="button"
                          />
                        ))}
                      </div>
                    )}

                    {/* Tablet (576px - 991px): 2 visible at once -> total - 1 dots */}
                    {tabletDots > 1 && (
                      <div className="d-none d-sm-flex d-lg-none justify-content-center align-items-center gap-2">
                        {Array.from({ length: tabletDots }).map((_, dotIdx) => (
                          <span
                            key={dotIdx}
                            onClick={() => handleScrollToRealWedding(dotIdx)}
                            style={{
                              width: realWeddingsIdx === dotIdx ? "36px" : "8px",
                              height: "8px",
                              borderRadius: "50px",
                              backgroundColor: realWeddingsIdx === dotIdx ? "#FF703D" : "#E5E7EB",
                              transition: "all 0.3s ease",
                              cursor: "pointer",
                              display: "inline-block",
                            }}
                            aria-label={`Go to slide ${dotIdx + 1}`}
                            role="button"
                          />
                        ))}
                      </div>
                    )}

                    {/* Mobile (< 576px): 1 visible at once -> 1 dot per card */}
                    {mobileDots > 1 && (
                      <div className="d-flex d-sm-none justify-content-center align-items-center gap-2">
                        {Array.from({ length: mobileDots }).map((_, dotIdx) => (
                          <span
                            key={dotIdx}
                            onClick={() => handleScrollToRealWedding(dotIdx)}
                            style={{
                              width: realWeddingsIdx === dotIdx ? "36px" : "8px",
                              height: "8px",
                              borderRadius: "50px",
                              backgroundColor: realWeddingsIdx === dotIdx ? "#FF703D" : "#E5E7EB",
                              transition: "all 0.3s ease",
                              cursor: "pointer",
                              display: "inline-block",
                            }}
                            aria-label={`Go to slide ${dotIdx + 1}`}
                            role="button"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </>
            );
          })()}
        </div>
      </section>

      {/* 
        =========================================================
        SECTION 8: FEATURED IN / PARTNER LOGOS
        =========================================================
      */}
      <PartnerLogosSection
        title={pageData.partners?.title || "Featured In"}
        partners={pageData.partners?.partners}
      />

      {/* 
        =========================================================
        SECTION 9: FREQUENTLY ASKED QUESTIONS
        =========================================================
      */}
      <FaqSection
        title={pageData.faqsSection?.title}
        items={pageData.faqsSection?.faqs}
      />

      {/* 
        =========================================================
        SECTION 10: SEO FOOTER BRAND STORY
        =========================================================
      */}
      <section className="top-bottom-space">
        <div className="container-width">
          <div
            className=""

          >
            {pageData.seoFooter.content}
          </div>
        </div>
      </section>


    </div>
  );
}
