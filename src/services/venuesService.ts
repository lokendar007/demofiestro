const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://cmsapi.fiestroevents.com/api/v1";

export interface VenueAmenity {
  id?: number;
  title: string;
  image_url: string;
  icon?: string;
  sort_order?: number;
}

export interface VenueEventSpace {
  id?: number;
  name: string;
  description: string;
  image_url: string;
  dimension: string;
  area: string;
  height: string;
  sort_order?: number;
}

export interface VenueRoom {
  id?: number;
  title: string;
  image_url: string;
  col_class?: string;
  sort_order?: number;
}

export interface VenueDining {
  id?: number;
  name: string;
  description: string;
  image_url: string;
  button_text?: string;
  button_url?: string;
  sort_order?: number;
}

export interface VenueFAQ {
  id?: number;
  question: string;
  answer: string;
  sort_order?: number;
}

export interface Venue {
  id: number;
  uuid: string;
  name: string;
  slug: string;
  city: string;
  state: string;
  address: string;
  venue_type: string;
  rooms_count: string;
  min_capacity: number;
  max_capacity: number;
  capacity_text: string;
  min_budget?: number | null;
  max_budget?: number | null;
  budget_text?: string;
  rating: number;
  reviews_count: number;
  status: string;
  is_featured: boolean;
  sort_order: number;
  hero_image: string;
  gallery_images: string[];
  overview: string;
  highlights?: string[];
  amenities: VenueAmenity[];
  event_spaces: VenueEventSpace[];
  hotel_rooms: VenueRoom[];
  dining_places: VenueDining[];
  faqs: VenueFAQ[];
  seo_title?: string;
  meta_description?: string;
  canonical_url?: string;
  og_title?: string;
  og_description?: string;
  og_image?: string;
  twitter_title?: string;
  twitter_description?: string;
  twitter_image?: string;
  custom_schema?: any;
  focus_keywords?: string[] | string;
  video_url?: string | null;
  video_title?: string | null;
  video_description?: string | null;
  video_thumbnail?: string | null;
  youtube_url?: string | null;
}

export interface PublicVenuesResponse {
  items: Venue[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

export interface FiltersMetaResponse {
  cities: Array<{ city: string; state: string; count: number }>;
  venue_types: string[];
}

export const normalizeBudgetParam = (budgetStr?: string): string | undefined => {
  if (!budgetStr || budgetStr === "Any Budget") return undefined;
  const clean = budgetStr.replace(/[₹\s,]/g, "").trim().toLowerCase();
  if (clean.includes("cr")) return "10000000";
  if (clean.includes("lakh")) {
    const n = parseInt(clean.replace(/[^\d]/g, ""), 10);
    if (!isNaN(n)) return String(n * 100000);
  }
  const num = clean.replace(/[^\d]/g, "");
  return num || undefined;
};

export async function fetchPublicVenues(params?: {
  search?: string;
  city?: string;
  type?: string;
  capacity?: string;
  budget?: string;
  when?: string;
  page?: number;
  limit?: number;
  sort_by?: string;
  sort_order?: "asc" | "desc";
}): Promise<PublicVenuesResponse | null> {
  try {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
          if (key === "budget" && typeof value === "string") {
            const normalized = normalizeBudgetParam(value);
            if (normalized) {
              searchParams.append(key, normalized);
            }
          } else {
            searchParams.append(key, String(value));
          }
        }
      });
    }

    const res = await fetch(`${API_BASE_URL}/venues/public?${searchParams.toString()}`, {
      next: { revalidate: 60 },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      console.warn(`[VenuesService] fetchPublicVenues status ${res.status}`);
      return null;
    }

    return await res.json();
  } catch (err) {
    console.warn("[VenuesService] Failed to connect to api-backend:", err);
    return null;
  }
}

