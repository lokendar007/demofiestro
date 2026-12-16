"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  fetchPublicVenues,
  fetchCityVenuesCrmPage,
  CityVenuesCrmData,
  VenueSuggestionVenue,
} from "@/services/venuesService";
import PageJsonLd from "@/components/seo/PageJsonLd";
import VenueSearchSuggestions from "@/components/VenueSearchSuggestions";

interface DestinationVenueItem {
  id: string;
  name: string;
  city: string;
  address?: string;
  venue_type?: string;
  rating: number;
  rooms: string;
  capacityText: string;
  img: string;
  slug: string;
}

interface DestinationData {
  city: string;
  state: string;
  title: string;
  subtitle: string;
  seoDescription: string;
  searchPlaceholder: string;
  faqs: Array<{ question: string; answer: string }>;
  defaultVenues: DestinationVenueItem[];
}

const DESTINATIONS_CATALOG: Record<string, DestinationData> = {
  jaipur: {
    city: "Jaipur",
    state: "Rajasthan",
    title: "Wedding Venues In Jaipur",
    subtitle:
      "Find the best wedding venues in Jaipur at Fiestro Events. We showcase the latest photos, prices, wedding packages, amenities, & other info for you and help you to select wedding hotels in Jaipur. Contact Fiestro to book wedding hotels in Jaipur today.",
    searchPlaceholder: 'Search "Anantara jewel bagh"',
    seoDescription:
      "Jaipur is one of India's most beautiful destinations for a royal wedding, offering a perfect blend of heritage, luxury, and timeless Rajasthani charm. From grand palaces and historic forts to elegant heritage hotels and luxurious resorts, the city has wedding venues for every celebration style. Whether you dream of an intimate ceremony or a lavish multi-day destination wedding, Jaipur offers stunning settings, beautiful architecture, and unforgettable experiences for you and your guests. With traditional décor, royal hospitality, and breathtaking backdrops, these venues make every wedding celebration truly special. Choose the perfect venue to bring your dream wedding to life. Popular choices include Rambagh Palace, Jai Mahal Palace, and The Leela Palace Jaipur for luxurious celebrations.",
    faqs: [
      {
        question: "What does an event planner do?",
        answer:
          "An event planner manages every aspect of an event, including venue selection, décor, catering, entertainment, guest management, logistics, and on-site coordination to ensure a seamless experience.",
      },
      {
        question: "How much does a destination wedding cost in Jaipur?",
        answer:
          "A destination wedding in Jaipur typically ranges from ₹30 Lakhs to ₹1.5 Cr+ depending on the palace or resort chosen, guest count, number of events, and decor specifications.",
      },
      {
        question: "What are the most popular wedding venues in Jaipur?",
        answer:
          "Top wedding venues in Jaipur include Rambagh Palace, Jai Mahal Palace, Fairmont Jaipur, The Leela Palace Jaipur, Shiv Vilas, and ITC Rajputana.",
      },
      {
        question: "What is the best time of year to host a wedding in Jaipur?",
        answer:
          "The ideal wedding season in Jaipur is from October to March when the winter weather is cool, pleasant, and perfect for royal outdoor palace ceremonies.",
      },
      {
        question: "Can Fiestro Events assist with royal catering and theme decor in Jaipur?",
        answer:
          "Yes, Fiestro Events provides comprehensive wedding management in Jaipur including authentic Rajasthani royal feasts, bespoke theme sets, sound & lighting, and hospitality.",
      },
      {
        question: "How early should we book our wedding hotel in Jaipur?",
        answer:
          "We recommend reserving your wedding palace or hotel in Jaipur at least 6 to 9 months in advance, especially for popular winter auspicious dates.",
      },
    ],
    defaultVenues: [
      {
        id: "jp-1",
        name: "Rambagh Palace, Jaipur",
        city: "Jaipur",
        rating: 4.0,
        rooms: "100+",
        capacityText: "2500",
        img: "/img/fiestro-destination-5.png",
        slug: "rambagh-palace-jaipur",
      },
      {
        id: "jp-2",
        name: "Rambagh Palace, Jaipur",
        city: "Jaipur",
        rating: 4.0,
        rooms: "100+",
        capacityText: "2500",
        img: "/img/fiestro-destination-5.png",
        slug: "rambagh-palace-jaipur",
      },
      {
        id: "jp-3",
        name: "Rambagh Palace, Jaipur",
        city: "Jaipur",
        rating: 4.0,
        rooms: "100+",
        capacityText: "2500",
        img: "/img/fiestro-destination-5.png",
        slug: "rambagh-palace-jaipur",
      },
      {
        id: "jp-4",
        name: "Rambagh Palace, Jaipur",
        city: "Jaipur",
        rating: 4.0,
        rooms: "100+",
        capacityText: "2500",
        img: "/img/fiestro-destination-5.png",
        slug: "rambagh-palace-jaipur",
      },
      {
        id: "jp-5",
        name: "Rambagh Palace, Jaipur",
        city: "Jaipur",
        rating: 4.0,
        rooms: "100+",
        capacityText: "2500",
        img: "/img/fiestro-destination-5.png",
        slug: "rambagh-palace-jaipur",
      },
      {
        id: "jp-6",
        name: "Rambagh Palace, Jaipur",
        city: "Jaipur",
        rating: 4.0,
        rooms: "100+",
        capacityText: "2500",
        img: "/img/fiestro-destination-5.png",
        slug: "rambagh-palace-jaipur",
      },
      {
        id: "jp-7",
        name: "Rambagh Palace, Jaipur",
        city: "Jaipur",
        rating: 4.0,
        rooms: "100+",
        capacityText: "2500",
        img: "/img/fiestro-destination-5.png",
        slug: "rambagh-palace-jaipur",
      },
      {
        id: "jp-8",
        name: "Rambagh Palace, Jaipur",
        city: "Jaipur",
        rating: 4.0,
        rooms: "100+",
        capacityText: "2500",
        img: "/img/fiestro-destination-5.png",
        slug: "rambagh-palace-jaipur",
      },
      {
        id: "jp-9",
        name: "Jai Mahal Palace, Jaipur",
        city: "Jaipur",
        rating: 4.8,
        rooms: "100+",
        capacityText: "2500",
        img: "/img/fiestro-destination-3.png",
        slug: "jai-mahal-palace-jaipur",
      },
      {
        id: "jp-10",
        name: "The Leela Palace, Jaipur",
        city: "Jaipur",
        rating: 4.9,
        rooms: "200+",
        capacityText: "1800",
        img: "/img/fiestro-destination-4.png",
        slug: "the-leela-palace-jaipur",
      },
      {
        id: "jp-11",
        name: "Fairmont Jaipur",
        city: "Jaipur",
        rating: 4.8,
        rooms: "245+",
        capacityText: "1800",
        img: "/img/mussorie-img-anout-card.png",
        slug: "fairmont-jaipur",
      },
      {
        id: "jp-12",
        name: "Anantara Jewel Bagh Jaipur",
        city: "Jaipur",
        rating: 4.7,
        rooms: "100+",
        capacityText: "2500",
        img: "/img/fiestro-destination-5.png",
        slug: "anantara-jewel-bagh-jaipur",
      },
    ],
  },
  jodhpur: {
    city: "Jodhpur",
    state: "Rajasthan",
    title: "Wedding Venues In Jodhpur",
    subtitle:
      "Find the best wedding venues in Jodhpur at Fiestro Events. We showcase the latest photos, prices, wedding packages, amenities, & other info for you and help you to select wedding hotels in Jodhpur. Contact Fiestro to book wedding hotels in Jodhpur today.",
    searchPlaceholder: 'Search "Umaid Bhawan Palace"',
    seoDescription:
      "Jodhpur, the renowned Blue City of Rajasthan, is a premier royal destination for majestic heritage weddings. Home to monumental hill forts, sandstone palaces, and regal courtyards, Jodhpur offers a truly grand stage for couples wishing to marry like royalty. From legendary palace ballrooms to expansive heritage lawns with panoramic views of Mehrangarh Fort, wedding venues in Jodhpur guarantee extraordinary hospitality and timeless memories. Popular choices include Umaid Bhawan Palace, Welcomhotel Jodhpur, and Indana Palace.",
    faqs: [
      {
        question: "What does an event planner do?",
        answer:
          "An event planner manages every aspect of an event, including venue selection, décor, catering, entertainment, guest management, logistics, and on-site coordination to ensure a seamless experience.",
      },
      {
        question: "How much does a royal wedding in Jodhpur cost?",
        answer:
          "A destination wedding in Jodhpur typically starts from ₹35 Lakhs up to ₹2.5 Cr+ depending on heritage palace venues, guest counts, and customized production requirements.",
      },
      {
        question: "Which are the best wedding venues in Jodhpur?",
        answer:
          "Iconic wedding venues in Jodhpur include Umaid Bhawan Palace, Indana Palace, Welcomhotel by ITC, The Ummed Jodhpur Palace, and Radisson Jodhpur.",
      },
      {
        question: "What is the best season for a wedding in Jodhpur?",
        answer:
          "October to March offers golden sunshine and cool evening breezes, ideal for desert royal evenings and outdoor palace functions.",
      },
      {
        question: "Can Fiestro Events arrange royal folk music and procession in Jodhpur?",
        answer:
          "Yes, Fiestro Events coordinates traditional Marwari royal processions, folk dancers, Manganiyar musicians, vintage cars, and decorated royal elephants/horses.",
      },
      {
        question: "How do we travel to wedding venues in Jodhpur?",
        answer:
          "Jodhpur is well connected via Jodhpur Airport (JDH), direct railway links from Delhi/Mumbai/Jaipur, and smooth highways with private luxury bus coaches.",
      },
    ],
    defaultVenues: [
      {
        id: "jod-1",
        name: "Umaid Bhawan Palace, Jodhpur",
        city: "Jodhpur",
        rating: 5.0,
        rooms: "70+",
        capacityText: "1200",
        img: "/img/jodhpur-tab-1.png",
        slug: "umaid-bhawan-palace-jodhpur",
      },
      {
        id: "jod-2",
        name: "Welcomhotel by ITC Hotels, Jodhpur",
        city: "Jodhpur",
        rating: 4.8,
        rooms: "98+",
        capacityText: "1500",
        img: "/img/fiestro-destination-3.png",
        slug: "welcomhotel-jodhpur",
      },
      {
        id: "jod-3",
        name: "Indana Palace, Jodhpur",
        city: "Jodhpur",
        rating: 4.7,
        rooms: "88+",
        capacityText: "1200",
        img: "/img/fiestro-destination-5.png",
        slug: "indana-palace-jodhpur",
      },
      {
        id: "jod-4",
        name: "Radisson Hotel Jodhpur",
        city: "Jodhpur",
        rating: 4.6,
        rooms: "96+",
        capacityText: "1000",
        img: "/img/fiestro-destination-4.png",
        slug: "radisson-hotel-jodhpur",
      },
      {
        id: "jod-5",
        name: "The Ummed Jodhpur Palace Resort",
        city: "Jodhpur",
        rating: 4.7,
        rooms: "80+",
        capacityText: "1500",
        img: "/img/udaipur-forest-img.png",
        slug: "the-ummed-jodhpur-palace",
      },
      {
        id: "jod-6",
        name: "Pratap Niwas Palace, Jodhpur",
        city: "Jodhpur",
        rating: 4.5,
        rooms: "40+",
        capacityText: "800",
        img: "/img/jodhpur-tab-1.png",
        slug: "pratap-niwas-palace-jodhpur",
      },
      {
        id: "jod-7",
        name: "Ranbanka Palace, Jodhpur",
        city: "Jodhpur",
        rating: 4.6,
        rooms: "71+",
        capacityText: "900",
        img: "/img/wedding-gallery-2.png",
        slug: "ranbanka-palace-jodhpur",
      },
      {
        id: "jod-8",
        name: "Marugarh Resort, Jodhpur",
        city: "Jodhpur",
        rating: 4.4,
        rooms: "50+",
        capacityText: "1000",
        img: "/img/fiestro-destination-5.png",
        slug: "marugarh-resort-jodhpur",
      },
    ],
  },
  kota: {
    city: "Kota",
    state: "Rajasthan",
    title: "Wedding Venues In Kota",
    subtitle:
      "Find the best wedding venues in Kota at Fiestro Events. We showcase the latest photos, prices, wedding packages, amenities, & other info for you and help you to select wedding hotels in Kota. Contact Fiestro to book wedding hotels in Kota today.",
    searchPlaceholder: 'Search "Umed Bhawan Palace Kota"',
    seoDescription:
      "Kota, nestled on the banks of the Chambal River in Rajasthan, provides a captivating mix of regal royal heritage and contemporary event venues. With elegant heritage palaces, riverside resort gardens, and modern grand banquet halls, Kota is an emerging hotspot for memorable destination weddings. Enjoy authentic Rajasthani hospitality, vibrant culinary feasts, and spacious settings for grand gatherings. Popular choices include WelcomHeritage Umed Bhawan Palace, Country Inn & Suites, and Clarks Resort.",
    faqs: [
      {
        question: "What does an event planner do?",
        answer:
          "An event planner manages every aspect of an event, including venue selection, décor, catering, entertainment, guest management, logistics, and on-site coordination to ensure a seamless experience.",
      },
      {
        question: "Why choose Kota for a destination wedding?",
        answer:
          "Kota offers rich royal palace heritage with cost-effective venue packages, spacious riverside lawns, and excellent railway and road connectivity across North & Central India.",
      },
      {
        question: "What is the average cost of a wedding venue in Kota?",
        answer:
          "Wedding venue packages in Kota generally range between ₹15 Lakhs and ₹60 Lakhs for a 2-day celebration including catering and event spaces.",
      },
      {
        question: "Which are the best wedding hotels in Kota?",
        answer:
          "Top wedding venues in Kota include WelcomHeritage Umed Bhawan Palace, Country Inn & Suites by Radisson, Clarks Resort Kota, and Hotel Surya Royal.",
      },
      {
        question: "Does Fiestro Events provide end-to-end wedding planning in Kota?",
        answer:
          "Yes, Fiestro Events handles all venue bookings, theme decor setups, gourmet catering, artist bookings, and bridal concierge services in Kota.",
      },
      {
        question: "What is the best time for weddings in Kota?",
        answer:
          "The winter months from October to March have comfortable daytime temperatures and cool festive evenings ideal for outdoor ceremonies.",
      },
    ],
    defaultVenues: [
      {
        id: "kt-1",
        name: "WelcomHeritage Umed Bhawan Palace, Kota",
        city: "Kota",
        rating: 4.8,
        rooms: "32+",
        capacityText: "1000",
        img: "/img/fiestro-destination-5.png",
        slug: "welcomheritage-umed-bhawan-kota",
      },
      {
        id: "kt-2",
        name: "Country Inn & Suites by Radisson, Kota",
        city: "Kota",
        rating: 4.6,
        rooms: "85+",
        capacityText: "1200",
        img: "/img/fiestro-destination-3.png",
        slug: "country-inn-suites-kota",
      },
      {
        id: "kt-3",
        name: "Clarks Resort, Kota",
        city: "Kota",
        rating: 4.6,
        rooms: "75+",
        capacityText: "1500",
        img: "/img/udaipur-forest-img.png",
        slug: "clarks-resort-kota",
      },
      {
        id: "kt-4",
        name: "Hotel Surya Royal, Kota",
        city: "Kota",
        rating: 4.5,
        rooms: "60+",
        capacityText: "800",
        img: "/img/fiestro-destination-4.png",
        slug: "hotel-surya-royal-kota",
      },
      {
        id: "kt-5",
        name: "The Grand Chandiram, Kota",
        city: "Kota",
        rating: 4.5,
        rooms: "55+",
        capacityText: "1000",
        img: "/img/wedding-gallery-3.png",
        slug: "the-grand-chandiram-kota",
      },
      {
        id: "kt-6",
        name: "Royal Orchid Central, Kota",
        city: "Kota",
        rating: 4.6,
        rooms: "70+",
        capacityText: "900",
        img: "/img/fiestro-destination-3.png",
        slug: "royal-orchid-central-kota",
      },
      {
        id: "kt-7",
        name: "Keys Select by Lemon Tree, Kota",
        city: "Kota",
        rating: 4.5,
        rooms: "68+",
        capacityText: "800",
        img: "/img/mussorie-img-anout-card.png",
        slug: "keys-select-kota",
      },
      {
        id: "kt-8",
        name: "Brijraj Bhawan Palace, Kota",
        city: "Kota",
        rating: 4.7,
        rooms: "25+",
        capacityText: "600",
        img: "/img/jodhpur-tab-1.png",
        slug: "brijraj-bhawan-palace-kota",
      },
    ],
  },
  udaipur: {
    city: "Udaipur",
    state: "Rajasthan",
    title: "Wedding Venues In Udaipur",
    subtitle:
      "Find the best wedding venues in Udaipur at Fiestro Events. We showcase the latest photos, prices, wedding packages, amenities, & other info for you and help you to select wedding hotels in Udaipur. Contact Fiestro to book wedding hotels in Udaipur today.",
    searchPlaceholder: 'Search "The Leela Palace Udaipur"',
    seoDescription:
      "Udaipur, the magical City of Lakes, is universally recognized as one of the world's most romantic and luxurious wedding destinations. Celebrated for glistening lakeside palaces, historic marble courtyards, and sunset boat processions across Lake Pichola, Udaipur offers an unforgettable royal fairy-tale wedding. Popular choices include The Leela Palace Udaipur, Taj Lake Palace, The Oberoi Udaivilas, and Jagmandir Island Palace.",
    faqs: [
      {
        question: "What does an event planner do?",
        answer:
          "An event planner manages every aspect of an event, including venue selection, décor, catering, entertainment, guest management, logistics, and on-site coordination to ensure a seamless experience.",
      },
      {
        question: "How much does a destination wedding cost in Udaipur?",
        answer:
          "Lakeview palace weddings in Udaipur generally range from ₹40 Lakhs to ₹2.5 Cr+ depending on whether you choose private island palaces, 5-star lakeside resorts, or heritage havelis.",
      },
      {
        question: "Which are the best wedding venues in Udaipur?",
        answer:
          "Top venues in Udaipur include The Leela Palace, Taj Lake Palace, The Oberoi Udaivilas, Jagmandir Island Palace, Raffles Udaipur, and Aurika Udaipur.",
      },
      {
        question: "Can we have a boat entry for the bride and groom in Udaipur?",
        answer:
          "Yes! Lakeside venues on Lake Pichola allow grand floral-decorated shikara and luxury boat entries for the wedding couple.",
      },
      {
        question: "What is the best season for a wedding in Udaipur?",
        answer:
          "September through March is the peak wedding season with pleasant lake breezes and clear romantic skies.",
      },
      {
        question: "How far in advance should we book venues in Udaipur?",
        answer:
          "Due to high global demand, lakeside wedding palaces in Udaipur are typically reserved 8 to 12 months in advance.",
      },
    ],
    defaultVenues: [
      {
        id: "ud-1",
        name: "The Leela Palace, Udaipur",
        city: "Udaipur",
        rating: 4.9,
        rooms: "80+",
        capacityText: "800",
        img: "/img/udaipur-forest-img.png",
        slug: "leela-palace-udaipur",
      },
      {
        id: "ud-2",
        name: "Taj Lake Palace, Udaipur",
        city: "Udaipur",
        rating: 5.0,
        rooms: "83+",
        capacityText: "600",
        img: "/img/fiestro-destination-5.png",
        slug: "taj-lake-palace-udaipur",
      },
      {
        id: "ud-3",
        name: "The Oberoi Udaivilas, Udaipur",
        city: "Udaipur",
        rating: 5.0,
        rooms: "87+",
        capacityText: "1000",
        img: "/img/fiestro-destination-3.png",
        slug: "oberoi-udaivilas-udaipur",
      },
      {
        id: "ud-4",
        name: "Jagmandir Island Palace, Udaipur",
        city: "Udaipur",
        rating: 4.9,
        rooms: "40+",
        capacityText: "1200",
        img: "/img/fiestro-destination-4.png",
        slug: "jagmandir-island-palace-udaipur",
      },
      {
        id: "ud-5",
        name: "Aurika, Udaipur - Lemon Tree",
        city: "Udaipur",
        rating: 4.8,
        rooms: "139+",
        capacityText: "1500",
        img: "/img/mussorie-img-anout-card.png",
        slug: "aurika-udaipur",
      },
      {
        id: "ud-6",
        name: "Raffles Udaipur",
        city: "Udaipur",
        rating: 5.0,
        rooms: "101+",
        capacityText: "1000",
        img: "/img/beach-img.png",
        slug: "raffles-udaipur",
      },
      {
        id: "ud-7",
        name: "Radisson Blu Udaipur Palace",
        city: "Udaipur",
        rating: 4.7,
        rooms: "240+",
        capacityText: "1800",
        img: "/img/wedding-gallery-1.png",
        slug: "radisson-blu-udaipur",
      },
      {
        id: "ud-8",
        name: "Fateh Garh Palace, Udaipur",
        city: "Udaipur",
        rating: 4.7,
        rooms: "56+",
        capacityText: "700",
        img: "/img/udaipur-forest-img.png",
        slug: "fateh-garh-palace-udaipur",
      },
    ],
  },
  goa: {
    city: "Goa",
    state: "Goa",
    title: "Wedding Venues In Goa",
    subtitle:
      "Find the best wedding venues in Goa at Fiestro Events. We showcase the latest photos, prices, wedding packages, amenities, & other info for you and help you to select wedding hotels in Goa. Contact Fiestro to book wedding hotels in Goa today.",
    searchPlaceholder: 'Search "Taj Exotica Resort Goa"',
    seoDescription:
      "Goa is India's most beloved beach destination for barefoot luxury and seaside sunset weddings. From sprawling beachfront 5-star resorts in South Goa to vibrant cliffside villas in North Goa, Goa pairs tropical charm with world-class hospitality, beach cocktail sundowners, and lively night celebrations. Popular choices include Taj Exotica Resort, The Leela Goa, W Goa, and Grand Hyatt Goa.",
    faqs: [
      {
        question: "What does an event planner do?",
        answer:
          "An event planner manages every aspect of an event, including venue selection, décor, catering, entertainment, guest management, logistics, and on-site coordination to ensure a seamless experience.",
      },
      {
        question: "How much does a beach destination wedding in Goa cost?",
        answer:
          "A beach wedding in Goa typically costs between ₹30 Lakhs and ₹1.5 Cr for 100-250 guests across 2 to 3 days at a premium beachfront resort.",
      },
      {
        question: "Are beach weddings with sound permitted in Goa?",
        answer:
          "Yes, beach lawns and resort private beach stretches host ceremonies with legal sound permissions up to permissible hours, followed by indoor after-parties.",
      },
      {
        question: "Which are top luxury wedding resorts in Goa?",
        answer:
          "Top resorts include Taj Exotica, The Leela Goa, Grand Hyatt Goa, Alila Diwa, ITC Grand Goa, and W Goa.",
      },
      {
        question: "What is the best month for a Goa beach wedding?",
        answer:
          "November through February offers beautiful tropical breezes, clear sunsets, and minimal humidity.",
      },
      {
        question: "Can Fiestro Events assist with beach shacks, sundowner setups, and sound in Goa?",
        answer:
          "Yes, Fiestro Events provides beach setups, bohemian decor, international DJs, fresh seafood catering, and guest logistics.",
      },
    ],
    defaultVenues: [
      {
        id: "goa-1",
        name: "Taj Exotica Resort, Goa",
        city: "Goa",
        rating: 4.8,
        rooms: "140+",
        capacityText: "1200",
        img: "/img/beach-img.png",
        slug: "taj-exotica-resort-goa",
      },
      {
        id: "goa-2",
        name: "The Leela Goa",
        city: "Goa",
        rating: 4.9,
        rooms: "206+",
        capacityText: "1500",
        img: "/img/fiestro-destination-3.png",
        slug: "the-leela-goa",
      },
      {
        id: "goa-3",
        name: "Grand Hyatt Goa",
        city: "Goa",
        rating: 4.8,
        rooms: "313+",
        capacityText: "2000",
        img: "/img/fiestro-destination-5.png",
        slug: "grand-hyatt-goa",
      },
      {
        id: "goa-4",
        name: "W Goa, Vagator",
        city: "Goa",
        rating: 4.7,
        rooms: "121+",
        capacityText: "800",
        img: "/img/wedding-gallery-1.png",
        slug: "w-goa",
      },
      {
        id: "goa-5",
        name: "Alila Diwa Goa",
        city: "Goa",
        rating: 4.7,
        rooms: "153+",
        capacityText: "1000",
        img: "/img/fiestro-destination-4.png",
        slug: "alila-diwa-goa",
      },
      {
        id: "goa-6",
        name: "ITC Grand Goa Resort & Spa",
        city: "Goa",
        rating: 4.8,
        rooms: "252+",
        capacityText: "1800",
        img: "/img/beach-img.png",
        slug: "itc-grand-goa",
      },
      {
        id: "goa-7",
        name: "Caravela Beach Resort Goa",
        city: "Goa",
        rating: 4.5,
        rooms: "195+",
        capacityText: "900",
        img: "/img/wedding-gallery-2.png",
        slug: "caravela-beach-resort-goa",
      },
      {
        id: "goa-8",
        name: "Cidade de Goa - IHCL SeleQtions",
        city: "Goa",
        rating: 4.6,
        rooms: "207+",
        capacityText: "1200",
        img: "/img/fiestro-destination-5.png",
        slug: "cidade-de-goa",
      },
    ],
  },
};

