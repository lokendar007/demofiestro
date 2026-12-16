import PageJsonLd from "@/components/seo/PageJsonLd";
import Image from "next/image";
import Link from "next/link";
import { fetchGalleryAlbums, GalleryAlbumSummary } from "@/services/galleryService";
import GalleryMobileSlider from "@/components/GalleryMobileSlider";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wedding Gallery | Real Weddings, Décor & Moments | Fiestro Events",
  description:
    "Explore Fiestro Events' wedding gallery featuring real weddings, stunning décor, creative themes and beautiful celebrations across India.",
  alternates: {
    canonical: "https://www.fiestroevents.com/gallery",
  },
  openGraph: {
    title: "Wedding Gallery | Real Weddings, Décor & Moments | Fiestro Events",
    description:
      "Explore Fiestro Events' wedding gallery featuring real weddings, stunning décor, creative themes and beautiful celebrations across India.",
    url: "https://www.fiestroevents.com/gallery",
    images: ["/img/wedding-gallery-1.png"],
  },
};

// Fallback albums if backend is offline during static build
const fallbackAlbums: GalleryAlbumSummary[] = [
  {
    id: 1,
    uuid: "vrindavan-1",
    slug: "vrindavan-inspired-theme",
    title: "Vrindavan-inspired theme",
    cover_image: "/img/wedding-gallery-1.png",
    is_featured: true,
    photo_count: 10,
    created_at: "2026-01-01",
  },
  {
    id: 2,
    uuid: "retro-2",
    slug: "retro-inspired-theme",
    title: "Retro-inspired theme",
    cover_image: "/img/wedding-gallery-2.png",
    is_featured: true,
    photo_count: 8,
    created_at: "2026-01-01",
  },
  {
    id: 3,
    uuid: "white-3",
    slug: "white-theme-decor",
    title: "White theme Decor",
    cover_image: "/img/wedding-gallery-3.png",
    is_featured: false,
    photo_count: 12,
    created_at: "2026-01-01",
  },
  {
    id: 4,
    uuid: "garden-4",
    slug: "garden-theme-decor",
    title: "Garden Theme Decor",
    cover_image: "/img/udaipur-forest-img.png",
    is_featured: false,
    photo_count: 6,
    created_at: "2026-01-01",
  },
  {
    id: 5,
    uuid: "floral-5",
    slug: "floral-theme-decor",
    title: "Floral Theme Decor",
    cover_image: "/img/mussorie-img-anout-card.png",
    is_featured: false,
    photo_count: 9,
    created_at: "2026-01-01",
  },
  {
    id: 6,
    uuid: "vintage-6",
    slug: "vintage-wedding-theme",
    title: "Vintage Wedding Theme",
    cover_image: "/img/jodhpur-tab-1.png",
    is_featured: false,
    photo_count: 14,
    created_at: "2026-01-01",
  },
  {
    id: 7,
    uuid: "beach-7",
    slug: "beach-theme-decor",
    title: "Beach Theme Decor",
    cover_image: "/img/goa-beach-landscape.png",
    is_featured: false,
    photo_count: 11,
    created_at: "2026-01-01",
  },
  {
    id: 8,
    uuid: "floral-8",
    slug: "floral-theme-decor-2",
    title: "Floral Theme Decor",
    cover_image: "/img/dubai-tab-1.png",
    is_featured: false,
    photo_count: 7,
    created_at: "2026-01-01",
  },
  {
    id: 9,
    uuid: "vintage-9",
    slug: "vintage-wedding-theme-2",
    title: "Vintage Wedding Theme",
    cover_image: "/img/jaisalmer-killa.png",
    is_featured: false,
    photo_count: 15,
    created_at: "2026-01-01",
  },
];


const gallerySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.fiestroevents.com/gallery#webpage",
      "url": "https://www.fiestroevents.com/gallery",
      "name": "Wedding Gallery | Real Weddings, Décor & Moments | Fiestro Events",
      "description": "Explore Fiestro Events' wedding gallery featuring real weddings, stunning décor, creative themes and beautiful celebrations across India.",
      "publisher": {
        "@type": "Organization",
        "name": "Fiestro Events",
        "url": "https://www.fiestroevents.com"
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.fiestroevents.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Gallery",
          "item": "https://www.fiestroevents.com/gallery"
        }
      ]
    }
  ]
};

export default async function GalleryPage() {
  const dynamicAlbums = await fetchGalleryAlbums();
  const albums = dynamicAlbums && dynamicAlbums.length > 0 ? dynamicAlbums : fallbackAlbums;

  return (
    <div className="min-vh-100 d-flex flex-column bg-white py-5 gallery-page">
      <PageJsonLd schema={gallerySchema} />
      <main className="flex-grow-1">
        <div className="container-width">
          {/* Header Section */}
          <section className="text-center top-bottom-space pt-2">
            <h1 className="gallery-page-title mb-3">Our Gallery</h1>
            <p className="gallery-page-desc mx-auto mb-0">
              Step into the visual archive of new beginnings, where every frame tells a beautiful story. Browse our curated portfolio of majestic palace themes, romantic mandaps and breathtaking floral decor.
            </p>
          </section>

          {/* Desktop View (>= 768px): 3-column Grid */}
          <section className="top-bottom-space pt-3 d-none d-md-block">
            <div className="row gy-4 gx-4">
              {albums.map((item: any) => (
                <div key={item.id} className="col-12 col-md-6 col-lg-4">
                  <Link href={`/gallery/${item.slug}`} className="text-decoration-none">
                    <div className="gallery-item-card">
                      <Image
                        src={item.cover_image || "/img/wedding-gallery-1.png"}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="gallery-item-img"
                      />
                      <div className="gallery-item-overlay">
                        <h3 className="gallery-item-title">{item.title}</h3>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Mobile View (< 768px): Horizontal Carousel matching Image */}
          <section className="d-block d-md-none pt-2 pb-4">
            <GalleryMobileSlider albums={albums} />
          </section>
        </div>
      </main>
    </div>
  );
}
