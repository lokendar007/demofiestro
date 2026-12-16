const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://cms.fiestroevents.com/api/v1";

export interface GalleryImage {
  id: number;
  uuid: string;
  album_id: number;
  image_url: string;
  title?: string | null;
  alt_text?: string | null;
  is_cover: boolean;
  is_moment: boolean;
  sort_order: number;
}

export interface GalleryAlbumSummary {
  id: number;
  uuid: string;
  title: string;
  slug: string;
  description?: string | null;
  cover_image: string;
  category?: string | null;
  is_featured: boolean;
  photo_count: number;
  created_at: string;
}

export interface GalleryAlbumDetail {
  id: number;
  uuid: string;
  title: string;
  slug: string;
  description?: string | null;
  cover_image: string;
  category?: string | null;
  seo_title?: string | null;
  meta_description?: string | null;
  og_image?: string | null;
  images: GalleryImage[];
  moments: GalleryImage[];
}

export async function fetchGalleryAlbums(params?: {
  category?: string;
  search?: string;
}): Promise<GalleryAlbumSummary[]> {
  try {
    const searchParams = new URLSearchParams();
    if (params?.category) searchParams.append("category", params.category);
    if (params?.search) searchParams.append("search", params.search);

    const url = `${API_BASE_URL}/gallery/albums${searchParams.toString() ? `?${searchParams.toString()}` : ""
      }`;

    const res = await fetch(url, {
      next: { revalidate: 60 },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      console.warn(`[GalleryService] fetchGalleryAlbums status ${res.status}`);
      return [];
    }

    const json = await res.json();
    return json?.data || [];
  } catch (err) {
    console.warn("[GalleryService] Failed to fetch gallery albums from backend:", err);
    return [];
  }
}

export async function fetchGalleryAlbumBySlug(
  slug: string
): Promise<GalleryAlbumDetail | null> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/gallery/albums/${encodeURIComponent(slug)}`,
      {
        next: { revalidate: 60 },
        headers: { Accept: "application/json" },
      }
    );

    if (!res.ok) {
      console.warn(
        `[GalleryService] fetchGalleryAlbumBySlug status ${res.status} for slug '${slug}'`
      );
      return null;
    }

    const json = await res.json();
    return json?.data || null;
  } catch (err) {
    console.warn(
      `[GalleryService] Failed to fetch album '${slug}' from backend:`,
      err
    );
    return null;
  }
}

export async function fetchFiestroMoments(): Promise<GalleryImage[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/gallery/moments`, {
      next: { revalidate: 60 },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) return [];
    const json = await res.json();
    return json?.data || [];
  } catch (err) {
    console.warn("[GalleryService] Failed to fetch moments:", err);
    return [];
  }
}