function formatSlugToTitle(slug: string): string {
  if (!slug) return "Destination";
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function generateGenericDestinationData(slug: string): DestinationData {
  const cityName = formatSlugToTitle(slug);
  return {
    city: cityName,
    state: "India",
    title: `Wedding Venues In ${cityName}`,
    subtitle: `Find the best wedding venues in ${cityName} at Fiestro Events. We showcase the latest photos, prices, wedding packages, amenities, & other info for you and help you to select wedding hotels in ${cityName}. Contact Fiestro to book wedding hotels in ${cityName} today.`,
    searchPlaceholder: `Search hotels in ${cityName}...`,
    seoDescription: `${cityName} is one of India's most sought-after destinations for luxury weddings and grand celebrations. Offering a blend of traditional hospitality, magnificent architectural backdrops, and modern 5-star banquet spaces, ${cityName} caters to every couple's dream ceremony. Whether planning an intimate gathering or a lavish multi-day extravaganza, wedding hotels in ${cityName} provide picturesque banquet lawns, royal feasts, and seamless event coordination to create memories of a lifetime.`,
    faqs: [
      {
        question: "What does an event planner do?",
        answer:
          "An event planner manages every aspect of an event, including venue selection, décor, catering, entertainment, guest management, logistics, and on-site coordination to ensure a seamless experience.",
      },
      {
        question: `How much does a destination wedding cost in ${cityName}?`,
        answer: `A destination wedding in ${cityName} generally ranges from ₹20 Lakhs to ₹1 Cr+ depending on the venue type, guest capacity, and customized production requirements.`,
      },
      {
        question: `Which are the best wedding hotels in ${cityName}?`,
        answer: `Popular wedding hotels in ${cityName} include luxury 5-star properties, heritage resorts, and scenic banquet estates. Fiestro Events provides exclusive negotiated rates and date priority.`,
      },
      {
        question: `What is the best time for weddings in ${cityName}?`,
        answer: `The winter and spring seasons from October to March offer pleasant weather ideal for outdoor ceremonies and grand receptions in ${cityName}.`,
      },
      {
        question: `Does Fiestro Events manage catering and decor in ${cityName}?`,
        answer: `Yes, Fiestro Events provides 360-degree wedding planning services in ${cityName}, covering stage decor, audio-visuals, bridal makeup, gourmet catering, and guest transfers.`,
      },
      {
        question: `How early should we book our wedding hotel in ${cityName}?`,
        answer: `We recommend booking your preferred venue in ${cityName} 6 to 9 months ahead to secure prime auspicious wedding dates.`,
      },
    ],
    defaultVenues: [],
  };
}

export default function DestinationVenuesPage({ slug }: { slug: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams?.get("search") || "";

  const [hotelSearch, setHotelSearch] = useState<string>(initialQuery);
  const [activeFilterQuery, setActiveFilterQuery] = useState<string>(initialQuery);
  const [visibleCount, setVisibleCount] = useState<number>(8);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [liveVenues, setLiveVenues] = useState<DestinationVenueItem[] | null>(null);
  const [isLoadingLive, setIsLoadingLive] = useState<boolean>(true);
  const [crmData, setCrmData] = useState<CityVenuesCrmData | null>(null);

  // Search Suggestions State
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState<boolean>(false);

  const cleanSlug = (slug || "").toLowerCase().trim();

  const handleSelectSuggestionTerm = (term: string) => {
    setHotelSearch(term);
    setActiveFilterQuery(term);
    setIsSuggestionsOpen(false);
    setVisibleCount(8);
  };

  const handleSelectSuggestionCity = (city: string) => {
    setIsSuggestionsOpen(false);
    const destinationSlug = city
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    if (destinationSlug === cleanSlug) {
      setHotelSearch("");
      setActiveFilterQuery("");
      setVisibleCount(8);
    } else {
      router.push(`/venues/${destinationSlug}`);
    }
  };

  const handleSelectSuggestionVenue = (venue: VenueSuggestionVenue) => {
    setIsSuggestionsOpen(false);
    router.push(`/venues/${venue.slug}`);
  };
  const destData: DestinationData = useMemo(() => {
    return DESTINATIONS_CATALOG[cleanSlug] || generateGenericDestinationData(cleanSlug);
  }, [cleanSlug]);

  // Fetch dynamic sections from CRM for this city (city_hero, city_details, city_faqs)
  useEffect(() => {
    let isMounted = true;
    async function loadCrmData() {
      try {
        const data = await fetchCityVenuesCrmPage(cleanSlug);
        if (isMounted && data) {
          setCrmData(data);
          if (data.seoTitle && typeof document !== "undefined") {
            document.title = data.seoTitle;
          }
        }
      } catch (err) {
        console.warn("Could not load dynamic CRM city data:", err);
      }
    }
    loadCrmData();
    return () => {
      isMounted = false;
    };
  }, [cleanSlug]);

  // Dynamic fields from CRM with fallback to default catalog
  const heroHeading = crmData?.heroTitle || `Wedding Venues In ${destData.city}`;
  const heroSubtitle = crmData?.heroSubtitle || destData.subtitle;
  const detailsTitle = crmData?.detailsTitle || "";
  const detailsContent = crmData?.detailsContent || destData.seoDescription;
  const faqTitle = crmData?.faqTitle || "Frequently Asked Questions";
  const activeFaqs =
    crmData?.faqs && crmData.faqs.length > 0 ? crmData.faqs : destData.faqs;

  // Fetch live venues for this city from CMS backend
  useEffect(() => {
    let isMounted = true;
    async function fetchCityVenues() {
      setIsLoadingLive(true);
      try {
        const res = await fetchPublicVenues({
          city: destData.city,
          limit: 100,
        });
        if (isMounted) {
          if (res && Array.isArray(res.items) && res.items.length > 0) {
            const mapped: DestinationVenueItem[] = res.items.map((v) => ({
              id: String(v.id),
              name: v.name,
              city: v.city,
              address: v.address || "",
              venue_type: v.venue_type || "",
              rating: typeof v.rating === "number" ? v.rating : 4.8,
              rooms: v.rooms_count || "100+",
              capacityText: v.capacity_text || `${v.max_capacity} Guests`,
              img: v.hero_image || "/img/fiestro-destination-5.png",
              slug: v.slug || v.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
            }));
            setLiveVenues(mapped);
          } else {
            setLiveVenues([]);
          }
        }
      } catch (err) {
        console.warn("Could not load live destination venues:", err);
        if (isMounted) setLiveVenues([]);
      } finally {
        if (isMounted) setIsLoadingLive(false);
      }
    }

    fetchCityVenues();
    return () => {
      isMounted = false;
    };
  }, [destData.city]);

  // Combined Venues pool (only live backend venues, never pad with extra dummy cards)
  const allVenues: DestinationVenueItem[] = useMemo(() => {
    if (liveVenues !== null) {
      return liveVenues;
    }
    return isLoadingLive ? [] : destData.defaultVenues;
  }, [liveVenues, isLoadingLive, destData.defaultVenues]);

  // Filtered by searchable hotel name, location area, or venue type
  const filteredVenues = useMemo(() => {
    const rawQ = activeFilterQuery.trim().toLowerCase();
    if (!rawQ) return allVenues;

    const cityNameLow = (destData.city || "").toLowerCase();
    const cleanTokens = rawQ
      .replace(new RegExp(`\\b(in|at|of)\\s+${cityNameLow}\\b`, "gi"), "")
      .replace(new RegExp(`\\b${cityNameLow}\\b`, "gi"), "")
      .trim()
      .split(/\s+/)
      .filter((t) => t.length > 2);

    return allVenues.filter((v) => {
      const name = v.name.toLowerCase();
      const addr = (v.address || "").toLowerCase();
      const type = (v.venue_type || "").toLowerCase();
      const combined = `${name} ${addr} ${type}`;

      if (combined.includes(rawQ)) return true;
      if (name.includes(rawQ)) return true;

      if (cleanTokens.length > 0) {
        return cleanTokens.some((tok) => combined.includes(tok));
      }

      return false;
    });
  }, [allVenues, activeFilterQuery, destData.city]);

  const displayedVenues = useMemo(() => {
    return filteredVenues.slice(0, visibleCount);
  }, [filteredVenues, visibleCount]);

  const mobileSliderRef = useRef<HTMLDivElement>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  const handleMobileScroll = () => {
    if (mobileSliderRef.current) {
      const scrollLeft = mobileSliderRef.current.scrollLeft;
      const firstItem = mobileSliderRef.current.querySelector<HTMLElement>(".venues-mobile-slider-item");
      const itemWidth = firstItem ? firstItem.offsetWidth + 16 : 306;
      const newIndex = Math.round(scrollLeft / itemWidth);
      setActiveSlideIndex(Math.max(0, Math.min(filteredVenues.length - 1, newIndex)));
    }
  };

  const scrollToSlide = (index: number) => {
    if (mobileSliderRef.current) {
      const firstItem = mobileSliderRef.current.querySelector<HTMLElement>(".venues-mobile-slider-item");
      const itemWidth = firstItem ? firstItem.offsetWidth + 16 : 306;
      mobileSliderRef.current.scrollTo({
        left: index * itemWidth,
        behavior: "smooth",
      });
      setActiveSlideIndex(index);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuggestionsOpen(false);
    setActiveFilterQuery(hotelSearch.trim());
    setVisibleCount(8);
  };

  const handleClearSearch = () => {
    setHotelSearch("");
    setActiveFilterQuery("");
    setVisibleCount(8);
  };

  const handleViewMore = () => {
    setVisibleCount((prev) => Math.min(filteredVenues.length, prev + 8));
  };

  const renderCardContent = (venue: DestinationVenueItem) => (
    <div className="venue-detail-card h-100">
      {/* Hotel Image Wrapper */}
      <div className="venue-detail-img-wrapper">
        <img
          src={venue.img || "/img/fiestro-destination-5.png"}
          alt={venue.name}
          className="venue-detail-img"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/img/fiestro-destination-5.png";
          }}
        />
      </div>

      {/* Card Body */}
      <div className="venue-detail-body d-flex flex-column justify-content-between">
        <div>
          <h3 className="venue-detail-name text-truncate" title={venue.name}>
            {venue.name}
          </h3>

          {/* Ratings Row: 5 Gold Stars + Green Pill */}
          <div className="venue-detail-rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <i
                key={star}
                className={`bi bi-star-fill ${star <= Math.round(venue.rating || 4)
                    ? "venue-star"
                    : "venue-star-empty"
                  } me-1`}
              ></i>
            ))}
            <span className="venue-rating-badge">
              {(venue.rating || 4.0).toFixed(1)}
            </span>
          </div>

          {/* Specs Row: Room Available & Capacity */}
          <div className="venue-specs-row">
            <div className="venue-spec-col">
              <span className="venue-spec-icon">
                <img
                  src="/Rooms.svg"
                  alt="Rooms"
                  width={20}
                  height={20}
                  style={{
                    display: "inline-block",
                    verticalAlign: "middle",
                  }}
                />
              </span>
              <div className="venue-spec-info">
                <span className="venue-spec-label">Room Available</span>
                <span className="venue-spec-val">{venue.rooms}</span>
              </div>
            </div>

            <div className="venue-specs-divider"></div>

            <div className="venue-spec-col">
              <span className="venue-spec-icon">
                <img
                  src="/capacity-icon.svg"
                  alt="Capacity"
                  width={20}
                  height={20}
                  style={{
                    display: "inline-block",
                    verticalAlign: "middle",
                  }}
                />
              </span>
              <div className="venue-spec-info">
                <span className="venue-spec-label">Capacity</span>
                <span className="venue-spec-val">{venue.capacityText}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Explore Button */}
        <Link
          href={`/venues/${venue.slug || venue.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
          className="venue-explore-btn mt-3 text-decoration-none"
        >
          Explore Venue <i className="bi bi-arrow-right"></i>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="dest-venues-page-wrapper bg-white">
      {crmData?.customSchema && <PageJsonLd schema={crmData.customSchema} />}
      <main className="dest-venues-main-content">
        <div className="container-width py-5">
          {/* Top Heading & Subtitle (matching Image 3 & CRM city_hero) */}
          <div className="text-center mb-4">
            <h1 className="dest-venues-page-title mb-3">
              {heroHeading}
            </h1>
            <p className="dest-venues-page-subtitle">
              {heroSubtitle}
            </p>
          </div>

          {/* Search Bar Section (matching Image 3) */}
          <div className="dest-venues-search-section mb-5">
            <form onSubmit={handleSearchSubmit} className="dest-venues-search-form">
              <div className="dest-venues-search-input-box" ref={searchContainerRef}>
                <svg
                  className="dest-venues-search-icon"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#232323"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input
                  type="text"
                  className="dest-venues-search-input"
                  placeholder={destData.searchPlaceholder}
                  value={hotelSearch}
                  onFocus={() => setIsSuggestionsOpen(true)}
                  onChange={(e) => {
                    setHotelSearch(e.target.value);
                    // Live search filtering
                    setActiveFilterQuery(e.target.value);
                    setIsSuggestionsOpen(true);
                  }}
                  aria-label={`Search hotels in ${destData.city}`}
                />
                {hotelSearch && (
                  <button
                    type="button"
                    className="dest-venues-search-clear"
                    onClick={handleClearSearch}
                    aria-label="Clear hotel search"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                )}

                {/* Public Search Suggestions Dropdown */}
                <VenueSearchSuggestions
                  query={hotelSearch}
                  isOpen={isSuggestionsOpen}
                  onClose={() => setIsSuggestionsOpen(false)}
                  onSelectTerm={handleSelectSuggestionTerm}
                  onSelectCity={handleSelectSuggestionCity}
                  onSelectVenue={handleSelectSuggestionVenue}
                  containerRef={searchContainerRef}
                  city={destData.city || cleanSlug}
                  cityVenues={allVenues}
                />
              </div>
              <button type="submit" className="dest-venues-search-btn">
                Search
              </button>
            </form>

            {activeFilterQuery && (
              <div className="text-center mt-2">
                <span className="dest-search-result-hint">
                  Showing results for &ldquo;{activeFilterQuery}&rdquo; ({filteredVenues.length} found)
                  <button
                    type="button"
                    className="btn btn-link btn-sm text-decoration-none ms-2 p-0 text-danger"
                    onClick={handleClearSearch}
                  >
                    Reset
                  </button>
                </span>
              </div>
            )}
          </div>

          {/* Venues Display Section: Desktop Grid & Mobile Slider */}
          {isLoadingLive && allVenues.length === 0 ? (
            <div className="text-center py-5">
              <div className="spinner-border text-warning" role="status"></div>
              <p className="mt-2 text-muted">Loading venues in {destData.city}...</p>
            </div>
          ) : filteredVenues.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-building-x text-muted display-4 mb-3 d-block"></i>
              <h4 className="fw-semibold text-dark">No Venues Found</h4>
              <p className="text-muted">
                {activeFilterQuery
                  ? `No hotels found matching "${activeFilterQuery}" in ${destData.city}.`
                  : `No hotels found in ${destData.city} yet.`}
              </p>
              {activeFilterQuery && (
                <button
                  type="button"
                  className="btn btn-outline-danger px-4 py-2 mt-2"
                  onClick={handleClearSearch}
                >
                  Clear Search
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Desktop View Grid (>= 768px: 4 cards per row) */}
              <div className="d-none d-md-flex row g-4 row-cols-md-3 row-cols-lg-4 mb-5">
                {displayedVenues.map((venue, idx) => (
                  <div key={venue.id || idx} className="col">
                    {renderCardContent(venue)}
                  </div>
                ))}
              </div>

              {/* Mobile View Slider (< 768px: Horizontal Card Slider with Dots matching screenshot) */}
              <div className="d-block d-md-none mb-4">
                <div
                  className="venues-mobile-slider"
                  ref={mobileSliderRef}
                  onScroll={handleMobileScroll}
                >
                  {filteredVenues.map((venue, idx) => (
                    <div key={venue.id || idx} className="venues-mobile-slider-item">
                      {renderCardContent(venue)}
                    </div>
                  ))}
                </div>

                {/* Mobile Slider Dots Indicator (matching screenshot) */}
                {filteredVenues.length > 1 && (
                  <div className="dest-venues-mobile-dots">
                    {Array.from({ length: Math.min(filteredVenues.length, 5) }).map((_, dotIdx) => {
                      const isActive =
                        dotIdx === Math.min(activeSlideIndex, Math.min(filteredVenues.length, 5) - 1);
                      return (
                        <button
                          key={dotIdx}
                          type="button"
                          className={`dest-venues-dot ${isActive ? "active" : ""}`}
                          onClick={() => scrollToSlide(dotIdx)}
                          aria-label={`Go to slide ${dotIdx + 1}`}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}

          {/* View More Button (Desktop only, as mobile view has horizontal slider) */}
          {visibleCount < filteredVenues.length && (
            <div className="d-none d-md-block text-center mb-5">
              <button
                type="button"
                className="dest-venues-view-more-btn"
                onClick={handleViewMore}
              >
                View More <i className="bi bi-chevron-right ms-1"></i>
              </button>
            </div>
          )}

          {/* SEO Rich Description Section (matching Image 3 & CRM city_details) */}
          {detailsContent && (
            <div className="dest-venues-seo-container text-center mb-5">
              {detailsTitle && (
                <h2
                  className="dest-venues-seo-title mb-3"
                  style={{
                    fontFamily: "var(--font-futura-lt), Futura LT, sans-serif",
                    fontSize: "26px",
                    fontWeight: 500,
                    color: "#232323",
                  }}
                >
                  {detailsTitle}
                </h2>
              )}
              <p className="dest-venues-seo-text">
                {detailsContent}
              </p>
            </div>
          )}

          {/* Frequently Asked Questions Section (matching Image 3 & CRM city_faqs) */}
          {activeFaqs && activeFaqs.length > 0 && (
            <div className="dest-venues-faq-section">
              <h2 className="dest-venues-faq-title text-center">
                {faqTitle}
              </h2>

              <div className="row g-4 gx-lg-5">
                {/* Left Column */}
                <div className="col-12 col-md-6 d-flex flex-column gap-3">
                  {activeFaqs.slice(0, Math.ceil(activeFaqs.length / 2)).map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className={`dest-venues-faq-card ${isOpen ? "active" : ""}`}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      >
                        <div className="dest-venues-faq-card-header d-flex align-items-center justify-content-between">
                          <h3 className="dest-venues-faq-q-text m-0">
                            {faq.question}
                          </h3>
                          <span className="dest-venues-faq-circle-icon">
                            <i className={`bi bi-chevron-${isOpen ? "up" : "down"}`}></i>
                          </span>
                        </div>
                        {isOpen && (
                          <p className="dest-venues-faq-a-text mt-3 mb-0">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Right Column */}
                <div className="col-12 col-md-6 d-flex flex-column gap-3">
                  {activeFaqs.slice(Math.ceil(activeFaqs.length / 2)).map((faq, idx) => {
                    const actualIdx = idx + Math.ceil(activeFaqs.length / 2);
                    const isOpen = openFaqIndex === actualIdx;
                    return (
                      <div
                        key={actualIdx}
                        className={`dest-venues-faq-card ${isOpen ? "active" : ""}`}
                        onClick={() => setOpenFaqIndex(isOpen ? null : actualIdx)}
                      >
                        <div className="dest-venues-faq-card-header d-flex align-items-center justify-content-between">
                          <h3 className="dest-venues-faq-q-text m-0">
                            {faq.question}
                          </h3>
                          <span className="dest-venues-faq-circle-icon">
                            <i className={`bi bi-chevron-${isOpen ? "up" : "down"}`}></i>
                          </span>
                        </div>
                        {isOpen && (
                          <p className="dest-venues-faq-a-text mt-3 mb-0">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}