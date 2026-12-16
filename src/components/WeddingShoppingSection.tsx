"use client";

import Link from "next/link";

interface ShoppingCategory {
  title: string;
  location: string;
  img: string;
  link?: string;
}

export interface WeddingShoppingSectionProps {
  data?: {
    title?: string;
    subtitle?: string;
    items?: {
      title?: string;
      location?: string;
      locationTag?: string;
      img?: string;
      image?: string;
      image_url?: string;
      link?: string;
      linkUrl?: string;
      url?: string;
    }[];
  };
}

export default function WeddingShoppingSection({ data }: WeddingShoppingSectionProps = {}) {
  const defaultCategories: ShoppingCategory[] = [
    {
      title: "Jewelry Shopping",
      location: "Johari Bazaar",
      img: "/img/wedding-gallery-1.png",
      link: "/shopping",
    },
    {
      title: "Wedding Accessories",
      location: "Bapu Bazaar",
      img: "/img/wedding-gallery-2.png",
      link: "/shopping",
    },
    {
      title: "Traditional Items",
      location: "Tripolia Bazaar",
      img: "/img/wedding-gallery-3.png",
      link: "/shopping",
    },
    {
      title: "Footwear & Gifts",
      location: "Nehru Bazaar",
      img: "/img/wedding-gallery-2.png",
      link: "/shopping",
    },
  ];

  const categories: ShoppingCategory[] = (data?.items && data.items.length > 0)
    ? data.items.map((item) => ({
      title: item.title || "",
      location: item.location || item.locationTag || "",
      img: item.img || item.image || item.image_url || "/img/wedding-gallery-1.png",
      link: item.link || item.linkUrl || item.url || "",
    }))
    : defaultCategories;

  const sectionTitle = data?.title || "Wedding Shopping in Jaipur";
  const sectionSubtitle = data?.subtitle || "From bridal jewellery and designer lehengas to handcrafted wedding favors, Jaipur offers endless shopping opportunities for couples and guests.";

  // Ensure each marquee group has at least 8 items for a continuous, seamless loop
  let marqueeItems = [...categories];
  while (marqueeItems.length < 8) {
    marqueeItems = [...marqueeItems, ...categories];
  }
  // Calculate proportional smooth animation speed (around 3.5s per item in a group, min 26s)
  const durationSec = Math.max(26, marqueeItems.length * 13);

  const renderCard = (item: ShoppingCategory, key: string) => {
    const cardContent = (
      <div className="shopping-card">
        <img
          src={item.img}
          alt={item.title}
          className="shopping-card-img"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = "/img/wedding-gallery-1.png";
          }}
        />
        <div className="shopping-card-overlay">
          <h3 className="shopping-card-title">{item.title}</h3>
          <div className="shopping-card-location">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{item.location}</span>
          </div>
        </div>
      </div>
    );

    return (
      <div key={key} className="shopping-card-col">
        {item.link ? (
          <Link href={item.link} className="shopping-card-link text-decoration-none d-block">
            {cardContent}
          </Link>
        ) : (
          cardContent
        )}
      </div>
    );
  };

  return (
    <section className="top-bottom-space shopping-section">
      <div className="container-width">
        {/* Section Title & Subtitle */}
        <h2 className="shopping-title">{sectionTitle}</h2>
        {sectionSubtitle && <p className="shopping-subtitle">{sectionSubtitle}</p>}

        {/* Infinite Marquee Track: Shows 4 cards at a time on desktop, rest beside running continuously */}
        <div className="shopping-marquee-wrapper">
          <div
            className="shopping-marquee-track"
            style={{ animationDuration: `${durationSec}s` }}
          >
            {/* Group 1 */}
            <div className="shopping-marquee-group" aria-hidden="false">
              {marqueeItems.map((item, idx) => renderCard(item, `shop-g1-${idx}`))}
            </div>

            {/* Group 2 (Duplicate for seamless infinite marquee loop) */}
            <div className="shopping-marquee-group" aria-hidden="true">
              {marqueeItems.map((item, idx) => renderCard(item, `shop-g2-${idx}`))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
