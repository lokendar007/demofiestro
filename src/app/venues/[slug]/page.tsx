import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import DestinationVenuesPage from "@/components/DestinationVenuesPage";
import VenueDetailClient, { venueDatabaseBySlug } from "@/components/VenueDetailClient";
import { fetchCityVenuesCrmPage, fetchFiltersMeta, fetchVenueBySlug } from "@/services/venuesService";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface PageProps {
  params: Promise<{ slug: string }>;
}

const KNOWN_DESTINATION_SLUGS = new Set([
  "jaipur", "jodhpur", "kota", "udaipur", "goa", "mussoorie", "jim-corbett",
  "jaisalmer", "agra", "delhi", "chandigarh", "rishikesh", "nainital",
  "ranthambore", "pushkar", "bikaner", "alwar", "neemrana", "kumbhalgarh",
  "chittorgarh", "gwalior", "orchha", "mandawa", "shimla", "manali",
  "dharamshala", "kasauli", "dalhousie", "munnar", "coorg", "ooty",
  "srinagar", "gangtok", "alibaug", "kovalam", "mahabalipuram", "puri",
  "gokarna", "pondicherry", "varkala", "daman", "havelock", "diu", "marari",
  "bekal", "mangalore", "varanasi", "hampi", "chettinad", "khajuraho",
  "mysore", "fort-kochi", "thanjavur", "amritsar", "kumarakom", "alleppey",
  "kochi", "poovar", "kollam", "mumbai", "gurgaon", "bangalore", "hyderabad",
  "chennai", "kolkata", "pune", "ahmedabad", "lucknow", "indore", "bhopal",
  "vadodara", "surat", "patna"
]);

