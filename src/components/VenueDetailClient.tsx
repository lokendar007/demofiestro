"use client";
import { useState, useEffect, useRef, use, useMemo, useCallback, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import FaqSection from "@/components/FaqSection";
import TopVenuesSection from "@/components/TopVenuesSection";
import VenueFounderSection from "@/components/VenueFounderSection";
import VenueWorkVideoSection from "@/components/VenueWorkVideoSection";
import EventPlanningContactSection from "@/components/EventPlanningContactSection";
import DestinationVenuesPage from "@/components/DestinationVenuesPage";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { fetchVenueBySlug, fetchSimilarVenues } from "@/services/venuesService";

interface SpaceDetail {
  name: string;
  type: string;
  capacity: string;
  seating: string;
  image: string;
}

interface VenueData {
  slug: string;
  name: string;
  city: string;
  state: string;
  address: string;
  type: string;
  rating: number;
  reviewsCount: number;
  rooms: string;
  capacityText: string;
  budget: string;
  heroImage: string;
  galleryImages: string[];
  description: string;
  highlights: string[];
  amenities: Array<{ icon: string; title: string; desc: string }>;
  spaces: SpaceDetail[];
  videoUrl?: string;
  videoTitle?: string;
  videoDescription?: string;
  videoThumbnail?: string;
}

function stripHtmlTags(raw: string): string {
  if (!raw) return "";
  return raw
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|h[1-6]|blockquote|li)>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&rsquo;/gi, "'")
    .replace(/&lsquo;/gi, "'")
    .replace(/&rdquo;/gi, '"')
    .replace(/&ldquo;/gi, '"')
    .replace(/&hellip;/gi, "...")
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(dec))
    .split("\n")
    .map((line) => line.trim())
    .filter((line, i, arr) => !(line === "" && arr[i - 1] === ""))
    .join("\n")
    .trim();
}

function extractImageUrls(raw: any): string[] {
  if (!raw) return [];
  if (!Array.isArray(raw)) {
    if (typeof raw === "string" && raw.trim()) return [raw.trim()];
    if (typeof raw === "object") {
      const url = raw.url || raw.image_url || raw.src || raw.image;
      if (typeof url === "string" && url.trim()) return [url.trim()];
    }
    return [];
  }
  return raw
    .map((item) => {
      if (!item) return "";
      if (typeof item === "string") return item.trim();
      if (typeof item === "object") {
        const url = item.url || item.image_url || item.src || item.image;
        if (typeof url === "string") return url.trim();
      }
      return "";
    })
    .filter((url) => typeof url === "string" && url.length > 0);
}

const allVenuePhotos = [
  "/img/fiestro-destination-5.png",
  "/img/fiestro-destination-3.png",
  "/img/fiestro-destination-4.png",
  "/img/udaipur-forest-img.png",
  "/img/wedding-gallery-1.png",
  "/img/wedding-gallery-2.png",
  "/img/wedding-gallery-3.png",
  "/img/jodhpur-tab-1.png",
  "/img/dubai-tab-1.png",
  "/img/goa-beach-landscape.png",
  "/img/jaisalmer-killa.png",
  "/img/mussorie-img-anout-card.png",
  "/img/beach-img.png",
  "/img/taj-mahal.png",
  "/img/delhi-gate.png",
  "/img/lal-killa.png",
  "/img/blog-thumbnail.png",
  "/img/mountains.png",
];

export const venueDatabaseBySlug: Record<string, VenueData> = {
  "anantara-jewel-bagh-jaipur": {
    slug: "anantara-jewel-bagh-jaipur",
    name: "Anantara Jewel Bagh Jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    address: "Tonk Rd, Beelwa, Sitapura, Manpur Nagalya, Jaipur, Rajasthan 303903",
    type: "Palace & Luxury Resort",
    rating: 4.0,
    reviewsCount: 1208,
    rooms: "100+",
    capacityText: "2500",
    budget: "₹50 Lakhs - ₹1.5 Cr+",
    heroImage: "/img/fiestro-destination-5.png",
    galleryImages: allVenuePhotos,
    description:
      "Anantara Jewel Bagh Jaipur offers a magnificent setting for grand destination weddings in Jaipur. Nestled along Tonk Road, Sitapura, it features sprawling royal lawns, luxury guest accommodations, and majestic architecture tailored for regal wedding celebrations.",
    highlights: [
      "Extensive manicured royal lawns spanning high guest capacities",
      "Luxury suites and guest rooms with premium modern facilities",
      "World-class in-house catering with authentic Rajasthani & international cuisines",
      "Ample parking with valet services & 24/7 high security privacy",
    ],
    amenities: [
      { icon: "bi-building-fill-check", title: "100+ Rooms", desc: "Luxury guest accommodation" },
      { icon: "bi-cup-hot-fill", title: "Royal Catering", desc: "Multi-cuisine expert chefs" },
      { icon: "bi-p-circle-fill", title: "Valet Parking", desc: "Ample parking area" },
      { icon: "bi-shield-fill-check", title: "24/7 Security", desc: "High privacy & security control" },
      { icon: "bi-flower1", title: "Spacious Lawns", desc: "Over acres of lush greenery" },
      { icon: "bi-music-note-beamed", title: "DJ / Music", desc: "Sound setups allowed" },
    ],
    spaces: [
      {
        name: "Jewel Lawn",
        type: "Outdoor Lawn",
        capacity: "1,500 - 2,500 Floating",
        seating: "1,000 Seating",
        image: "/img/fiestro-destination-5.png",
      },
      {
        name: "Anantara Ballroom",
        type: "Indoor Ballroom",
        capacity: "400 - 800 Floating",
        seating: "400 Seating",
        image: "/img/fiestro-destination-3.png",
      },
      {
        name: "Poolside Courtyard",
        type: "Poolside",
        capacity: "250 - 400 Floating",
        seating: "200 Seating",
        image: "/img/fiestro-destination-4.png",
      },
    ],
  },
  "rambagh-palace-jaipur": {
    slug: "rambagh-palace-jaipur",
    name: "Rambagh Palace, Jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    address: "Bhawani Singh Rd, Rambagh, Jaipur, Rajasthan 302005",
    type: "Palace & Heritage",
    rating: 4.9,
    reviewsCount: 142,
    rooms: "100+",
    capacityText: "2500",
    budget: "₹50 Lakhs - ₹1.5 Cr+",
    heroImage: "/img/fiestro-destination-5.png",
    galleryImages: [
      "/img/fiestro-destination-5.png",
      "/img/fiestro-destination-3.png",
      "/img/fiestro-destination-4.png",
      "/img/udaipur-forest-img.png",
    ],
    description:
      "Rambagh Palace, often called the 'Jewel of Jaipur', offers an imperial backdrop for grand destination weddings. Formerly the residence of the Maharaja of Jaipur, this magnificent heritage palace features lush royal gardens, intricately carved marble corridors, and world-class hospitality tailored for royal wedding celebrations.",
    highlights: [
      "Extensive sprawling royal lawns spanning over 47 acres",
      "Authentic heritage architecture with regal suites",
      "World-class in-house catering with royal Rajasthani and global cuisines",
      "Dedicated helipad access for VIP arrival",
    ],
    amenities: [
      { icon: "bi-building-fill-check", title: "Luxury Suites", desc: "100+ heritage rooms & suites" },
      { icon: "bi-cup-hot-fill", title: "Royal Catering", desc: "Multi-cuisine expert chefs" },
      { icon: "bi-p-circle-fill", title: "Valet Parking", desc: "Ample parking up to 500 cars" },
      { icon: "bi-shield-fill-check", title: "24/7 Security", desc: "High privacy & security control" },
      { icon: "bi-flower1", title: "Grand Lawns", desc: "Over 47 acres of lush greenery" },
      { icon: "bi-music-note-beamed", title: "DJ & Music Permitted", desc: "Sound allowed till late hours" },
    ],
    spaces: [
      {
        name: "Maharani Lawn",
        type: "Outdoor Lawn",
        capacity: "1,500 - 2,500 Floating",
        seating: "1,000 Seating",
        image: "/img/fiestro-destination-5.png",
      },
      {
        name: "Jaigarh Hall",
        type: "Indoor Ballroom",
        capacity: "400 - 600 Floating",
        seating: "350 Seating",
        image: "/img/fiestro-destination-3.png",
      },
      {
        name: "Panghat Courtyard",
        type: "Poolside Courtyard",
        capacity: "250 - 400 Floating",
        seating: "200 Seating",
        image: "/img/fiestro-destination-4.png",
      },
    ],
  },
  "fairmont-jaipur": {
    slug: "fairmont-jaipur",
    name: "Fairmont Jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    address: "2 Riico Kukas, Jaipur, Rajasthan 302028",
    type: "Luxury Resort",
    rating: 4.8,
    reviewsCount: 118,
    rooms: "245",
    capacityText: "1800",
    budget: "₹45 Lakhs - ₹1.2 Cr",
    heroImage: "/img/fiestro-destination-3.png",
    galleryImages: [
      "/img/fiestro-destination-3.png",
      "/img/fiestro-destination-5.png",
      "/img/fiestro-destination-4.png",
      "/img/mussorie-img-anout-card.png",
    ],
    description:
      "Fairmont Jaipur is an awe-inspiring luxury hotel built in traditional Mughal and Rajput style. Set against the majestic Aravalli hills, it provides lavish grand ballrooms and picturesque courtyards ideal for unforgettable dream weddings.",
    highlights: [
      "Nestled amidst picturesque Aravalli hills",
      "245 grand heritage styled rooms for seamless guest stay",
      "Grand ballroom with traditional chandeliers and ornate ceilings",
    ],
    amenities: [
      { icon: "bi-building-fill-check", title: "245 Deluxe Rooms", desc: "High capacity guest stay" },
      { icon: "bi-cup-hot-fill", title: "Gourmet Dining", desc: "Bespoke wedding banquets" },
      { icon: "bi-water", title: "Swimming Pool", desc: "Infinity pool & sun loungers" },
      { icon: "bi-shield-fill-check", title: "Exclusive Privacy", desc: "Gated luxury resort compound" },
      { icon: "bi-flower1", title: "Aravalli Lawns", desc: "Breathtaking mountain backdrop" },
      { icon: "bi-sparkles", title: "Luxury Spa", desc: "Relaxation & bridal spa therapies" },
    ],
    spaces: [
      {
        name: "Grand Ballroom",
        type: "Indoor Banquet",
        capacity: "800 - 1,200 Floating",
        seating: "600 Seating",
        image: "/img/fiestro-destination-3.png",
      },
      {
        name: "Zoya Courtyard Lawn",
        type: "Outdoor Lawn",
        capacity: "1,000 - 1,800 Floating",
        seating: "800 Seating",
        image: "/img/fiestro-destination-5.png",
      },
    ],
  },
  "leela-palace-udaipur": {
    slug: "leela-palace-udaipur",
    name: "The Leela Palace, Udaipur",
    city: "Udaipur",
    state: "Rajasthan",
    address: "Lake Pichola, Udaipur, Rajasthan 313001",
    type: "Palace & Lakefront",
    rating: 4.9,
    reviewsCount: 160,
    rooms: "80+",
    capacityText: "800",
    budget: "₹60 Lakhs - ₹2.0 Cr",
    heroImage: "/img/udaipur-forest-img.png",
    galleryImages: [
      "/img/udaipur-forest-img.png",
      "/img/fiestro-destination-5.png",
      "/img/fiestro-destination-3.png",
      "/img/beach-img.png",
    ],
    description:
      "Standing majestically on the banks of Lake Pichola with views of the City Palace, The Leela Palace Udaipur is the epitome of lakeside luxury. Perfect for opulent destination weddings with boat entries and regal celebrations.",
    highlights: [
      "Panoramic views of Lake Pichola & City Palace",
      "Boat procession arrival for bride & groom",
      "Exquisite royal cuisine crafted by international master chefs",
    ],
    amenities: [
      { icon: "bi-water", title: "Lakefront View", desc: "Overlooking Lake Pichola" },
      { icon: "bi-building-fill-check", title: "Royal Suites", desc: "Lake view luxury suites" },
      { icon: "bi-cup-hot-fill", title: "Bespoke Menus", desc: "World class culinary spread" },
      { icon: "bi-shield-fill-check", title: "VIP Hospitality", desc: "Butler service & privacy" },
      { icon: "bi-flower1", title: "Lakeside Terrace", desc: "Sunset mandap backdrop" },
      { icon: "bi-sparkles", title: "ESPA Wellness", desc: "Pre-wedding pampering spa" },
    ],
    spaces: [
      {
        name: "Lake Lawn",
        type: "Lakeside Lawn",
        capacity: "400 - 800 Floating",
        seating: "350 Seating",
        image: "/img/udaipur-forest-img.png",
      },
      {
        name: "Guava Garden",
        type: "Outdoor Garden",
        capacity: "200 - 400 Floating",
        seating: "180 Seating",
        image: "/img/fiestro-destination-5.png",
      },
    ],
  },
};