export async function fetchVenueBySlug(slug: string): Promise<Venue | null> {
  const cleanSlug = (slug || "").trim().toLowerCase();
  if (!cleanSlug) return null;

  try {
    // 1. Direct slug lookup
    const res = await fetch(`${API_BASE_URL}/venues/public/slug/${encodeURIComponent(cleanSlug)}?t=${Date.now()}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (res.ok) {
      return await res.json();
    }

    // 2. Fallback: Search by slug words if direct slug returns 404 (handles aliases or canonical slug variations)
    const query = cleanSlug.replace(/[-_]+/g, " ").trim();
    if (query) {
      const searchRes = await fetch(`${API_BASE_URL}/venues/public?search=${encodeURIComponent(query)}&limit=10`, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (searchRes.ok) {
        const list = await searchRes.json();
        if (list && Array.isArray(list.items) && list.items.length > 0) {
          const matched = list.items.find((v: any) => {
            const canonical = (v.canonical_url || "").toLowerCase().replace(/\/+$/, "");
            const slugMatch = v.slug?.toLowerCase() === cleanSlug;
            const nameSlug = (v.name || "")
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-+|-+$/g, "");
            return (
              canonical.endsWith(`/${cleanSlug}`) ||
              slugMatch ||
              nameSlug === cleanSlug
            );
          });

          if (matched?.slug && matched.slug.toLowerCase() !== cleanSlug) {
            const fullRes = await fetch(
              `${API_BASE_URL}/venues/public/slug/${encodeURIComponent(matched.slug)}?t=${Date.now()}`,
              {
                cache: "no-store",
                headers: { Accept: "application/json" },
              }
            );
            if (fullRes.ok) {
              return await fullRes.json();
            }
          }
        }
      }
    }

    return null;
  } catch (err) {
    console.warn("[VenuesService] Failed to connect to api-backend:", err);
    return null;
  }
}

export async function fetchSimilarVenues(
  city?: string,
  excludeId?: number,
  limit = 4
): Promise<Venue[]> {
  try {
    const searchParams = new URLSearchParams();
    if (city) searchParams.append("city", city);
    if (excludeId) searchParams.append("excludeId", String(excludeId));
    searchParams.append("limit", String(limit));

    const res = await fetch(`${API_BASE_URL}/venues/public/similar?${searchParams.toString()}`, {
      next: { revalidate: 60 },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.warn("[VenuesService] Failed to fetch similar venues:", err);
    return [];
  }
}

export async function fetchFiltersMeta(): Promise<FiltersMetaResponse | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/venues/public/filters-meta`, {
      next: { revalidate: 300 },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.warn("[VenuesService] Failed to fetch filters meta:", err);
    return null;
  }
}

export interface CityVenuesCrmData {
  title?: string;
  seoTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  customSchema?: any;
  heroTitle?: string;
  heroSubtitle?: string;
  detailsTitle?: string;
  detailsContent?: string;
  faqTitle?: string;
  faqs?: Array<{ question: string; answer: string }>;
}

export async function fetchCityVenuesCrmPage(slug: string): Promise<CityVenuesCrmData | null> {
  const cleanSlug = (slug || "").toLowerCase().trim();
  if (!cleanSlug) return null;

  const candidateSlugs = [
    cleanSlug,
    `venues-${cleanSlug}`,
    `wedding-venues-in-${cleanSlug}`,
    `venues/${cleanSlug}`,
  ];

  for (const cSlug of candidateSlugs) {
    try {
      const res = await fetch(`${API_BASE_URL}/pages/slug/${encodeURIComponent(cSlug)}?t=${Date.now()}`, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });

      if (!res.ok) continue;

      const json = await res.json();
      if (!json) continue;

      const result: CityVenuesCrmData = {
        title: json.title,
        seoTitle: json.seo_title || json.title,
        metaDescription: json.meta_description || json.description,
        canonicalUrl: json.canonical_url,
        ogTitle: json.og_title || json.seo_title || json.title,
        ogDescription: json.og_description || json.meta_description || json.description,
        ogImage: json.og_image,
        customSchema: json.custom_schema,
      };

      const rawSections =
        json.published_version?.content_json?.sections ||
        json.content_json?.sections ||
        json.sections;

      const sectionsList = Array.isArray(rawSections)
        ? rawSections
        : typeof rawSections === "object" && rawSections !== null
          ? Object.values(rawSections)
          : [];

      for (const sec of sectionsList as any[]) {
        if (!sec) continue;
        const type = sec.type || sec.section_type || sec.section_key || sec.key;
        const settings = sec.settings || sec.content || sec;
        if (!type || !settings) continue;

        if (type === "city_hero") {
          result.heroTitle = settings.title || settings.hero_heading || settings.heading;
          result.heroSubtitle = settings.subtitle || settings.hero_subtitle || settings.description;
        } else if (type === "city_details") {
          result.detailsTitle = settings.title || settings.section_title;
          result.detailsContent = settings.content || settings.city_details_content || settings.description;
        } else if (type === "city_faqs") {
          result.faqTitle = settings.title || settings.heading || "Frequently Asked Questions";
          if (Array.isArray(settings.faqs)) {
            result.faqs = settings.faqs;
          } else if (Array.isArray(settings.items)) {
            result.faqs = settings.items;
          }
        }
      }

      return result;
    } catch (err) {
      // try next candidate
    }
  }

  return null;
}

export interface VenueSuggestionVenue {
  id: number;
  name: string;
  slug: string;
  city: string;
  state: string;
  venue_type?: string;
  hero_image?: string;
  image?: string;
  rating?: number;
}

export interface VenueSuggestionCity {
  city: string;
  state: string;
  count: number | string;
}

export interface VenueSuggestionsResponse {
  query: string;
  venues: VenueSuggestionVenue[];
  destinations?: VenueSuggestionCity[];
  cities?: VenueSuggestionCity[];
  top_destinations?: Array<{ city: string; state: string; count: string }>;
  categories?: Array<{ id: number; name: string }>;
  types?: string[];
  popular_searches?: string[];
  popular?: string[];
  related_terms?: string[];
}

export async function fetchVenueSuggestions(
  query: string = "",
  signal?: AbortSignal
): Promise<VenueSuggestionsResponse | null> {
  try {
    const qParam = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : "";
    const res = await fetch(`${API_BASE_URL}/venues/public/suggestions${qParam}`, {
      headers: {
        Accept: "application/json",
      },
      signal,
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (err: any) {
    if (err?.name === "AbortError") {
      return null;
    }
    console.warn("Failed to fetch venue suggestions:", err);
    return null;
  }
}


