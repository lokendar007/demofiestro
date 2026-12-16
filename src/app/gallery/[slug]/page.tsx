import Image from "next/image";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { fetchGalleryAlbumBySlug } from "@/services/galleryService";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Fallback photos in case of network/offline fallback
const fallbackPhotos = [
  "/img/wedding-gallery-1.png",
  "/img/wedding-gallery-2.png",
  "/img/wedding-gallery-3.png",
  "/img/udaipur-forest-img.png",
  "/img/mussorie-img-anout-card.png",
  "/img/jodhpur-tab-1.png",
  "/img/goa-beach-landscape.png",
  "/img/dubai-tab-1.png",
  "/img/jaisalmer-killa.png",
  "/img/taj-mahal.png",
  "/img/delhi-gate.png",
  "/img/lal-killa.png",
];

const fallbackMoments = [
  { id: 1, image: "/img/wedding-gallery-1.png", fadeClass: "moments-fade-left" },
  { id: 2, image: "/img/wedding-gallery-2.png", fadeClass: "" },
  { id: 3, image: "/img/wedding-gallery-3.png", fadeClass: "" },
  { id: 4, image: "/img/udaipur-forest-img.png", fadeClass: "moments-fade-right" },
];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const album = await fetchGalleryAlbumBySlug(slug);

  const title =
    album?.seo_title ||
    album?.title ||
    slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ") + " | Fiestro Events Gallery";

  const description =
    album?.meta_description ||
    album?.description ||
    "Every wedding tells a unique story. Explore our photo gallery and moments.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [album?.og_image || album?.cover_image || "/img/wedding-gallery-1.png"],
    },
  };
}

export default async function AlbumDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const album = await fetchGalleryAlbumBySlug(slug);

  // Fallback title generation if not fetched from API
  const albumTitle =
    album?.title ||
    slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  const albumDescription =
    album?.description ||
    "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.";

  // Extract photos list
  const photos =
    album?.images && album.images.length > 0
      ? album.images.map((img) => img.image_url)
      : fallbackPhotos;

  // Extract moments list for continuous running marquee
  const rawMoments =
    album?.moments && album.moments.length > 0
      ? album.moments.map((m) => m.image_url)
      : fallbackMoments.map((m) => m.image);

  let marqueeItems = [...rawMoments];
  if (marqueeItems.length === 0) {
    marqueeItems = [...photos];
  }
  while (marqueeItems.length < 8) {
    marqueeItems = [...marqueeItems, ...rawMoments];
  }

  return (
    <div className="min-vh-100 d-flex flex-column bg-white py-5 album-detail-page">
      <PageJsonLd
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ImageGallery",
              "name": albumTitle,
              "description": albumDescription,
              "url": `https://www.fiestroevents.com/gallery/${slug}`,
              "image": photos.length > 0 ? photos : undefined,
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://www.fiestroevents.com",
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Gallery",
                  "item": "https://www.fiestroevents.com/gallery",
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": albumTitle,
                  "item": `https://www.fiestroevents.com/gallery/${slug}`,
                },
              ],
            },
          ],
        }}
      />
      <main className="flex-grow-1">
        <div className="container-width">
          {/* Header Section */}
          <section className="text-center mb-5">
            <h1 className="gallery-page-title mb-3">{albumTitle}</h1>
            <p className="gallery-page-desc mx-auto mb-0">{albumDescription}</p>
          </section>

          {/* Album Photos Grid (4 columns matching Screenshot) */}
          <section className="mb-5 pb-lg-3">
            <div className="row gy-4 gx-4">
              {photos.map((photo, index) => (
                <div key={index} className="col-12 col-sm-6 col-lg-3">
                  <div className="album-photo-card">
                    <Image
                      src={photo}
                      alt={`${albumTitle} photo ${index + 1}`}
                      fill
                      sizes="(max-width: 576px) 100vw, (max-width: 992px) 50vw, 25vw"
                      className="album-photo-img"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Fiestro Moments Section (With Running Marquee from Right to Left) */}
          <section className="text-center mb-5 pt-lg-3">
            <h2 className="gallery-page-title mb-3">Fiestro Moments</h2>
            <p className="gallery-page-desc mx-auto mb-4">
              Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.
            </p>

            {/* Marquee running from right to left */}
            <div className="moments-marquee-container mb-5">
              <div className="moments-marquee-track">
                {/* Group 1 */}
                <div className="moments-marquee-group" aria-hidden="false">
                  {marqueeItems.map((imgUrl, idx) => (
                    <div key={`m1-${idx}`} className="moments-marquee-card">
                      <Image
                        src={imgUrl}
                        alt={`Fiestro Moment ${idx + 1}`}
                        fill
                        sizes="(max-width: 768px) 220px, 300px"
                        className="album-photo-img"
                      />
                    </div>
                  ))}
                </div>

                {/* Group 2 (Duplicate for infinite seamless loop) */}
                <div className="moments-marquee-group" aria-hidden="true">
                  {marqueeItems.map((imgUrl, idx) => (
                    <div key={`m2-${idx}`} className="moments-marquee-card">
                      <Image
                        src={imgUrl}
                        alt={`Fiestro Moment duplicate ${idx + 1}`}
                        fill
                        sizes="(max-width: 768px) 220px, 300px"
                        className="album-photo-img"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Follow Us On Section */}
          <section className="text-center mb-4 pb-2">
            <h3 className="follow-us-title mb-3">Follow Us On</h3>
            <div className="d-flex align-items-center justify-content-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link text-decoration-none"
                aria-label="Instagram"
              >
                <i className="bi bi-instagram fs-4" style={{ color: "#E4405F" }}></i>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link text-decoration-none"
                aria-label="Facebook"
              >
                <i className="bi bi-facebook fs-4" style={{ color: "#1877F2" }}></i>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-link text-decoration-none"
                aria-label="YouTube"
              >
                <i className="bi bi-youtube fs-4" style={{ color: "#FF0000" }}></i>
              </a>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