function toCitySlug(city: string): string {
  return (city || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function isDestinationSlug(slug: string): Promise<boolean> {
  if (!slug) return false;
  const s = slug.toLowerCase().trim();
  if (KNOWN_DESTINATION_SLUGS.has(s)) return true;
  try {
    const meta = await fetchFiltersMeta();
    if (meta?.cities && Array.isArray(meta.cities)) {
      return meta.cities.some((c) => toCitySlug(c.city) === s);
    }
  } catch { }
  return false;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cleanSlug = (slug || "").toLowerCase().trim();
  const canonical = `https://fiestroevents.com/venues/${cleanSlug}`;

  // Check if it's a destination city page (e.g. jaipur, udaipur, goa, etc.)
  try {
    const cityCrm = await fetchCityVenuesCrmPage(cleanSlug);
    if (cityCrm && (cityCrm.seoTitle || cityCrm.metaDescription || cityCrm.heroTitle)) {
      const title = cityCrm.seoTitle || cityCrm.title || `Best Wedding Venues in ${cleanSlug.toUpperCase()} | Fiestro Events`;
      const description =
        cityCrm.metaDescription ||
        cityCrm.heroSubtitle ||
        `Explore the best wedding venues in ${cleanSlug}, from royal palaces to luxury resorts. Find the perfect setting for your dream wedding with Fiestro Events.`;
      const pageCanonical = cityCrm.canonicalUrl || canonical;

      return {
        title,
        description,
        alternates: { canonical: pageCanonical },
        openGraph: {
          title: cityCrm.ogTitle || title,
          description: cityCrm.ogDescription || description,
          url: pageCanonical,
          images: cityCrm.ogImage ? [{ url: cityCrm.ogImage }] : undefined,
        },
      };
    }
  } catch (err) {
    console.warn("Failed to generate city metadata:", err);
  }

  // If not a city page or city not found in CMS, check if it's a venue
  try {
    const venue = await fetchVenueBySlug(cleanSlug);
    if (venue && venue.name && String(venue.name).trim().length > 0) {
      const title =
        venue.seo_title ||
        venue.og_title ||
        `${venue.name} | Wedding Venue in ${venue.city} | Fiestro Events`;
      const description =
        venue.meta_description ||
        venue.og_description ||
        venue.overview ||
        `Plan your dream wedding at ${venue.name}, ${venue.city}. Luxury destination wedding packages, lawns, and banquet details.`;
      const pageCanonical = venue.canonical_url || canonical;

      const ogImage = venue.og_image || venue.hero_image;
      const twitterImage = venue.twitter_image || ogImage;

      const keywords = venue.focus_keywords
        ? (Array.isArray(venue.focus_keywords) ? venue.focus_keywords : [venue.focus_keywords])
        : [
            venue.name,
            `${venue.name} ${venue.city}`,
            `wedding venue in ${venue.city}`,
            `${venue.venue_type || "Wedding Venue"} in ${venue.city}`,
            "destination wedding venues",
          ];

      return {
        title,
        description,
        keywords,
        alternates: { canonical: pageCanonical },
        openGraph: {
          title: venue.og_title || venue.seo_title || title,
          description: venue.og_description || venue.meta_description || description,
          url: pageCanonical,
          siteName: "Fiestro Events",
          locale: "en_IN",
          type: "website",
          images: ogImage
            ? [
                {
                  url: ogImage,
                  width: 1200,
                  height: 630,
                  alt: venue.name,
                },
              ]
            : undefined,
        },
        twitter: {
          card: "summary_large_image",
          title: venue.twitter_title || venue.og_title || venue.seo_title || title,
          description: venue.twitter_description || venue.og_description || venue.meta_description || description,
          images: twitterImage ? [twitterImage] : undefined,
          creator: "@fiestro_events",
        },
      };
    }
  } catch (err) {
    console.warn("Failed to generate venue metadata:", err);
  }

  // Check hardcoded fallback venue
  const fallbackVenue = venueDatabaseBySlug[cleanSlug];
  if (fallbackVenue && fallbackVenue.name && fallbackVenue.name.trim().length > 0) {
    return {
      title: `${fallbackVenue.name} | Wedding Venue in ${fallbackVenue.city} | Fiestro Events`,
      description: fallbackVenue.description,
      alternates: { canonical },
    };
  }

  if (await isDestinationSlug(cleanSlug)) {
    const capSlug = cleanSlug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
    return {
      title: `Best Wedding Venues in ${capSlug} | Fiestro Events`,
      description: `Explore top wedding venues in ${capSlug} with luxury resorts, heritage palaces, and modern banquet halls with Fiestro Events.`,
      alternates: { canonical },
    };
  }

  return {
    title: "404 - Page Not Found | Fiestro Events",
    description: "The requested venue could not be found.",
  };
}

export default async function VenueRoutePage({ params }: PageProps) {
  const { slug } = await params;
  const cleanSlug = (slug || "").toLowerCase().trim();

  // 1. If it's a known or backend-listed destination city (e.g. jaipur, goa, nagaur), render DestinationVenuesPage
  if (await isDestinationSlug(cleanSlug)) {
    return (
      <Suspense
        fallback={
          <div className="container py-5 text-center">
            <div className="spinner-border text-warning" role="status"></div>
            <p className="mt-2 text-muted">Loading destination venues...</p>
          </div>
        }
      >
        <DestinationVenuesPage slug={cleanSlug} />
      </Suspense>
    );
  }

  // 2. Fetch venue by slug (with canonical and smart search fallback)
  const initialVenue = await fetchVenueBySlug(cleanSlug);

  // If a venue is found and has a valid hotel name added, render VenueDetailClient
  if (initialVenue && initialVenue.name && String(initialVenue.name).trim().length > 0) {
    return <VenueDetailClient slug={cleanSlug} initialVenue={initialVenue} />;
  }

  // 3. Fallback: If no venue matches and CRM has a dynamic destination page for this slug
  try {
    const cityCrm = await fetchCityVenuesCrmPage(cleanSlug);
    if (cityCrm && (cityCrm.seoTitle || cityCrm.metaDescription || cityCrm.heroTitle)) {
      return (
        <Suspense
          fallback={
            <div className="container py-5 text-center">
              <div className="spinner-border text-warning" role="status"></div>
              <p className="mt-2 text-muted">Loading destination venues...</p>
            </div>
          }
        >
          <DestinationVenuesPage slug={cleanSlug} />
        </Suspense>
      );
    }
  } catch { }

  // 4. Hardcoded fallback venue if available and has valid name
  const fallbackVenue = venueDatabaseBySlug[cleanSlug];
  if (fallbackVenue && fallbackVenue.name && String(fallbackVenue.name).trim().length > 0) {
    return <VenueDetailClient slug={cleanSlug} initialVenue={null} />;
  }

  // 5. If invalid slug or no hotel name added, show 404!
  notFound();
}