const defaultVenueData = (slug: string): VenueData => {
  const formattedName = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return {
    slug,
    name: formattedName.includes("Anantara") ? "Anantara Jewel Bagh Jaipur" : formattedName,
    city: "Jaipur",
    state: "Rajasthan",
    address: "Tonk Rd, Beelwa, Sitapura, Manpur Nagalya, Jaipur, Rajasthan 303903",
    type: "Palace & Heritage",
    rating: 4.0,
    reviewsCount: 1208,
    rooms: "100+",
    capacityText: "2500",
    budget: "₹30 Lakhs - ₹80 Lakhs",
    heroImage: "/img/fiestro-destination-5.png",
    galleryImages: allVenuePhotos,
    description: `${formattedName} is a premier destination wedding venue known for its architectural splendor, lush landscapes, and royal Rajasthani hospitality. It provides dynamic spaces suited for sangeet, mehendi, and grand reception nights.`,
    highlights: [
      "Spacious outdoor lawns and elegant indoor banquet halls",
      "Customizable decor themes and stage setups",
      "Exceptional catering with local & international flavors",
      "Ample guest accommodation with modern amenities",
    ],
    amenities: [
      { icon: "bi-building-fill-check", title: "Guest Rooms", desc: "100+ well-appointed rooms" },
      { icon: "bi-cup-hot-fill", title: "Catering", desc: "Customizable wedding menus" },
      { icon: "bi-p-circle-fill", title: "Parking Space", desc: "Spacious parking area" },
      { icon: "bi-shield-fill-check", title: "Security & Service", desc: "24/7 hospitality team" },
      { icon: "bi-flower1", title: "Lush Lawns", desc: "Ideal for outdoor mandap setup" },
      { icon: "bi-music-note-beamed", title: "DJ / Music", desc: "Sound setups allowed" },
    ],
    spaces: [
      {
        name: "Main Royal Lawn",
        type: "Outdoor Lawn",
        capacity: "1,000 - 2,000 Floating",
        seating: "800 Seating",
        image: "/img/fiestro-destination-5.png",
      },
      {
        name: "Grand Palace Ballroom",
        type: "Indoor Banquet",
        capacity: "300 - 600 Floating",
        seating: "250 Seating",
        image: "/img/fiestro-destination-3.png",
      },
    ],
  };
};

const similarVenues = [
  {
    name: "Anantara Jewel Bagh Jaipur",
    city: "Jaipur",
    rooms: "100+",
    capacity: "2500",
    slug: "anantara-jewel-bagh-jaipur",
    img: "/img/fiestro-destination-5.png",
  },
  {
    name: "Rambagh Palace, Jaipur",
    city: "Jaipur",
    rooms: "100+",
    capacity: "2500",
    slug: "rambagh-palace-jaipur",
    img: "/img/fiestro-destination-5.png",
  },
  {
    name: "Fairmont Jaipur",
    city: "Jaipur",
    rooms: "245",
    capacity: "1800",
    slug: "fairmont-jaipur",
    img: "/img/fiestro-destination-3.png",
  },
];

const keyAmenitiesList = [
  [
    { title: "Swimming Pool", image: "/img/beach-img.png" },
    { title: "Fitness", image: "/img/luxury_hotel_room_1.jpg" },
    { title: "Spa", image: "/img/udaipur-forest-img.png" },
    { title: "Terrace Garden", image: "/img/goa-beach-landscape.png" },
  ],
  [
    { title: "Royal Catering", image: "/img/fiestro-destination-5.png" },
    { title: "Luxury Suites", image: "/img/fiestro-destination-3.png" },
    { title: "Helipad Access", image: "/img/jodhpur-tab-1.png" },
    { title: "Valet Parking", image: "/img/dubai-tab-1.png" },
  ],
  [
    { title: "24/7 Security", image: "/img/jaisalmer-killa.png" },
    { title: "Outdoor Mandap", image: "/img/fiestro-destination-4.png" },
    { title: "Bridal Suite", image: "/img/wedding-gallery-2.png" },
    { title: "Banquet Hall", image: "/img/wedding-gallery-3.png" },
  ],
];

const eventSpacesList = [
  {
    name: "Jai Bagh",
    image: "/img/fiestro-destination-5.png",
    desc: "Located just 19 km from Jaipur International Airport, Anantara Jewel Bagh Jaipur is your perfect destination for seamless meetings and events. With state-of-the-art facilities, modern event venues in Jaipur, flexible layouts and exquisite dining options, we cater to a wide range of indoor and outdoor functions, from corporate meetings to large conventions. Our dedicated events coordinator is here to take care of every need.",
    dimension: "36.6x32.6 m.",
    area: "36.6x32.6 m.",
    height: "36.6x32.6 m.",
  },
  {
    name: "Maharani Lawn",
    image: "/img/fiestro-destination-3.png",
    desc: "Located just 19 km from Jaipur International Airport, Anantara Jewel Bagh Jaipur is your perfect destination for seamless meetings and events. With state-of-the-art facilities, modern event venues in Jaipur, flexible layouts and exquisite dining options, we cater to a wide range of indoor and outdoor functions, from corporate meetings to large conventions. Our dedicated events coordinator is here to take care of every need.",
    dimension: "42.0x35.0 m.",
    area: "42.0x35.0 m.",
    height: "Outdoor",
  },
  {
    name: "Royal Ballroom",
    image: "/img/fiestro-destination-4.png",
    desc: "Located just 19 km from Jaipur International Airport, Anantara Jewel Bagh Jaipur is your perfect destination for seamless meetings and events. With state-of-the-art facilities, modern event venues in Jaipur, flexible layouts and exquisite dining options, we cater to a wide range of indoor and outdoor functions, from corporate meetings to large conventions. Our dedicated events coordinator is here to take care of every need.",
    dimension: "28.0x20.0 m.",
    area: "28.0x20.0 m.",
    height: "6.5 m.",
  },
  {
    name: "Sheesh Mahal",
    image: "/img/wedding-gallery-1.png",
    desc: "Located just 19 km from Jaipur International Airport, Anantara Jewel Bagh Jaipur is your perfect destination for seamless meetings and events. With state-of-the-art facilities, modern event venues in Jaipur, flexible layouts and exquisite dining options, we cater to a wide range of indoor and outdoor functions, from corporate meetings to large conventions. Our dedicated events coordinator is here to take care of every need.",
    dimension: "24.0x18.0 m.",
    area: "24.0x18.0 m.",
    height: "5.5 m.",
  },
  {
    name: "Poolside Pavilion",
    image: "/img/beach-img.png",
    desc: "Located just 19 km from Jaipur International Airport, Anantara Jewel Bagh Jaipur is your perfect destination for seamless meetings and events. With state-of-the-art facilities, modern event venues in Jaipur, flexible layouts and exquisite dining options, we cater to a wide range of indoor and outdoor functions, from corporate meetings to large conventions. Our dedicated events coordinator is here to take care of every need.",
    dimension: "50.0x40.0 m.",
    area: "50.0x40.0 m.",
    height: "Outdoor",
  },
  {
    name: "Zenith Garden",
    image: "/img/udaipur-forest-img.png",
    desc: "Located just 19 km from Jaipur International Airport, Anantara Jewel Bagh Jaipur is your perfect destination for seamless meetings and events. With state-of-the-art facilities, modern event venues in Jaipur, flexible layouts and exquisite dining options, we cater to a wide range of indoor and outdoor functions, from corporate meetings to large conventions. Our dedicated events coordinator is here to take care of every need.",
    dimension: "32.0x30.0 m.",
    area: "32.0x30.0 m.",
    height: "Outdoor",
  },
];

const hotelRoomsList = [
  { title: "Premier Room (335 sq.ft)", image: "/img/luxury_hotel_room_1.jpg", colClass: "col-12 col-lg-6" },
  { title: "Deluxe Family Room (495 Sq.ft)", image: "/img/luxury_hotel_room_2.jpg", colClass: "col-12 col-lg-6" },
  { title: "Deluxe Room (387 sq.ft)", image: "/img/luxury_hotel_room_2.jpg", colClass: "col-12 col-lg-6" },
  { title: "Premier Room (335 sq.ft)", image: "/img/luxury_hotel_room_1.jpg", colClass: "col-12 col-lg-6" },
];

const diningList = [
  {
    name: "Sheesh Mahal",
    image: "/img/wedding-gallery-1.png",
    desc: "Located just 19 km from Jaipur International Airport, Anantara Jewel Bagh Jaipur is your perfect destination for seamless meetings and events. With state-of-the-art facilities, modern event venues in Jaipur, flexible layouts and exquisite dining options, we cater to a wide range of indoor and outdoor functions, from corporate meetings to large conventions. Our dedicated events coordinator is here to take care of every need.",
  },
  {
    name: "Suryagarh Dining",
    image: "/img/fiestro-destination-5.png",
    desc: "Experience authentic royal Rajasthani dining at Suryagarh. Offering traditional thalis and international gourmet creations prepared by master chefs under grand chandeliers and live folk music.",
  },
  {
    name: "Royal Courtyard",
    image: "/img/fiestro-destination-3.png",
    desc: "An enchanting open-air dining space surrounded by jharokhas and illuminated fountains. Perfect for romantic candlelit dinners and grand wedding feast gatherings.",
  },
  {
    name: "Jharokha Lounge",
    image: "/img/beach-img.png",
    desc: "A relaxed rooftop lounge offering panoramic views of the pink city skyline, handcrafted cocktails, and woodfired artisan treats in a cozy royal ambiance.",
  },
];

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

function isDestinationSlug(slug: string): boolean {
  if (!slug) return false;
  const s = slug.toLowerCase().trim();
  if (KNOWN_DESTINATION_SLUGS.has(s)) return true;
  const venueKeywords = [
    "palace", "hotel", "resort", "villa", "bagh", "lawn", "inn", "marriott",
    "leela", "taj", "oberoi", "hyatt", "radisson", "clarks", "itc", "hilton",
    "fairmont", "anantara", "welcomhotel", "lemon-tree", "retreat", "suites",
    "haveli", "fort", "bhawan", "niwas"
  ];
  const hasVenueKeyword = venueKeywords.some((k) => s.includes(k));
  if (!hasVenueKeyword && !venueDatabaseBySlug[s]) {
    return true;
  }
  return false;
}

function isValidSchema(schema: any): boolean {
  if (!schema) return false;
  if (typeof schema === "string") {
    const trimmed = schema.trim();
    if (!trimmed || trimmed === "{}" || trimmed === "[]") return false;
    try {
      const parsed = JSON.parse(trimmed);
      return isValidSchema(parsed);
    } catch {
      return false;
    }
  }
  if (typeof schema === "object") {
    if (Array.isArray(schema)) {
      return schema.length > 0;
    }
    const keys = Object.keys(schema);
    if (keys.length === 0) return false;
    return Boolean(schema["@context"] || schema["@graph"] || schema["@type"]);
  }
  return false;
}

export default function VenueDetailClient({ slug, initialVenue }: { slug: string; initialVenue?: any }) {
  const [liveVenue, setLiveVenue] = useState<any | null>(initialVenue || null);
  const [similarVenuesList, setSimilarVenuesList] = useState<any[]>([]);

  useEffect(() => {
    let isMounted = true;
    async function loadDynamicVenue() {
      if (!initialVenue || (initialVenue.slug !== slug && initialVenue.id !== slug)) {
        try {
          const data = await fetchVenueBySlug(slug);
          if (isMounted && data) {
            setLiveVenue(data);
          }
        } catch (err) {
          console.warn("Dynamic venue fetch failed, using fallback:", err);
        }
      }
    }
    loadDynamicVenue();
    return () => {
      isMounted = false;
    };
  }, [slug, initialVenue]);

  useEffect(() => {
    if (liveVenue?.seo_title && typeof document !== "undefined") {
      document.title = liveVenue.seo_title;
    }
  }, [liveVenue?.seo_title]);

  useEffect(() => {
    async function loadSimilar() {
      if (liveVenue?.city) {
        try {
          const items = await fetchSimilarVenues(liveVenue.city, liveVenue.id, 4);
          if (items && items.length > 0) {
            setSimilarVenuesList(
              items.map((v) => ({
                name: v.name,
                slug: v.slug,
                img: v.hero_image || "/img/fiestro-destination-5.png",
                rating: v.rating,
                rooms: v.rooms_count,
                capacity: v.capacity_text,
              }))
            );
          }
        } catch (err) {
          console.warn("Failed to load similar venues:", err);
        }
      }
    }
    loadSimilar();
  }, [liveVenue]);

  // If no live venue and not in hardcoded database, or if no hotel name is configured, show 404
  if (!liveVenue && !venueDatabaseBySlug[slug]) {
    notFound();
  }

  if (liveVenue && (!liveVenue.name || !String(liveVenue.name).trim())) {
    notFound();
  }

  const venue: VenueData = liveVenue
    ? {
      slug: liveVenue.slug,
      name: liveVenue.name,
      city: liveVenue.city,
      state: liveVenue.state,
      address: liveVenue.address || `${liveVenue.city}, ${liveVenue.state}`,
      type: liveVenue.venue_type || "Palace & Heritage",
      rating: typeof liveVenue.rating === "number" ? liveVenue.rating : 4.8,
      reviewsCount: typeof liveVenue.reviews_count === "number" ? liveVenue.reviews_count : 120,
      rooms: liveVenue.rooms_count || "100+",
      capacityText: liveVenue.capacity_text || `${liveVenue.max_capacity} Guests`,
      budget: liveVenue.budget_text || "₹50 Lakhs+",
      heroImage: (typeof liveVenue.hero_image === "string" && liveVenue.hero_image.trim()) || "/img/fiestro-destination-5.png",
      galleryImages: extractImageUrls(liveVenue.gallery_images),
      description: stripHtmlTags(liveVenue.overview || ""),
      highlights:
        Array.isArray(liveVenue.highlights) && liveVenue.highlights.length > 0
          ? liveVenue.highlights.map((hl: any) => stripHtmlTags(String(hl)))
          : [
            "Over 47 acres of lush royal gardens & courtyards",
            "Spacious multi-tiered banquet halls and royal terraces",
            "Exquisite royal Indian & international gourmet dining",
            "Dedicated master wedding planners & concierge team",
          ],
      amenities:
        Array.isArray(liveVenue.amenities) && liveVenue.amenities.length > 0
          ? liveVenue.amenities.map((a: any) => ({
            icon: a.icon || "bi-building-fill-check",
            title: stripHtmlTags(a.title || ""),
            desc: stripHtmlTags(a.title || ""),
          }))
          : [],
      spaces:
        Array.isArray(liveVenue.event_spaces) && liveVenue.event_spaces.length > 0
          ? liveVenue.event_spaces.map((s: any) => ({
            name: stripHtmlTags(s.name || ""),
            type: "Event Space",
            capacity: "1,500 - 2,500 Floating",
            seating: "1,000 Seating",
            image: s.image_url || "/img/fiestro-destination-5.png",
          }))
          : [],
      videoUrl: liveVenue.video_url || liveVenue.youtube_url || undefined,
      videoTitle: liveVenue.video_title || undefined,
      videoDescription: liveVenue.video_description || undefined,
      videoThumbnail: liveVenue.video_thumbnail || undefined,
    }
    : venueDatabaseBySlug[slug];

  if (!venue || !venue.name || !String(venue.name).trim()) {
    notFound();
  }

  const amenitiesList: Array<{ title: string; image: string }> = useMemo(() => {
    let rawAmenities = liveVenue ? liveVenue.amenities : null;

    if (!liveVenue && venueDatabaseBySlug[slug]?.amenities) {
      rawAmenities = venueDatabaseBySlug[slug].amenities;
    }

    if (typeof rawAmenities === "string") {
      try {
        rawAmenities = JSON.parse(rawAmenities);
      } catch {
        rawAmenities = null;
      }
    }

    if (Array.isArray(rawAmenities) && rawAmenities.length > 0) {
      return rawAmenities
        .filter(Boolean)
        .map((a: any) => ({
          title: stripHtmlTags(typeof a === "string" ? a : a.title || a.name || ""),
          image: (typeof a === "object" && (a.image_url || a.image || a.img)) || "/img/beach-img.png",
        }))
        .filter((item) => item.title && item.title.trim().length > 0);
    }

    return [];
  }, [liveVenue, slug]);

  const displayEventSpaces =
    liveVenue
      ? (Array.isArray(liveVenue.event_spaces) ? liveVenue.event_spaces : []).map((s: any) => ({
        name: s.name,
        image: s.image_url || "/img/fiestro-destination-5.png",
        desc: s.description || "",
        dimension: s.dimension || "36.6x32.6 m.",
        area: s.area || "36.6x32.6 m.",
        height: s.height || "Outdoor",
      }))
      : eventSpacesList;

  const displayHotelRooms =
    liveVenue
      ? (Array.isArray(liveVenue.hotel_rooms) ? liveVenue.hotel_rooms : []).map((r: any) => ({
        title: r.title,
        image: r.image_url || "/img/luxury_hotel_room_1.jpg",
        colClass: "col-12 col-lg-6",
      }))
      : hotelRoomsList.map((r: any) => ({ ...r, colClass: "col-12 col-lg-6" }));

  const displayDining =
    liveVenue
      ? (Array.isArray(liveVenue.dining_places) ? liveVenue.dining_places : []).map((d: any) => ({
        name: d.name,
        image: d.image_url || "/img/wedding-gallery-1.png",
        desc: d.description || "",
        button_text: d.button_text || "View details",
        button_url: d.button_url || "#",
      }))
      : diningList;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventDate: "",
    guestCount: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const thumbTrackRef = useRef<HTMLDivElement | null>(null);

  // Unify all photos into a single clean list for lightbox navigation (hero + gallery + fallback photos, unique)
  // Unify venue heroImage + galleryImages into a single clean list for lightbox navigation (only photos added to venue)
  const allPhotos: string[] = useMemo(() => {
    const list = [venue.heroImage, ...(venue.galleryImages || [])].filter(Boolean);
    return Array.from(new Set(list));
  }, [venue.heroImage, venue.galleryImages]);

  // Gallery photos added specifically to this venue
  const galleryList = useMemo(() => {
    return (venue.galleryImages || []).filter(Boolean);
  }, [venue.galleryImages]);

  const nextPhoto = useCallback(() => {
    setActivePhotoIndex((prev) => (prev + 1) % allPhotos.length);
  }, [allPhotos.length]);

  const prevPhoto = useCallback(() => {
    setActivePhotoIndex((prev) => (prev - 1 + allPhotos.length) % allPhotos.length);
  }, [allPhotos.length]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (!showGalleryModal) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        nextPhoto();
      } else if (e.key === "ArrowLeft") {
        prevPhoto();
      } else if (e.key === "Escape") {
        setShowGalleryModal(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showGalleryModal, nextPhoto, prevPhoto]);

  // Auto-scroll active thumbnail into view
  useEffect(() => {
    if (!showGalleryModal || !thumbTrackRef.current) return;
    const activeEl = thumbTrackRef.current.children[activePhotoIndex] as HTMLElement;
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }, [activePhotoIndex, showGalleryModal]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 50) {
      nextPhoto();
    } else if (diff < -50) {
      prevPhoto();
    }
    setTouchStartX(null);
  };

  const [isOverviewExpanded, setIsOverviewExpanded] = useState(false);
  const [activeAmenityIdx, setActiveAmenityIdx] = useState(0);
  const amenityScrollRef = useRef<HTMLDivElement | null>(null);
  const amenityWheelLockRef = useRef(false);

  // Mouse Drag-to-Scroll refs
  const amenityIsDownRef = useRef(false);
  const amenityStartXRef = useRef(0);
  const amenityScrollLeftRef = useRef(0);
  const amenityIsDraggingRef = useRef(false);

  const handleAmenityScroll = () => {
    if (amenityScrollRef.current) {
      const container = amenityScrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      if (card) {
        const gap = 20;
        const step = card.offsetWidth + gap;
        const newIdx = Math.round(container.scrollLeft / step);
        setActiveAmenityIdx(Math.max(0, newIdx));
      }
    }
  };

  const handleScrollToAmenity = (dotIdx: number) => {
    if (amenityScrollRef.current) {
      const container = amenityScrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      if (card) {
        const gap = 20;
        const step = card.offsetWidth + gap;
        container.scrollTo({ left: step * dotIdx, behavior: "smooth" });
      }
      setActiveAmenityIdx(dotIdx);
    }
  };

  // Mouse Wheel Smooth Horizontal Scroll for Key Amenities
  useEffect(() => {
    const slider = amenityScrollRef.current;
    if (!slider) return;

    let wheelTimeout: NodeJS.Timeout | null = null;

    const onWheel = (e: WheelEvent) => {
      if (amenitiesList.length <= 4) return;
      // If user is performing native horizontal gesture (trackpad deltaX), let browser handle it
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        return;
      }

      const firstCard = slider.firstElementChild as HTMLElement;
      if (!firstCard) return;
      const gap = 20;
      const cardStep = firstCard.offsetWidth + gap;
      const maxScroll = slider.scrollWidth - slider.clientWidth;
      if (maxScroll <= 0) return;

      const currentIndex = Math.max(0, Math.round(slider.scrollLeft / cardStep));

      // Wheel Down -> Scroll Right
      if (e.deltaY > 10) {
        if (slider.scrollLeft < maxScroll - 4) {
          e.preventDefault();
          if (!amenityWheelLockRef.current) {
            amenityWheelLockRef.current = true;
            const nextIdx = currentIndex + 1;
            setActiveAmenityIdx(nextIdx);
            slider.scrollTo({
              left: nextIdx * cardStep,
              behavior: "smooth",
            });
            if (wheelTimeout) clearTimeout(wheelTimeout);
            wheelTimeout = setTimeout(() => {
              amenityWheelLockRef.current = false;
            }, 300);
          }
        }
      } else if (e.deltaY < -10) {
        // Wheel Up -> Scroll Left
        if (slider.scrollLeft > 4) {
          e.preventDefault();
          if (!amenityWheelLockRef.current) {
            amenityWheelLockRef.current = true;
            const prevIdx = Math.max(0, currentIndex - 1);
            setActiveAmenityIdx(prevIdx);
            slider.scrollTo({
              left: prevIdx * cardStep,
              behavior: "smooth",
            });
            if (wheelTimeout) clearTimeout(wheelTimeout);
            wheelTimeout = setTimeout(() => {
              amenityWheelLockRef.current = false;
            }, 300);
          }
        }
      }
    };

    slider.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      slider.removeEventListener("wheel", onWheel);
      if (wheelTimeout) clearTimeout(wheelTimeout);
    };
  }, [amenitiesList.length]);

  // Mouse Drag-to-Scroll handlers
  const handleAmenityMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !amenityScrollRef.current) return;
    amenityIsDownRef.current = true;
    amenityIsDraggingRef.current = false;
    amenityStartXRef.current = e.pageX - amenityScrollRef.current.offsetLeft;
    amenityScrollLeftRef.current = amenityScrollRef.current.scrollLeft;

    amenityScrollRef.current.style.scrollBehavior = "auto";
    amenityScrollRef.current.style.cursor = "grabbing";
    amenityScrollRef.current.style.userSelect = "none";
  };

  const handleAmenityMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!amenityIsDownRef.current || !amenityScrollRef.current) return;
    const x = e.pageX - amenityScrollRef.current.offsetLeft;
    const walk = x - amenityStartXRef.current;
    if (Math.abs(walk) > 5) {
      amenityIsDraggingRef.current = true;
    }
    amenityScrollRef.current.scrollLeft = amenityScrollLeftRef.current - walk;
  };

  const endAmenityDrag = () => {
    if (!amenityIsDownRef.current || !amenityScrollRef.current) return;
    amenityIsDownRef.current = false;
    const container = amenityScrollRef.current;

    container.style.scrollBehavior = "smooth";
    container.style.cursor = "grab";
    container.style.removeProperty("user-select");

    const firstCard = container.firstElementChild as HTMLElement;
    if (firstCard) {
      const gap = 20;
      const cardStep = firstCard.offsetWidth + gap;
      const newIdx = Math.round(container.scrollLeft / cardStep);
      setActiveAmenityIdx(Math.max(0, newIdx));
    }
  };

  // Mobile slider states for Event Space, Hotel Rooms, and Dining
  const [activeSpaceSlide, setActiveSpaceSlide] = useState(0);
  const mobileSpaceScrollRef = useRef<HTMLDivElement | null>(null);

  const [activeRoomSlide, setActiveRoomSlide] = useState(0);
  const [canScrollRoomsLeft, setCanScrollRoomsLeft] = useState(false);
  const [canScrollRoomsRight, setCanScrollRoomsRight] = useState(true);
  const [hoveredRoomArrow, setHoveredRoomArrow] = useState<"prev" | "next" | null>(null);
  const mobileRoomScrollRef = useRef<HTMLDivElement | null>(null);
  const desktopRoomScrollRef = useRef<HTMLDivElement | null>(null);

  const updateRoomArrows = () => {
    const el = desktopRoomScrollRef.current;
    if (!el) return;
    setCanScrollRoomsLeft(el.scrollLeft > 2);
    setCanScrollRoomsRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  };

  const scrollDesktopRooms = (dir: "prev" | "next") => {
    const el = desktopRoomScrollRef.current;
    if (!el) return;
    const step = el.clientWidth / 3 + 7;
    el.scrollBy({ left: dir === "next" ? step : -step, behavior: "smooth" });
  };

  const [activeDiningSlide, setActiveDiningSlide] = useState(0);
  const mobileDiningScrollRef = useRef<HTMLDivElement | null>(null);

  const handleSpaceScroll = () => {
    const el = mobileSpaceScrollRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement;
    const cardWidth = card ? card.offsetWidth + 16 : 1;
    const slideIndex = Math.min(
      displayEventSpaces.length - 1,
      Math.max(0, Math.round(el.scrollLeft / cardWidth))
    );
    setActiveSpaceSlide(slideIndex);
  };

  const scrollToSpaceSlide = (idx: number) => {
    setActiveSpaceSlide(idx);
    const el = mobileSpaceScrollRef.current;
    if (!el) return;
    const targetCard = el.children[idx] as HTMLElement;
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  };

  const handleRoomScroll = () => {
    const el = mobileRoomScrollRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement;
    const cardWidth = card ? card.offsetWidth + 16 : 1;
    const slideIndex = Math.min(
      displayHotelRooms.length - 1,
      Math.max(0, Math.round(el.scrollLeft / cardWidth))
    );
    setActiveRoomSlide(slideIndex);
  };

  const scrollToRoomSlide = (idx: number) => {
    setActiveRoomSlide(idx);
    const el = mobileRoomScrollRef.current;
    if (!el) return;
    const targetCard = el.children[idx] as HTMLElement;
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  };

  const handleDiningMobileScroll = () => {
    const el = mobileDiningScrollRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement;
    const cardWidth = card ? card.offsetWidth + 16 : 1;
    const slideIndex = Math.min(
      displayDining.length - 1,
      Math.max(0, Math.round(el.scrollLeft / cardWidth))
    );
    setActiveDiningSlide(slideIndex);
  };

  const scrollToDiningMobileSlide = (idx: number) => {
    setActiveDiningSlide(idx);
    const el = mobileDiningScrollRef.current;
    if (!el) return;
    const targetCard = el.children[idx] as HTMLElement;
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  };

  const [visibleSpaceCount, setVisibleSpaceCount] = useState(3);
  const [activeDiningIdx, setActiveDiningIdx] = useState(0);
  const activeDiningIdxRef = useRef(activeDiningIdx);
  activeDiningIdxRef.current = activeDiningIdx;
  const diningContainerRef = useRef<HTMLDivElement | null>(null);
  const videoSectionRef = useRef<HTMLDivElement | null>(null);

  // Smooth wheel scroll for Dining section:
  // Smoothly advances cards with measured pacing on both mouse wheel and trackpads,
  // absorbing trackpad inertia momentum during cooldown so user never overshoots to the bottom.
  useEffect(() => {
    const container = diningContainerRef.current;
    if (!container) return;

    let isCooldown = false;
    let accumulatedDelta = 0;
    let cooldownTimer: NodeJS.Timeout | null = null;
    let idleTimer: NodeJS.Timeout | null = null;

    const startCooldown = (ms: number) => {
      isCooldown = true;
      accumulatedDelta = 0;
      if (cooldownTimer) clearTimeout(cooldownTimer);
      cooldownTimer = setTimeout(() => {
        isCooldown = false;
        accumulatedDelta = 0;
      }, ms);
    };

    const onWheelHandler = (e: WheelEvent) => {
      const totalSlides = displayDining.length;
      if (totalSlides <= 1) return;

      const currentIdx = activeDiningIdxRef.current;
      const isScrollingDown = e.deltaY > 0;
      const isScrollingUp = e.deltaY < 0;

      // Always absorb leftover momentum while in cooldown so inertia never skips slides
      // or flings the page down to the bottom form after hitting the last dining card.
      if (isCooldown) {
        if (
          (isScrollingDown && currentIdx <= totalSlides - 1) ||
          (isScrollingUp && currentIdx >= 0)
        ) {
          e.preventDefault();
        }
        accumulatedDelta = 0;
        return;
      }

      // Leaving first slide upwards -> let page scroll naturally back up
      if (isScrollingUp && currentIdx === 0) {
        accumulatedDelta = 0;
        return;
      }

      // Scrolling down past the last dining slide -> smoothly land on the Video section right below
      if (isScrollingDown && currentIdx >= totalSlides - 1) {
        e.preventDefault();
        accumulatedDelta += e.deltaY;

        if (idleTimer) clearTimeout(idleTimer);
        idleTimer = setTimeout(() => {
          accumulatedDelta = 0;
        }, 150);

        if (accumulatedDelta >= 35) {
          startCooldown(750);
          if (videoSectionRef.current) {
            const top =
              videoSectionRef.current.getBoundingClientRect().top +
              window.scrollY -
              96;
            window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
          }
        }
        return;
      }

      // Trap wheel scroll in dining section while browsing intermediate slides
      e.preventDefault();

      accumulatedDelta += e.deltaY;

      // Reset accumulated delta if user pauses without reaching threshold
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        accumulatedDelta = 0;
      }, 150);

      const THRESHOLD = 65;

      if (accumulatedDelta >= THRESHOLD && currentIdx < totalSlides - 1) {
        startCooldown(700);
        setActiveDiningIdx((prev) => Math.min(totalSlides - 1, prev + 1));
      } else if (accumulatedDelta <= -THRESHOLD && currentIdx > 0) {
        startCooldown(700);
        setActiveDiningIdx((prev) => Math.max(0, prev - 1));
      }
    };

    container.addEventListener("wheel", onWheelHandler, { passive: false });

    return () => {
      container.removeEventListener("wheel", onWheelHandler);
      if (cooldownTimer) clearTimeout(cooldownTimer);
      if (idleTimer) clearTimeout(idleTimer);
    };
  }, [displayDining.length]);

  // Prevent double scrollbar by locking body scroll when modal is open
  useEffect(() => {
    if (showGalleryModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showGalleryModal]);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        phone: "",
        email: "",
        eventDate: "",
        guestCount: "",
        message: "",
      });
    }, 4000);
  };

  return (
    <div className="min-vh-100 bg-white py-4 venue-detail-page">
      {/* Dynamic Schema: Uses custom_schema from Admin CMS if present, or computes rich EventVenue + FAQPage JSON-LD */}
      <PageJsonLd
        schema={
          isValidSchema(liveVenue?.custom_schema) ? liveVenue.custom_schema : {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": ["EventVenue", "Hotel", "LocalBusiness"],
                "@id": `${liveVenue?.canonical_url || `https://fiestroevents.com/venues/${venue.slug}`}#venue`,
                url: liveVenue?.canonical_url || `https://fiestroevents.com/venues/${venue.slug}`,
                name: venue.name,
                description:
                  liveVenue?.meta_description ||
                  stripHtmlTags(venue.description) ||
                  `Plan your dream wedding at ${venue.name}, ${venue.city}. Luxury destination wedding packages, lawns, and banquet details.`,
                image: [
                  venue.heroImage,
                  ...(Array.isArray(venue.galleryImages) ? venue.galleryImages : []),
                ].filter(Boolean),
                address: {
                  "@type": "PostalAddress",
                  streetAddress: venue.address || undefined,
                  addressLocality: venue.city,
                  addressRegion: venue.state,
                  addressCountry: "IN",
                },
                telephone: "+91-7838426565",
                priceRange: venue.budget || "₹50 Lakhs+",
                aggregateRating: venue.rating
                  ? {
                    "@type": "AggregateRating",
                    bestRating: "5",
                    ratingValue: Number(venue.rating) || 4.8,
                    reviewCount: venue.reviewsCount || 45,
                    worstRating: "1",
                  }
                  : undefined,
                ...(Array.isArray(liveVenue?.event_spaces) && liveVenue.event_spaces.length > 0
                  ? {
                    containsPlace: liveVenue.event_spaces.map((s: any) => ({
                      "@type": "Place",
                      name: s.name,
                      description: s.description || undefined,
                      maximumAttendeeCapacity: s.capacity || s.dimension || s.area || undefined,
                    })),
                  }
                  : {}),
                ...(Array.isArray(liveVenue?.amenities) && liveVenue.amenities.length > 0
                  ? {
                    amenityFeature: liveVenue.amenities.map((a: any) => ({
                      "@type": "LocationFeatureSpecification",
                      name: stripHtmlTags(a.title || ""),
                      value: true,
                    })),
                  }
                  : {}),
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: "https://fiestroevents.com",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Venues",
                    item: "https://fiestroevents.com/venues",
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: venue.name,
                    item: liveVenue?.canonical_url || `https://fiestroevents.com/venues/${venue.slug}`,
                  },
                ],
              },
              ...(Array.isArray(liveVenue?.faqs) && liveVenue.faqs.length > 0
                ? [
                  {
                    "@id": `${liveVenue?.canonical_url || `https://fiestroevents.com/venues/${venue.slug}`}#faq`,
                    "@type": "FAQPage",
                    mainEntity: liveVenue.faqs.map((f: any) => ({
                      "@type": "Question",
                      name: f.question,
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: stripHtmlTags(f.answer || ""),
                      },
                    })),
                  },
                ]
                : []),
            ],
          }
        }
      />
      {/* 
        =========================================================
        FIGMA EXACT HEADER DESIGN SECTION
        =========================================================
      */}
      <section className="top-bottom-space bg-white text-center venue-figma-header ">
        <div className="container-width">
          {/* Main Title (Futura LT, 36px, Weight 400, #232323) */}
          <h1
            className="mb-2 text-center"
            style={{
              fontWeight: 400,
              fontSize: "36px",
              lineHeight: "100%",
              color: "#232323",
              letterSpacing: "0px",
            }}
          >
            {venue.name}
          </h1>

          {/* Venue Info Bar (Location, Rooms, Capacity, Rating with Dividers) */}
          <div className="venue-hero-info-bar">
            {/* Location */}
            <div className="venue-hero-location-item">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#232323"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="flex-shrink-0"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{venue.address}</span>
            </div>

            {/* Vertical Divider */}
            <span className="venue-hero-divider location-divider" aria-hidden="true" />

            {/* Bed Icon & Rooms */}
            <div className="venue-hero-stat-item">
              <img
                src="/Rooms.svg"
                alt="Rooms"
                width={20}
                height={20}
                style={{ display: "inline-block", verticalAlign: "middle" }}
              />
              <span>{venue.rooms}</span>
            </div>

            {/* Vertical Divider */}
            <span className="venue-hero-divider" aria-hidden="true" />

            {/* Capacity / People Icon */}
            <div className="venue-hero-stat-item">
              <img
                src="/capacity-icon.svg"
                alt="Capacity"
                width={20}
                height={20}
                style={{ display: "inline-block", verticalAlign: "middle" }}
              />
              <span>{venue.capacityText}</span>
            </div>

            {/* Vertical Divider */}
            <span className="venue-hero-divider" aria-hidden="true" />

            {/* Star Rating & Reviews Count */}
            <div className="venue-hero-stat-item">
              <i className="bi bi-star-fill text-warning fs-5"></i>
              <span className="fw-bold">{venue.rating.toFixed(1)}</span>
              <span className="text-muted" style={{ fontWeight: 400, color: "#6B7280" }}>
                ({venue.reviewsCount} Reviews)
              </span>
            </div>
          </div>

          {/* Plan My Wedding Button (269px x 46px, Exact Figma Specs) */}
          <div className="d-flex justify-content-center mt-3">
            <a
              href="#inquiry-form"
              className="btn text-white text-decoration-none shadow-sm"
              style={{
                background: "linear-gradient(90deg, #FF875C 0%, #EB531C 100%)",
                border: "2px solid #FF672F",
                borderRadius: "50px",
                boxShadow: "0px 2px 36px rgba(0, 0, 0, 0.12)",
                width: "269px",
                height: "46px",
                fontSize: "16px",
                fontWeight: 500,

                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              Plan My Wedding
            </a>
          </div>
        </div>
      </section>
      {/* 
        =========================================================
        GALLERY SHOWCASE SECTION (1 Large + 4 Sub-images 2x2 Grid)
        =========================================================
      */}
      <section className="top-bottom-space bg-white venue-gallery-section spacing-margin">
        <div className="container-width">
          <div className="row g-3">
            {/* Left Column: Large Main Photo */}
            <div className={galleryList.length > 0 ? "col-12 col-lg-6" : "col-12"}>
              <div
                className="position-relative overflow-hidden shadow-sm h-100"
                style={{ minHeight: "400px", borderRadius: "18px", cursor: "pointer" }}
                onClick={() => {
                  const idx = allPhotos.indexOf(venue.heroImage);
                  setActivePhotoIndex(idx >= 0 ? idx : 0);
                  setShowGalleryModal(true);
                }}
              >
                <Image
                  src={venue.heroImage}
                  alt={venue.name}
                  fill
                  priority
                  sizes={galleryList.length > 0 ? "(max-width: 992px) 100vw, 50vw" : "100vw"}
                  style={{ objectFit: "cover" }}
                />
                {galleryList.length === 0 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePhotoIndex(0);
                      setShowGalleryModal(true);
                    }}
                    className="venue-show-photos-btn btn bg-white shadow-sm rounded-pill position-absolute border-0"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="flex-shrink-0"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                    <span>Show all photos</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Column: Only photos added through gallery */}
            {galleryList.length > 0 && (
              <div className="col-12 col-lg-6">
                {/* Case 1: Exactly 1 gallery photo */}
                {galleryList.length === 1 && (
                  <div
                    className="position-relative overflow-hidden shadow-sm h-100"
                    style={{ minHeight: "400px", borderRadius: "18px", cursor: "pointer" }}
                    onClick={() => {
                      const idx = allPhotos.indexOf(galleryList[0]);
                      setActivePhotoIndex(idx >= 0 ? idx : 0);
                      setShowGalleryModal(true);
                    }}
                  >
                    <Image
                      src={galleryList[0]}
                      alt={`${venue.name} gallery 1`}
                      fill
                      sizes="(max-width: 992px) 100vw, 50vw"
                      style={{ objectFit: "cover" }}
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePhotoIndex(0);
                        setShowGalleryModal(true);
                      }}
                      className="venue-show-photos-btn btn bg-white shadow-sm rounded-pill position-absolute border-0"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#3B82F6"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="flex-shrink-0"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <polyline points="21 15 16 10 5 21" />
                      </svg>
                      <span>Show all photos</span>
                    </button>
                  </div>
                )}

                {/* Case 2: Exactly 2 gallery photos */}
                {galleryList.length === 2 && (
                  <div className="d-flex flex-column gap-3 h-100">
                    <div
                      className="position-relative overflow-hidden shadow-sm flex-fill"
                      style={{ minHeight: "192px", borderRadius: "18px", cursor: "pointer" }}
                      onClick={() => {
                        const idx = allPhotos.indexOf(galleryList[0]);
                        setActivePhotoIndex(idx >= 0 ? idx : 0);
                        setShowGalleryModal(true);
                      }}
                    >
                      <Image
                        src={galleryList[0]}
                        alt={`${venue.name} gallery 1`}
                        fill
                        sizes="(max-width: 992px) 100vw, 50vw"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <div
                      className="position-relative overflow-hidden shadow-sm flex-fill"
                      style={{ minHeight: "192px", borderRadius: "18px", cursor: "pointer" }}
                      onClick={() => {
                        const idx = allPhotos.indexOf(galleryList[1]);
                        setActivePhotoIndex(idx >= 0 ? idx : 1);
                        setShowGalleryModal(true);
                      }}
                    >
                      <Image
                        src={galleryList[1]}
                        alt={`${venue.name} gallery 2`}
                        fill
                        sizes="(max-width: 992px) 100vw, 50vw"
                        style={{ objectFit: "cover" }}
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActivePhotoIndex(0);
                          setShowGalleryModal(true);
                        }}
                        className="venue-show-photos-btn btn bg-white shadow-sm rounded-pill position-absolute border-0"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#3B82F6"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="flex-shrink-0"
                        >
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                          <circle cx="8.5" cy="8.5" r="1.5" />
                          <polyline points="21 15 16 10 5 21" />
                        </svg>
                        <span>Show all photos</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Case 3: Exactly 3 gallery photos */}
                {galleryList.length === 3 && (
                  <div className="row g-3 h-100">
                    <div className="col-6">
                      <div
                        className="position-relative overflow-hidden shadow-sm"
                        style={{ height: "192px", borderRadius: "18px", cursor: "pointer" }}
                        onClick={() => {
                          const idx = allPhotos.indexOf(galleryList[0]);
                          setActivePhotoIndex(idx >= 0 ? idx : 0);
                          setShowGalleryModal(true);
                        }}
                      >
                        <Image
                          src={galleryList[0]}
                          alt={`${venue.name} gallery 1`}
                          fill
                          sizes="25vw"
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                    </div>
                    <div className="col-6">
                      <div
                        className="position-relative overflow-hidden shadow-sm"
                        style={{ height: "192px", borderRadius: "18px", cursor: "pointer" }}
                        onClick={() => {
                          const idx = allPhotos.indexOf(galleryList[1]);
                          setActivePhotoIndex(idx >= 0 ? idx : 1);
                          setShowGalleryModal(true);
                        }}
                      >
                        <Image
                          src={galleryList[1]}
                          alt={`${venue.name} gallery 2`}
                          fill
                          sizes="25vw"
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                    </div>
                    <div className="col-12">
                      <div
                        className="position-relative overflow-hidden shadow-sm"
                        style={{ height: "192px", borderRadius: "18px", cursor: "pointer" }}
                        onClick={() => {
                          const idx = allPhotos.indexOf(galleryList[2]);
                          setActivePhotoIndex(idx >= 0 ? idx : 2);
                          setShowGalleryModal(true);
                        }}
                      >
                        <Image
                          src={galleryList[2]}
                          alt={`${venue.name} gallery 3`}
                          fill
                          sizes="50vw"
                          style={{ objectFit: "cover" }}
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActivePhotoIndex(0);
                            setShowGalleryModal(true);
                          }}
                          className="venue-show-photos-btn btn bg-white shadow-sm rounded-pill position-absolute border-0"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#3B82F6"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="flex-shrink-0"
                          >
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <polyline points="21 15 16 10 5 21" />
                          </svg>
                          <span>Show all photos</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Case 4: 4 or more gallery photos (2x2 Grid) */}
                {galleryList.length >= 4 && (
                  <div className="row g-3">
                    {/* Top Left */}
                    <div className="col-6">
                      <div
                        className="position-relative overflow-hidden shadow-sm"
                        style={{ height: "192px", borderRadius: "18px", cursor: "pointer" }}
                        onClick={() => {
                          const idx = allPhotos.indexOf(galleryList[0]);
                          setActivePhotoIndex(idx >= 0 ? idx : 0);
                          setShowGalleryModal(true);
                        }}
                      >
                        <Image
                          src={galleryList[0]}
                          alt={`${venue.name} photo 2`}
                          fill
                          sizes="25vw"
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                    </div>

                    {/* Top Right */}
                    <div className="col-6">
                      <div
                        className="position-relative overflow-hidden shadow-sm"
                        style={{ height: "192px", borderRadius: "18px", cursor: "pointer" }}
                        onClick={() => {
                          const idx = allPhotos.indexOf(galleryList[1]);
                          setActivePhotoIndex(idx >= 0 ? idx : 1);
                          setShowGalleryModal(true);
                        }}
                      >
                        <Image
                          src={galleryList[1]}
                          alt={`${venue.name} photo 3`}
                          fill
                          sizes="25vw"
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                    </div>

                    {/* Bottom Left */}
                    <div className="col-6">
                      <div
                        className="position-relative overflow-hidden shadow-sm"
                        style={{ height: "192px", borderRadius: "18px", cursor: "pointer" }}
                        onClick={() => {
                          const idx = allPhotos.indexOf(galleryList[2]);
                          setActivePhotoIndex(idx >= 0 ? idx : 2);
                          setShowGalleryModal(true);
                        }}
                      >
                        <Image
                          src={galleryList[2]}
                          alt={`${venue.name} photo 4`}
                          fill
                          sizes="25vw"
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                    </div>

                    {/* Bottom Right with 'Show all photos' Pill Button Overlay */}
                    <div className="col-6">
                      <div
                        className="position-relative overflow-hidden shadow-sm"
                        style={{ height: "192px", borderRadius: "18px", cursor: "pointer" }}
                        onClick={() => {
                          const idx = allPhotos.indexOf(galleryList[3]);
                          setActivePhotoIndex(idx >= 0 ? idx : 3);
                          setShowGalleryModal(true);
                        }}
                      >
                        <Image
                          src={galleryList[3]}
                          alt={`${venue.name} photo 5`}
                          fill
                          sizes="25vw"
                          style={{ objectFit: "cover" }}
                        />

                        {/* Show All Photos Floating Pill Button (Single line, no break) */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActivePhotoIndex(0);
                            setShowGalleryModal(true);
                          }}
                          className="venue-show-photos-btn btn bg-white shadow-sm rounded-pill position-absolute border-0"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#3B82F6"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="flex-shrink-0"
                          >
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <polyline points="21 15 16 10 5 21" />
                          </svg>
                          <span>Show all photos</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 
        =========================================================
        OVERVIEW SECTION (Figma Specs: Futura LT 32px, Jost 16px)
        =========================================================
      */}
      <section className="top-bottom-space bg-white venue-overview-section spacing-margin">
        <div className="container-width">
          {/* Heading (Futura LT, 32px, Weight 400, #232323) */}
          <h2
            className="mb-3 mt-3"
            style={{
              fontWeight: 400,
              fontSize: "32px",
              lineHeight: "23px",
              color: "#232323",
            }}
          >
            Overview
          </h2>

          {/* Dynamic Overview Text */}
          <div
            className="mb-3"
            style={{
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "26px",
              color: "#232323",
              whiteSpace: "pre-line",
            }}
          >
            {venue.description ? (
              <p className="mb-3">
                {(() => {
                  const cleanedText = stripHtmlTags(venue.description);
                  const isLong = cleanedText.length > 400;
                  const displayText =
                    isOverviewExpanded || !isLong
                      ? cleanedText
                      : `${cleanedText.slice(0, 400)}...`;

                  return (
                    <>
                      {displayText}
                      {isLong && (
                        <span
                          onClick={() => setIsOverviewExpanded(!isOverviewExpanded)}
                          className="fw-semibold ms-2"
                          style={{ color: "#5A5AEE", cursor: "pointer" }}
                        >
                          {isOverviewExpanded ? "See Less" : "See All"}
                        </span>
                      )}
                    </>
                  );
                })()}
              </p>
            ) : (
              <p className="mb-3">
                {venue.name} is one of the most beautiful luxurious properties in {venue.city}, {venue.state}, perfect for royal weddings and grand celebrations. Renowned for its stunning locations, regal architecture, and superb service, it provides an exquisite setting to make your dream celebration come true.
              </p>
            )}
          </div>

          {/* Highlights List */}
          {venue.highlights && venue.highlights.length > 0 && (
            <div className="row g-3 mt-2">
              {venue.highlights.map((hl: string, hIdx: number) => (
                <div key={hIdx} className="col-12 col-md-6 d-flex align-items-center gap-2">
                  <i className="bi bi-check-circle-fill text-warning fs-5 flex-shrink-0 mt-1"></i>
                  <span style={{ fontSize: "15px", color: "#374151", lineHeight: "22px" }}>{hl}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 
        =========================================================
        KEY AMENITIES SECTION (Slider: 4 visible on desktop, rest in slider, slide 1-by-1)
        =========================================================
      */}
      {amenitiesList.length > 0 && (() => {
        const total = amenitiesList.length;
        const desktopDots = Math.max(0, total - 3);
        const tabletDots = Math.max(0, total - 1);
        const mobileDots = total;

        return (
          <section className="top-bottom-space bg-white venue-key-amenities-section spacing-margin">
            <style>{`
              .venue-amenity-slide-item {
                flex: 0 0 ${total === 1
                ? "100%"
                : total === 2
                  ? "calc((100% - 20px) / 2)"
                  : total === 3
                    ? "calc((100% - 40px) / 3)"
                    : "calc((100% - 60px) / 4)"
              };
                min-width: ${total === 1
                ? "100%"
                : total === 2
                  ? "calc((100% - 20px) / 2)"
                  : total === 3
                    ? "calc((100% - 40px) / 3)"
                    : "calc((100% - 60px) / 4)"
              };
                max-width: ${total === 1
                ? "100%"
                : total === 2
                  ? "calc((100% - 20px) / 2)"
                  : total === 3
                    ? "calc((100% - 40px) / 3)"
                    : "calc((100% - 60px) / 4)"
              };
              }
              @media (max-width: 991px) {
                .venue-amenity-slide-item {
                  flex: 0 0 ${total === 1 ? "100%" : "calc((100% - 20px) / 2)"};
                  min-width: ${total === 1 ? "100%" : "calc((100% - 20px) / 2)"};
                  max-width: ${total === 1 ? "100%" : "calc((100% - 20px) / 2)"};
                }
              }
              @media (max-width: 575px) {
                .venue-amenity-slide-item {
                  flex: 0 0 ${total === 1 ? "100%" : "calc(100vw - 72px)"};
                  min-width: ${total === 1 ? "100%" : "calc(100vw - 72px)"};
                  max-width: ${total === 1 ? "100%" : "320px"};
                }
              }
            `}</style>
            <div className="container-width">
              {/* Section Heading (Futura LT, 32px, Weight 400, #232323) */}
              <h2
                className="text-center mb-4"
                style={{
                  fontWeight: 400,
                  fontSize: "32px",
                  lineHeight: "23px",
                  color: "#232323",
                }}
              >
                Key Amenities
              </h2>

              {/* Horizontal Slider Track: shows 4 cards on desktop, rest in slider, slides 1-by-1 */}
              <div
                ref={amenityScrollRef}
                onScroll={handleAmenityScroll}
                onMouseDown={handleAmenityMouseDown}
                onMouseMove={handleAmenityMouseMove}
                onMouseUp={endAmenityDrag}
                onMouseLeave={endAmenityDrag}
                className="d-flex overflow-x-auto pb-2 flex-nowrap"
                style={{
                  scrollBehavior: "smooth",
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                  gap: "20px",
                  WebkitOverflowScrolling: "touch",
                  padding: "4px 2px 8px 2px",
                  cursor: total > 4 ? "grab" : "default",
                }}
              >
                {amenitiesList.map((item, idx) => (
                  <div key={idx} className="venue-amenity-slide-item flex-shrink-0">
                    <div
                      className="position-relative overflow-hidden shadow-sm w-100"
                      style={{
                        height: "300px",
                        minHeight: "300px",
                        borderRadius: "22px",
                        position: "relative",
                        display: "block",
                      }}
                    >
                      {/* Background Image */}
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 575px) 80vw, (max-width: 991px) 50vw, 25vw"
                        style={{ objectFit: "cover" }}
                        className="transition-all"
                      />

                      {/* Bottom Dark Gradient Overlay */}
                      <div
                        className="position-absolute bottom-0 start-0 w-100 p-3 text-center d-flex align-items-end justify-content-center"
                        style={{
                          height: "60%",
                          background: "linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0) 100%)",
                        }}
                      >
                        {/* Title Text (Jost 20px, SemiBold 600, White) */}
                        <h3
                          className="m-0 text-white w-semibold text-center"
                          style={{
                            fontWeight: 400,
                            fontSize: "20px",
                            lineHeight: "26px",
                          }}
                        >
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Slider Dots Pagination: only show if cards exceed visible cards, exactly 1 dot per slide position */}
              {total > 1 && (
                <div className="d-flex align-items-center justify-content-center justify-content-md-end gap-2 pt-2 pt-md-3">
                  {/* Desktop (>= 992px): only show in slider if total > 4 */}
                  {total > 4 && desktopDots > 1 && (
                    <div className="d-none d-lg-flex align-items-center gap-2">
                      {Array.from({ length: desktopDots }).map((_, dotIdx) => (
                        <button
                          key={dotIdx}
                          type="button"
                          onClick={() => handleScrollToAmenity(dotIdx)}
                          aria-label={`Slide ${dotIdx + 1}`}
                          style={{
                            width: activeAmenityIdx === dotIdx ? "32px" : "10px",
                            height: "10px",
                            borderRadius: "50px",
                            backgroundColor: activeAmenityIdx === dotIdx ? "#F26633" : "#EDEDED",
                            border: "none",
                            transition: "all 0.3s ease",
                            cursor: "pointer",
                            padding: 0,
                            outline: "none",
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {/* Tablet (576px - 991px): only show in slider if total > 2 */}
                  {total > 2 && tabletDots > 1 && (
                    <div className="d-none d-sm-flex d-lg-none align-items-center gap-2">
                      {Array.from({ length: tabletDots }).map((_, dotIdx) => (
                        <button
                          key={dotIdx}
                          type="button"
                          onClick={() => handleScrollToAmenity(dotIdx)}
                          aria-label={`Slide ${dotIdx + 1}`}
                          style={{
                            width: activeAmenityIdx === dotIdx ? "32px" : "10px",
                            height: "10px",
                            borderRadius: "50px",
                            backgroundColor: activeAmenityIdx === dotIdx ? "#F26633" : "#EDEDED",
                            border: "none",
                            transition: "all 0.3s ease",
                            cursor: "pointer",
                            padding: 0,
                            outline: "none",
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {/* Mobile (< 576px): 1 visible at once -> 1 dot per card */}
                  {mobileDots > 1 && (
                    <div className="d-flex d-sm-none align-items-center gap-2">
                      {Array.from({ length: mobileDots }).map((_, dotIdx) => (
                        <button
                          key={dotIdx}
                          type="button"
                          onClick={() => handleScrollToAmenity(dotIdx)}
                          aria-label={`Slide ${dotIdx + 1}`}
                          style={{
                            width: activeAmenityIdx === dotIdx ? "32px" : "10px",
                            height: "10px",
                            borderRadius: "50px",
                            backgroundColor: activeAmenityIdx === dotIdx ? "#F26633" : "#EDEDED",
                            border: "none",
                            transition: "all 0.3s ease",
                            cursor: "pointer",
                            padding: 0,
                            outline: "none",
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        );
      })()}

      {/* 
        =========================================================
        EVENT SPACE SECTION (Figma Specs: Futura LT 32px & 24px, Jost 12px & 16px)
        =========================================================
      */}
      <section className="top-bottom-space bg-white venue-event-space-section spacing-margin">
        <div className="container-width">
          {/* Section Heading (Futura LT, 32px, Weight 400, #232323) */}
          <h2
            className="text-center mb-5"
            style={{
              fontWeight: 400,
              fontSize: "32px",
              lineHeight: "23px",
              color: "#232323",
            }}
          >
            Event Space
          </h2>

          {/* Desktop Event Space Cards Grid (>= 768px) */}
          <div className="d-none d-md-flex row g-4 mb-4">
            {displayEventSpaces.slice(0, visibleSpaceCount).map((space: any, idx: number) => (
              <div key={idx} className="col-12 col-md-4">
                <div
                  className="bg-white p-4 h-100 d-flex flex-column"
                  style={{
                    borderRadius: "24px",
                    border: "1px solid #E8E8E8",
                    boxShadow: "0px 4px 32px 0px rgba(0, 0, 0, 0.06)",
                  }}
                >
                  {/* Top Image (16px border-radius, 220px height) */}
                  <div
                    className="position-relative overflow-hidden mb-3 w-100"
                    style={{
                      height: "220px",
                      minHeight: "220px",
                      borderRadius: "16px",
                    }}
                  >
                    <Image
                      src={space.image}
                      alt={space.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      style={{ objectFit: "cover" }}
                      className="transition-all"
                    />
                  </div>

                  {/* Space Title (Futura LT, 24px, Weight 400, #232323) */}
                  <h3
                    className="mb-2 mt-2"
                    style={{
                      fontWeight: 400,
                      fontSize: "24px",
                      lineHeight: "23px",
                      color: "#232323",
                    }}
                  >
                    {space.name}
                  </h3>

                  {/* Description (Jost, 12px, Weight 400, Line-height 16px, #4E5152) */}
                  <p
                    className="mb-4 flex-grow-1"
                    style={{
                      fontWeight: 400,
                      fontSize: "12px",
                      lineHeight: "16px",
                      color: "#4E5152",
                    }}
                  >
                    {space.desc}
                  </p>

                  {/* Specs Divider & Details */}
                  <div className="border-top pt-3 mt-auto" style={{ borderColor: "#E8E8E8" }}>
                    <div className="row g-2 text-start">
                      <div className="col-4">
                        <div
                          style={{
                            fontWeight: 400,
                            fontSize: "12px",
                            color: "#6B7280",
                            marginBottom: "10px",
                          }}
                        >
                          Dimension
                        </div>
                        <div
                          style={{
                            fontWeight: 600,
                            fontSize: "16px",
                            lineHeight: "16px",
                            color: "#232323",
                          }}
                        >
                          {space.dimension}
                        </div>
                      </div>
                      <div className="col-4">
                        <div
                          style={{
                            fontWeight: 400,
                            fontSize: "12px",
                            color: "#6B7280",
                            marginBottom: "10px",
                          }}
                        >
                          Area
                        </div>
                        <div
                          style={{
                            fontWeight: 600,
                            fontSize: "16px",
                            lineHeight: "16px",
                            color: "#232323",
                          }}
                        >
                          {space.area}
                        </div>
                      </div>
                      <div className="col-4">
                        <div
                          style={{
                            fontWeight: 400,
                            fontSize: "12px",
                            color: "#6B7280",
                            marginBottom: "10px",
                          }}
                        >
                          Height
                        </div>
                        <div
                          style={{
                            fontWeight: 600,
                            fontSize: "16px",
                            lineHeight: "16px",
                            color: "#232323",
                          }}
                        >
                          {space.height}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Bottom 'View all' / 'View less' Button (>= 768px) */}
          <div className="d-none d-md-flex justify-content-center mt-4">
            <button
              onClick={() => {
                if (visibleSpaceCount < displayEventSpaces.length) {
                  setVisibleSpaceCount(displayEventSpaces.length);
                } else {
                  setVisibleSpaceCount(3);
                }
              }}
              className="btn text-white rounded-pill px-5 py-2 fw-medium shadow-sm transition-all"
              style={{
                background: "linear-gradient(135deg, #FF703D 0%, #F26633 100%)",
                borderRadius: "50px",
                fontSize: "16px",
                padding: "10px 42px",
                border: "none",
                cursor: "pointer",
              }}
            >
              {visibleSpaceCount < displayEventSpaces.length ? "View all" : "View less"}
            </button>
          </div>

          {/* Mobile Event Space Slider (< 768px) */}
          <div className="d-block d-md-none">
            <div
              ref={mobileSpaceScrollRef}
              onScroll={handleSpaceScroll}
              className="venue-mobile-slider-scroller"
            >
              {displayEventSpaces.map((space: any, idx: number) => (
                <div key={idx} className="venue-mobile-slider-item">
                  <div
                    className="bg-white p-3 p-sm-4 h-100 d-flex flex-column"
                    style={{
                      borderRadius: "24px",
                      border: "1px solid #E8E8E8",
                      boxShadow: "0px 4px 32px 0px rgba(0, 0, 0, 0.06)",
                    }}
                  >
                    {/* Top Image */}
                    <div
                      className="position-relative overflow-hidden mb-3 w-100"
                      style={{
                        height: "200px",
                        minHeight: "200px",
                        borderRadius: "16px",
                      }}
                    >
                      <Image
                        src={space.image}
                        alt={space.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        style={{ objectFit: "cover" }}
                        className="transition-all"
                      />
                    </div>

                    {/* Space Title */}
                    <h3
                      className="mb-2 mt-1"
                      style={{
                        fontWeight: 400,
                        fontSize: "22px",
                        lineHeight: "24px",
                        color: "#232323",
                      }}
                    >
                      {space.name}
                    </h3>

                    {/* Description */}
                    <p
                      className="mb-3 flex-grow-1"
                      style={{
                        fontFamily: "Jost, sans-serif",
                        fontWeight: 400,
                        fontSize: "12px",
                        lineHeight: "17px",
                        color: "#4E5152",
                      }}
                    >
                      {space.desc}
                    </p>

                    {/* Specs Divider & Details */}
                    <div className="border-top pt-3 mt-auto" style={{ borderColor: "#E8E8E8" }}>
                      <div className="row g-2 text-start">
                        <div className="col-4">
                          <div
                            style={{
                              fontFamily: "Jost, sans-serif",
                              fontWeight: 400,
                              fontSize: "12px",
                              color: "#6B7280",
                              marginBottom: "8px",
                            }}
                          >
                            Dimension
                          </div>
                          <div
                            style={{
                              fontWeight: 500,
                              fontSize: "15px",
                              lineHeight: "16px",
                              color: "#232323",
                            }}
                          >
                            {space.dimension}
                          </div>
                        </div>
                        <div className="col-4">
                          <div
                            style={{
                              fontFamily: "Jost, sans-serif",
                              fontWeight: 400,
                              fontSize: "12px",
                              color: "#6B7280",
                              marginBottom: "8px",
                            }}
                          >
                            Area
                          </div>
                          <div
                            style={{
                              fontWeight: 600,
                              fontSize: "15px",
                              lineHeight: "16px",
                              color: "#232323",
                            }}
                          >
                            {space.area}
                          </div>
                        </div>
                        <div className="col-4">
                          <div
                            style={{
                              fontFamily: "Jost, sans-serif",
                              fontWeight: 400,
                              fontSize: "12px",
                              color: "#6B7280",
                              marginBottom: "8px",
                            }}
                          >
                            Height
                          </div>
                          <div
                            style={{
                              fontWeight: 600,
                              fontSize: "15px",
                              lineHeight: "16px",
                              color: "#232323",
                            }}
                          >
                            {space.height}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Dots */}
            {displayEventSpaces.length > 1 && (
              <div className="d-flex align-items-center justify-content-center gap-2 pt-3">
                {displayEventSpaces.map((_: any, dotIdx: number) => {
                  const isActive = activeSpaceSlide === dotIdx;
                  return (
                    <button
                      key={dotIdx}
                      onClick={() => scrollToSpaceSlide(dotIdx)}
                      aria-label={`Space Slide ${dotIdx + 1}`}
                      style={{
                        width: isActive ? "32px" : "10px",
                        height: "10px",
                        borderRadius: "50px",
                        backgroundColor: isActive ? "#F26633" : "#EDEDED",
                        border: "none",
                        transition: "all 0.3s ease",
                        cursor: "pointer",
                        padding: 0,
                        outline: "none",
                      }}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 
        =========================================================
        HOTEL ROOMS SECTION (Figma Specs: Futura LT 32px & 24px)
        =========================================================
      */}
      <section className="top-bottom-space bg-white venue-hotel-rooms-section spacing-margin">
        <div className="container-width">
          {/* Section Heading (Futura LT, 32px, Weight 400, #232323) */}
          <h2
            className="text-center mb-5"
            style={{
              fontWeight: 400,
              fontSize: "32px",
              lineHeight: "23px",
              color: "#232323",
            }}
          >
            Hotel Rooms
          </h2>

          {/* Desktop 3-Card Horizontal Slider (>= 768px) */}
          <div className="d-none d-md-block position-relative">
            {displayHotelRooms.length > 3 && (
              <>
                <button
                  type="button"
                  aria-label="Previous rooms"
                  disabled={!canScrollRoomsLeft}
                  onClick={() => scrollDesktopRooms("prev")}
                  onMouseEnter={() => setHoveredRoomArrow("prev")}
                  onMouseLeave={() => setHoveredRoomArrow(null)}
                  style={{
                    position: "absolute",
                    left: "-18px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 3,
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    border: !canScrollRoomsLeft
                      ? "1px solid #e6ddd6"
                      : hoveredRoomArrow === "prev"
                        ? "1px solid #f2612d"
                        : "1px solid #e6ddd6",
                    backgroundColor: !canScrollRoomsLeft
                      ? "#f3efec"
                      : hoveredRoomArrow === "prev"
                        ? "#f2612d"
                        : "#ffffff",
                    color: !canScrollRoomsLeft
                      ? "#9e958e"
                      : hoveredRoomArrow === "prev"
                        ? "#ffffff"
                        : "#232323",
                    opacity: !canScrollRoomsLeft ? 0.55 : 1,
                    boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: !canScrollRoomsLeft ? "not-allowed" : "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  &larr;
                </button>
                <button
                  type="button"
                  aria-label="Next rooms"
                  disabled={!canScrollRoomsRight}
                  onClick={() => scrollDesktopRooms("next")}
                  onMouseEnter={() => setHoveredRoomArrow("next")}
                  onMouseLeave={() => setHoveredRoomArrow(null)}
                  style={{
                    position: "absolute",
                    right: "-18px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 3,
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    border: !canScrollRoomsRight
                      ? "1px solid #e6ddd6"
                      : hoveredRoomArrow === "next"
                        ? "1px solid #f2612d"
                        : "1px solid #e6ddd6",
                    backgroundColor: !canScrollRoomsRight
                      ? "#f3efec"
                      : hoveredRoomArrow === "next"
                        ? "#f2612d"
                        : "#ffffff",
                    color: !canScrollRoomsRight
                      ? "#9e958e"
                      : hoveredRoomArrow === "next"
                        ? "#ffffff"
                        : "#232323",
                    opacity: !canScrollRoomsRight ? 0.55 : 1,
                    boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: !canScrollRoomsRight ? "not-allowed" : "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  &rarr;
                </button>
              </>
            )}

            <div
              ref={desktopRoomScrollRef}
              onScroll={updateRoomArrows}
              style={{
                display: "flex",
                gap: "20px",
                overflowX: "auto",
                scrollSnapType: "x mandatory",
                scrollbarWidth: "none",
                paddingBottom: "4px",
              }}
            >
              {displayHotelRooms.map((room: any, idx: number) => (
                <div
                  key={idx}
                  style={{
                    flex: "0 0 calc(33.333% - 14px)",
                    scrollSnapAlign: "start",
                    borderRadius: "16px",
                    overflow: "hidden",
                    backgroundColor: "#ffffff",
                    border: "1px solid #ece5df",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
                  }}
                >
                  <div
                    className="position-relative w-100"
                    style={{ height: "230px", overflow: "hidden" }}
                  >
                    <Image
                      src={room.image}
                      alt={room.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      style={{ objectFit: "cover" }}
                      className="transition-all"
                    />
                  </div>
                  <div style={{ padding: "16px 18px", textAlign: "center" }}>
                    <h3
                      className="m-0"
                      style={{
                        fontWeight: 500,
                        fontSize: "17px",
                        lineHeight: "1.35",
                        color: "#232323",
                      }}
                    >
                      {room.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Hotel Rooms Slider (< 768px) */}
          <div className="d-block d-md-none">
            <div
              ref={mobileRoomScrollRef}
              onScroll={handleRoomScroll}
              className="venue-mobile-slider-scroller"
            >
              {displayHotelRooms.map((room: any, idx: number) => (
                <div key={idx} className="venue-mobile-slider-item">
                  <div
                    className="position-relative overflow-hidden shadow-sm w-100"
                    style={{
                      height: "260px",
                      borderRadius: "20px",
                    }}
                  >
                    {/* Background Image */}
                    <Image
                      src={room.image}
                      alt={room.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{ objectFit: "cover" }}
                      className="transition-all"
                    />

                    {/* Bottom Dark Gradient Overlay */}
                    <div
                      className="position-absolute bottom-0 start-0 w-100 p-3 text-center d-flex align-items-end justify-content-center"
                      style={{
                        height: "55%",
                        background: "linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0) 100%)",
                      }}
                    >
                      {/* Title Text */}
                      <h3
                        className="m-0 text-white"
                        style={{

                          fontWeight: 400,
                          fontSize: "18px",
                          lineHeight: "22px",
                        }}
                      >
                        {room.title}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Dots */}
            {displayHotelRooms.length > 1 && (
              <div className="d-flex align-items-center justify-content-center gap-2 pt-3">
                {displayHotelRooms.map((_: any, dotIdx: number) => {
                  const isActive = activeRoomSlide === dotIdx;
                  return (
                    <button
                      key={dotIdx}
                      onClick={() => scrollToRoomSlide(dotIdx)}
                      aria-label={`Room Slide ${dotIdx + 1}`}
                      style={{
                        width: isActive ? "32px" : "10px",
                        height: "10px",
                        borderRadius: "50px",
                        backgroundColor: isActive ? "#F26633" : "#EDEDED",
                        border: "none",
                        transition: "all 0.3s ease",
                        cursor: "pointer",
                        padding: 0,
                        outline: "none",
                      }}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 
        =========================================================
        DINING SECTION (Figma Specs: Futura LT 32px & 24px, Jost 20px, Interactive Scrollbar Track 24x400 #F6F6F6 / #F26633)
        =========================================================
      */}
      <section className="top-bottom-space bg-white venue-dining-section spacing-margin">
        <div className="container-width">
          {/* Section Title (Futura LT 32px, 400 Weight, #232323, Centered) */}
          <h2
            className="text-center mb-5"
            style={{
              fontWeight: 400,
              fontSize: "32px",
              lineHeight: "23px",
              color: "#232323",
            }}
          >
            Dining
          </h2>

          {/* Desktop Interactive Container (Mouse Wheel Smooth Switching, >= 768px) */}
          <div
            ref={diningContainerRef}
            className="d-none d-md-flex align-items-center gap-4 position-relative"
          >
            {/* Active Dining Card Wrapper */}
            <div className="flex-grow-1">
              <div
                className="bg-white p-4"
                style={{
                  borderRadius: "24px",
                  boxShadow: "0px 4px 42px 0px rgba(0, 0, 0, 0.10)",
                  transition: "all 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
                  minHeight: "368px",
                }}
              >
                <div key={activeDiningIdx} className="row g-4 align-items-center venue-dining-fade-in">
                  {/* Left Image (16px border-radius, 320px height) */}
                  <div className="col-12 col-md-5">
                    <div
                      className="position-relative overflow-hidden w-100"
                      style={{
                        height: "320px",
                        minHeight: "320px",
                        borderRadius: "16px",
                        position: "relative",
                        display: "block",
                      }}
                    >
                      <Image
                        src={displayDining[Math.min(activeDiningIdx, displayDining.length - 1)]?.image || "/img/wedding-gallery-1.png"}
                        alt={displayDining[Math.min(activeDiningIdx, displayDining.length - 1)]?.name || "Dining"}
                        fill
                        sizes="(max-width: 768px) 100vw, 40vw"
                        style={{ objectFit: "cover" }}
                        className="transition-all"
                      />
                    </div>
                  </div>

                  {/* Right Text Content */}
                  <div className="col-12 col-md-7 ps-md-4">
                    {/* Dining Title (Futura LT, 24px, 400 Weight, #232323) */}
                    <h3
                      className="mb-3"
                      style={{
                        fontWeight: 400,
                        fontSize: "24px",
                        lineHeight: "23px",
                        color: "#232323",
                      }}
                    >
                      {displayDining[Math.min(activeDiningIdx, displayDining.length - 1)]?.name}
                    </h3>

                    {/* Description Paragraph (Jost, 20px, 400 Weight, 26px line-height, #4E5152) */}
                    <p
                      className="mb-4"
                      style={{
                        fontWeight: 400,
                        fontSize: "20px",
                        lineHeight: "26px",
                        color: "#4E5152",
                      }}
                    >
                      {displayDining[Math.min(activeDiningIdx, displayDining.length - 1)]?.desc}
                    </p>

                    {/* View details Pill Button (203x46, #F26633 gradient) */}
                    <button
                      className="btn text-white rounded-pill px-4 py-2 fw-medium shadow-sm transition-all"
                      style={{
                        background: "linear-gradient(135deg, #FF703D 0%, #F26633 100%)",
                        borderRadius: "50px",
                        width: "203px",
                        height: "46px",
                        fontSize: "16px",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      View details
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right-Side Vertical Track & Active Scroll Thumb (Figma Specs: 24x400 Track #F6F6F6, #F26633 Pill Thumb) */}
            <div
              className="d-none d-md-flex flex-column align-items-center position-relative flex-shrink-0"
              style={{
                width: "24px",
                height: "400px",
                backgroundColor: "#F6F6F6",
                borderRadius: "50px",
                cursor: "pointer",
              }}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickY = e.clientY - rect.top;
                const ratio = Math.max(0, Math.min(1, clickY / 400));
                const newIdx = Math.round(ratio * Math.max(1, displayDining.length - 1));
                setActiveDiningIdx(newIdx);
              }}
            >
              {/* Active Orange Scroll Thumb Pill */}
              <div
                style={{
                  position: "absolute",
                  top: `${(activeDiningIdx / Math.max(1, displayDining.length - 1)) * (400 - 120)}px`,
                  width: "24px",
                  height: "120px",
                  background: "linear-gradient(180deg, #FF703D 0%, #F26633 100%)",
                  borderRadius: "50px",
                  boxShadow: "0 4px 12px rgba(242, 102, 51, 0.3)",
                  transition: "top 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
                }}
              />
            </div>
          </div>

          {/* Mobile Dining Slider (< 768px) */}
          <div className="d-block d-md-none">
            <div
              ref={mobileDiningScrollRef}
              onScroll={handleDiningMobileScroll}
              className="venue-mobile-slider-scroller"
            >
              {displayDining.map((dining: any, idx: number) => (
                <div key={idx} className="venue-mobile-slider-item">
                  <div
                    className="bg-white p-3 p-sm-4 shadow-sm border h-100 d-flex flex-column text-center align-items-center"
                    style={{
                      borderRadius: "24px",
                      borderColor: "#F3F4F6",
                      boxShadow: "0 8px 30px rgba(0, 0, 0, 0.05)",
                    }}
                  >
                    {/* Top Image */}
                    <div
                      className="position-relative overflow-hidden mb-3 w-100"
                      style={{
                        height: "200px",
                        minHeight: "200px",
                        borderRadius: "16px",
                      }}
                    >
                      <Image
                        src={dining.image || "/img/wedding-gallery-1.png"}
                        alt={dining.name || "Dining"}
                        fill
                        sizes="(max-width: 768px) 100vw, 40vw"
                        style={{ objectFit: "cover" }}
                        className="transition-all"
                      />
                    </div>

                    {/* Dining Title */}
                    <h3
                      className="mb-2 mt-1 text-center"
                      style={{
                        fontWeight: 600,
                        fontSize: "22px",
                        lineHeight: "26px",
                        color: "#232323",
                      }}
                    >
                      {dining.name}
                    </h3>

                    {/* Description Paragraph */}
                    <p
                      className="mb-4 text-center"
                      style={{
                        fontFamily: "Jost, sans-serif",
                        fontWeight: 400,
                        fontSize: "12px",
                        lineHeight: "17px",
                        color: "#4E5152",
                      }}
                    >
                      {dining.desc}
                    </p>

                    {/* View details Pill Button */}
                    <div className="mt-auto w-100 d-flex justify-content-center">
                      <button
                        className="btn text-white rounded-pill px-4 py-2 fw-medium shadow-sm transition-all"
                        style={{
                          background: "linear-gradient(135deg, #FF703D 0%, #F26633 100%)",
                          borderRadius: "50px",
                          width: "190px",
                          height: "44px",
                          fontSize: "15px",
                          border: "none",
                          cursor: "pointer",
                        }}
                      >
                        {dining.button_text || "View details"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Dots */}
            {displayDining.length > 1 && (
              <div className="d-flex align-items-center justify-content-center gap-2 pt-3">
                {displayDining.map((_: any, dotIdx: number) => {
                  const isActive = activeDiningSlide === dotIdx;
                  return (
                    <button
                      key={dotIdx}
                      onClick={() => scrollToDiningMobileSlide(dotIdx)}
                      aria-label={`Dining Slide ${dotIdx + 1}`}
                      style={{
                        width: isActive ? "32px" : "10px",
                        height: "10px",
                        borderRadius: "50px",
                        backgroundColor: isActive ? "#F26633" : "#EDEDED",
                        border: "none",
                        transition: "all 0.3s ease",
                        cursor: "pointer",
                        padding: 0,
                        outline: "none",
                      }}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Explore Our Work Video Section (Placed after dining & before Similar Hotel & Venues) */}
      <div ref={videoSectionRef}>
        <VenueWorkVideoSection
          venueName={venue.name}
          cityName={venue.city}
          videoUrl={liveVenue?.video_url || liveVenue?.youtube_url || venue.videoUrl}
          youtubeUrl={liveVenue?.video_url || liveVenue?.youtube_url || venue.videoUrl || "https://youtu.be/rAlf-OqRcgs?si=-HkfWoPLHkVHUpwF"}
          title={liveVenue?.video_title || venue.videoTitle}
          description={liveVenue?.video_description || venue.videoDescription}
          coverImage={liveVenue?.video_thumbnail || venue.videoThumbnail}
        />
      </div>

      {/* 
        =========================================================
        SIMILAR HOTEL & VENUES SECTION (Figma Specs: Futura LT 32px Title)
        =========================================================
      */}
      <TopVenuesSection
        venuesList={similarVenuesList.length > 0 ? similarVenuesList : undefined}
        showHeading={true}
        isSlider={false}
        title="Similar Hotel & Venues"
        centerHeading={true}
      />

      {/* Founder Bio Section (Sajjan Gill - Frame 1331) */}
      <VenueFounderSection />

      {/* FAQ Section */}
      <FaqSection
        data={{
          title: "Frequently Asked Questions",
          items:
            liveVenue?.faqs && liveVenue.faqs.length > 0
              ? liveVenue.faqs.map((f: any) => ({
                question: stripHtmlTags(f.question || ""),
                answer: stripHtmlTags(f.answer || ""),
              }))
              : undefined,
        }}
      />



      {/* Venue Photo Lightbox Popup Modal (Simple image, count to total, next/prev button to scroll) */}
      {showGalleryModal && (
        <div
          className="venue-lightbox-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowGalleryModal(false)}
        >
          {/* Top Bar Header */}
          <div
            className="venue-lightbox-header"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="venue-lightbox-title-wrap">
              <h4 className="venue-lightbox-title">{venue.name}</h4>
            </div>

            <div className="venue-lightbox-counter-pill">
              <span>{activePhotoIndex + 1}</span>
              <span style={{ opacity: 0.6, margin: "0 5px" }}>/</span>
              <span>{allPhotos.length}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowGalleryModal(false)}
              className="venue-lightbox-close-btn"
              aria-label="Close photo gallery"
            >
              <i className="bi bi-x-lg fs-5"></i>
            </button>
          </div>

          {/* Center Stage with Prev, Image, Next */}
          <div
            className="venue-lightbox-stage"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Prev Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              className="venue-lightbox-arrow-btn prev"
              aria-label="Previous photo"
            >
              <i className="bi bi-chevron-left fs-4"></i>
            </button>

            {/* Active Image Box */}
            <div className="venue-lightbox-img-box">
              {allPhotos[activePhotoIndex] && (
                <Image
                  key={allPhotos[activePhotoIndex]}
                  src={allPhotos[activePhotoIndex]}
                  alt={`${venue.name} photo ${activePhotoIndex + 1}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 96vw, 1100px"
                  className="venue-lightbox-active-img"
                  style={{ objectFit: "contain" }}
                />
              )}
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              className="venue-lightbox-arrow-btn next"
              aria-label="Next photo"
            >
              <i className="bi bi-chevron-right fs-4"></i>
            </button>
          </div>

          {/* Bottom Thumbnail Strip */}
          <div
            className="venue-lightbox-footer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="venue-lightbox-thumbs-track" ref={thumbTrackRef}>
              {allPhotos.map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActivePhotoIndex(idx)}
                  className={`venue-lightbox-thumb-btn ${idx === activePhotoIndex ? "active" : ""}`}
                  aria-label={`View photo ${idx + 1}`}
                >
                  <Image
                    src={photo}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    sizes="60px"
                    style={{ objectFit: "cover" }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* Event Planning Inquiry Contact Form Section (Figma Specs: Futura LT 36px Title) */}
      <EventPlanningContactSection />

    </div>
  );
}
