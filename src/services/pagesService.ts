const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://cmsapi.fiestroevents.com/api/v1";

function recordPageAccess(pageId?: number) {
  if (!pageId || typeof fetch === "undefined") return;
  try {
    fetch(`${API_BASE_URL}/pages/${pageId}/analytics/view`, {
      method: "POST",
      headers: { Accept: "application/json" },
      keepalive: true,
    }).catch(() => { });
  } catch { }
}

export interface CreatorItem {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface FeaturedPlatformItem {
  id?: number;
  name: string;
  rating: string;
  iconSrc: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface AboutHeroSection {
  title: string;
  tagline: string;
  description: string;
}

export interface AboutVisionSection {
  title: string;
  description: string;
  image: string;
}

export interface AboutMissionSection {
  title: string;
  description: string;
  image: string;
}

export interface AboutCreatorsSection {
  title: string;
  creators: CreatorItem[];
}

export interface AboutFeaturedOnSection {
  title: string;
  platforms: FeaturedPlatformItem[];
}

export interface AboutStatsSection {
  title: string;
  stats: StatItem[];
}

export interface AboutSeoFooterSection {
  title: string;
  content: string;
}

export interface ParsedAboutUsData {
  title: string;
  seo_title?: string;
  meta_description?: string;
  focus_keywords?: string[];
  canonical_url?: string;
  og_title?: string;
  og_description?: string;
  og_type?: string;
  og_image?: string;
  og_url?: string;
  twitter_card_type?: string;
  twitter_title?: string;
  twitter_description?: string;
  twitter_image?: string;
  twitter_creator?: string;
  sitemap_include?: boolean;
  custom_schema?: any;
  hero: AboutHeroSection;
  vision: AboutVisionSection;
  mission: AboutMissionSection;
  creators: AboutCreatorsSection;
  featuredOn: AboutFeaturedOnSection;
  stats: AboutStatsSection;
  seoFooter?: AboutSeoFooterSection;
}

export const DEFAULT_ABOUT_DATA: ParsedAboutUsData = {
  title: "About Us",
  seo_title: "About Us | Fiestro Events - Premier Wedding & Event Planners",
  meta_description:
    "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
  focus_keywords: ["Wedding Planner", "Destination Wedding", "Event Management", "Fiestro Events"],
  canonical_url: "https://fiestroevents.com/about-us",
  og_title: "About Us | Fiestro Events",
  og_description:
    "Every wedding tells a unique story, and this celebration was no exception. Discover how Fiestro Events crafts bespoke luxury weddings and unforgettable celebrations.",
  og_type: "website",
  og_image: "/img/udaipur-forest-img.png",
  og_url: "https://fiestroevents.com/about-us",
  twitter_card_type: "summary_large_image",
  twitter_title: "About Us | Fiestro Events",
  twitter_description:
    "Every wedding tells a unique story, and this celebration was no exception. Discover how Fiestro Events crafts bespoke luxury weddings.",
  twitter_image: "/img/udaipur-forest-img.png",
  twitter_creator: "@fiestroevents",
  sitemap_include: true,
  custom_schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://fiestroevents.com/#organization",
        name: "Fiestro Events",
        url: "https://fiestroevents.com",
        logo: "https://fiestroevents.com/img/logo.png",
        description: "Premier luxury wedding & corporate event planning management company."
      },
      {
        "@type": "WebPage",
        "@id": "https://fiestroevents.com/about-us#webpage",
        url: "https://fiestroevents.com/about-us",
        name: "About Us | Fiestro Events",
        description: "Every wedding tells a unique story, and this celebration was no exception.",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://fiestroevents.com"
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "About Us",
              item: "https://fiestroevents.com/about-us"
            }
          ]
        }
      }
    ]
  },
  hero: {
    title: "About Us",
    tagline: "When you bring us your love story,\nWe potray its reflection on your big day.",
    description:
      "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
  },
  vision: {
    title: "Our Vision",
    description:
      "At Fiestro, our vision is to transform weddings and celebrations into extraordinary experiences that are deeply personal, beautifully designed, and unforgettable. We aim to be a trusted partner for couples who seek more than just an event—they seek a celebration that truly reflects their story, traditions, dreams, and individuality. From intimate ceremonies to grand destination weddings, we bring together creativity, thoughtful planning, refined aesthetics, and seamless execution. Our goal is to set new standards in wedding experiences by combining innovative ideas with timeless elegance, ensuring every detail feels intentional and every moment becomes a cherished memory for couples, families, and guests.",
    image: "/img/udaipur-forest-img.png",
  },
  mission: {
    title: "Our Mission",
    description:
      "At Fiestro, our vision is to transform weddings and celebrations into extraordinary experiences that are deeply personal, beautifully designed, and unforgettable. We aim to be a trusted partner for couples who seek more than just an event—they seek a celebration that truly reflects their story, traditions, dreams, and individuality. From intimate ceremonies to grand destination weddings, we bring together creativity, thoughtful planning, refined aesthetics, and seamless execution. Our goal is to set new standards in wedding experiences by combining innovative ideas with timeless elegance, ensuring every detail feels intentional and every moment becomes a cherished memory for couples, families, and guests.",
    image: "/img/goa-beach-landscape.png",
  },
  creators: {
    title: "Meet The Creators",
    creators: [
      {
        name: "Sajjan Gill",
        role: "Founder & Managing Director",
        bio: "At Fiestro, our vision is to transform weddings and celebrations into extraordinary experiences that are deeply personal, beautifully designed, and unforgettable. We aim to be a trusted partner for couples who seek more than just an event—they seek a celebration that truly reflects their story, traditions, dreams, and individuality. From intimate ceremonies to grand destination weddings, we bring together creativity, thoughtful planning, refined aesthetics, and seamless execution. Our goal is to set new standards in wedding experiences by combining innovative ideas with timeless elegance, ensuring every detail feels intentional and every moment becomes a cherished memory for couples, families, and guests.",
        image: "/img/creators-2.png",
      },
      {
        name: "Riddhi Jain",
        role: "Creative Director",
        bio: "At Fiestro, our vision is to transform weddings and celebrations into extraordinary experiences that are deeply personal, beautifully designed, and unforgettable. We aim to be a trusted partner for couples who seek more than just an event—they seek a celebration that truly reflects their story, traditions, dreams, and individuality. From intimate ceremonies to grand destination weddings, we bring together creativity, thoughtful planning, refined aesthetics, and seamless execution. Our goal is to set new standards in wedding experiences by combining innovative ideas with timeless elegance, ensuring every detail feels intentional and every moment becomes a cherished memory for couples, families, and guests.",
        image: "/img/creators-1.png",
      },
    ],
  },
  featuredOn: {
    title: "Featured On",
    platforms: [
      {
        id: 1,
        name: "WedMeGood",
        rating: "4.8",
        iconSrc: "/img/features-1.svg",
      },
      {
        id: 2,
        name: "WeddingWire",
        rating: "4.8",
        iconSrc: "/img/features-2.svg",
      },
      {
        id: 3,
        name: "WeddingSutra",
        rating: "4.8",
        iconSrc: "/img/features-3.svg",
      },
      {
        id: 4,
        name: "Venue Look",
        rating: "4.8",
        iconSrc: "/img/features-4.svg",
      },
    ],
  },
  stats: {
    title: "Years of Creating Extraordinary Experiences",
    stats: [
      { value: "13+", label: "Years of Excellence" },
      { value: "100%", label: "Tailored Experiences" },
      { value: "100+", label: "Experiential Weddings" },
    ],
  },
  seoFooter: {
    title: "About Us – Fiestro Events",
    content:
      "Fiestro Events is a premier luxury event planning and management company specializing in grand destination weddings, corporate events, and bespoke celebrations across India and worldwide.",
  },
};

export async function fetchAboutUsPage(): Promise<ParsedAboutUsData> {
  try {
    const url = `${API_BASE_URL}/pages/slug/about-us?t=${Date.now()}`;
    const res = await fetch(url, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      console.warn(`[PagesService] fetchAboutUsPage response status: ${res.status}`);
      return DEFAULT_ABOUT_DATA;
    }

    const data = await res.json();
    if (!data) return DEFAULT_ABOUT_DATA;
    recordPageAccess(data.id);

    // Collect all section blocks from sections dictionary or content_json.sections array
    const sectionsMap: Record<string, any> = {};

    if (data.sections && typeof data.sections === "object" && !Array.isArray(data.sections)) {
      Object.assign(sectionsMap, data.sections);
    }

    const rawSections =
      data.published_version?.content_json?.sections ||
      data.content_json?.sections ||
      (Array.isArray(data.sections) ? data.sections : []);

    if (Array.isArray(rawSections)) {
      rawSections.forEach((sec: any) => {
        if (!sec) return;
        const key = sec.type || sec.sectionId || sec.section_type;
        if (key && sec.settings) {
          sectionsMap[key] = { ...sectionsMap[key], ...sec.settings };
        }
      });
    }

    // Merge into structured model with type-safe fallbacks
    const heroSettings = sectionsMap["about_hero"] || {};
    const visionSettings = sectionsMap["about_vision"] || {};
    const missionSettings = sectionsMap["about_mission"] || {};
    const creatorsSettings = sectionsMap["about_creators"] || {};
    const featuredSettings = sectionsMap["about_featured_on"] || {};
    const statsSettings = sectionsMap["about_stats"] || {};
    const footerSettings = sectionsMap["seo_footer"] || {};

    let parsedSchema = data.custom_schema;
    if (typeof parsedSchema === "string") {
      try {
        parsedSchema = JSON.parse(parsedSchema);
      } catch {
        // keep string or default
      }
    }

    return {
      title: data.title || DEFAULT_ABOUT_DATA.title,
      seo_title: data.seo_title || data.title || DEFAULT_ABOUT_DATA.seo_title,
      meta_description: data.meta_description || data.description || DEFAULT_ABOUT_DATA.meta_description,
      focus_keywords: Array.isArray(data.focus_keywords) ? data.focus_keywords : DEFAULT_ABOUT_DATA.focus_keywords,
      canonical_url: data.canonical_url || DEFAULT_ABOUT_DATA.canonical_url,
      og_title: data.og_title || data.seo_title || data.title || DEFAULT_ABOUT_DATA.og_title,
      og_description: data.og_description || data.meta_description || data.description || DEFAULT_ABOUT_DATA.og_description,
      og_type: data.og_type || "website",
      og_image: data.og_image || DEFAULT_ABOUT_DATA.og_image,
      og_url: data.og_url || data.canonical_url || DEFAULT_ABOUT_DATA.og_url,
      twitter_card_type: data.twitter_card_type || "summary_large_image",
      twitter_title: data.twitter_title || data.seo_title || data.title || DEFAULT_ABOUT_DATA.twitter_title,
      twitter_description: data.twitter_description || data.meta_description || data.description || DEFAULT_ABOUT_DATA.twitter_description,
      twitter_image: data.twitter_image || data.og_image || DEFAULT_ABOUT_DATA.twitter_image,
      twitter_creator: data.twitter_creator || DEFAULT_ABOUT_DATA.twitter_creator,
      sitemap_include: data.sitemap_include ?? true,
      custom_schema: parsedSchema || DEFAULT_ABOUT_DATA.custom_schema,

      hero: {
        title: heroSettings.title || DEFAULT_ABOUT_DATA.hero.title,
        tagline: heroSettings.tagline || DEFAULT_ABOUT_DATA.hero.tagline,
        description: heroSettings.description || DEFAULT_ABOUT_DATA.hero.description,
      },
      vision: {
        title: visionSettings.title || DEFAULT_ABOUT_DATA.vision.title,
        description: visionSettings.description || DEFAULT_ABOUT_DATA.vision.description,
        image: visionSettings.image || DEFAULT_ABOUT_DATA.vision.image,
      },
      mission: {
        title: missionSettings.title || DEFAULT_ABOUT_DATA.mission.title,
        description: missionSettings.description || DEFAULT_ABOUT_DATA.mission.description,
        image: missionSettings.image || DEFAULT_ABOUT_DATA.mission.image,
      },
      creators: {
        title: creatorsSettings.title || DEFAULT_ABOUT_DATA.creators.title,
        creators:
          Array.isArray(creatorsSettings.creators) && creatorsSettings.creators.length > 0
            ? creatorsSettings.creators
            : DEFAULT_ABOUT_DATA.creators.creators,
      },
      featuredOn: {
        title: featuredSettings.title || DEFAULT_ABOUT_DATA.featuredOn.title,
        platforms: (() => {
          let rawPlatforms =
            featuredSettings.partners ||
            featuredSettings.platforms ||
            featuredSettings.items ||
            featuredSettings.logos;
          if (typeof rawPlatforms === "string") {
            try {
              rawPlatforms = JSON.parse(rawPlatforms);
            } catch { }
          }
          return Array.isArray(rawPlatforms) && rawPlatforms.length > 0
            ? rawPlatforms.map((p: any, idx: number) => ({
              id: p.id || idx + 1,
              name: p.name || p.title || `Brand ${idx + 1}`,
              rating: p.rating || "4.8",
              iconSrc: p.image || p.iconSrc || p.icon || p.logo || `/img/featured-${(idx % 5) + 1}.png`,
            }))
            : DEFAULT_ABOUT_DATA.featuredOn.platforms;
        })(),
      },
      stats: {
        title: statsSettings.title || DEFAULT_ABOUT_DATA.stats.title,
        stats:
          Array.isArray(statsSettings.stats) && statsSettings.stats.length > 0
            ? statsSettings.stats
            : DEFAULT_ABOUT_DATA.stats.stats,
      },
      seoFooter: {
        title: footerSettings.title || DEFAULT_ABOUT_DATA.seoFooter?.title || "",
        content: footerSettings.content || DEFAULT_ABOUT_DATA.seoFooter?.content || "",
      },
    };
  } catch (err) {
    console.warn("[PagesService] Failed to load CMS page data:", err);
    return DEFAULT_ABOUT_DATA;
  }
}

export interface ContactHeroSection {
  title: string;
  description: string;
}

export interface ContactInfoBarSection {
  office_title: string;
  office_address: string;
  office_icon: string;
  phone_title: string;
  phone_number: string;
  phone_icon: string;
  mail_title: string;
  mail_address: string;
  mail_icon: string;
}

export interface ContactPlanningSection {
  planning_title: string;
  planning_description: string;
  map_iframe_url: string;
  form_disclaimer: string;
}

export interface ContactSeoFooterSection {
  title: string;
  content: string;
}

export interface ParsedContactUsData {
  title: string;
  seo_title?: string;
  meta_description?: string;
  focus_keywords?: string[];
  canonical_url?: string;
  og_title?: string;
  og_description?: string;
  og_type?: string;
  og_image?: string;
  og_url?: string;
  twitter_card_type?: string;
  twitter_title?: string;
  twitter_description?: string;
  twitter_image?: string;
  twitter_creator?: string;
  sitemap_include?: boolean;
  custom_schema?: any;
  hero: ContactHeroSection;
  infoBar: ContactInfoBarSection;
  planning: ContactPlanningSection;
  seoFooter?: ContactSeoFooterSection;
}

export const DEFAULT_CONTACT_DATA: ParsedContactUsData = {
  title: "Contact Us",
  seo_title: "Contact Us | Fiestro Events - Luxury Wedding & Event Planners",
  meta_description:
    "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
  focus_keywords: ["Contact Fiestro Events", "Wedding Planner Contact", "Jaipur Event Planners"],
  canonical_url: "https://fiestroevents.com/contact-us",
  og_title: "Contact Us | Fiestro Events",
  og_description:
    "Every wedding tells a unique story. Get in touch with Fiestro Events to start planning your dream wedding.",
  og_type: "website",
  og_image: "/img/fiestro-logo.svg",
  og_url: "https://fiestroevents.com/contact-us",
  twitter_card_type: "summary_large_image",
  twitter_title: "Contact Us | Fiestro Events",
  twitter_description:
    "Every wedding tells a unique story. Get in touch with Fiestro Events to start planning your dream wedding.",
  twitter_image: "/img/fiestro-logo.svg",
  twitter_creator: "@fiestroevents",
  sitemap_include: true,
  custom_schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": "https://fiestroevents.com/contact-us#webpage",
        url: "https://fiestroevents.com/contact-us",
        name: "Contact Us | Fiestro Events",
        description: "Get in touch with Fiestro Events for luxury wedding planning and event management."
      }
    ]
  },
  hero: {
    title: "Contact Us",
    description:
      "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
  },
  infoBar: {
    office_title: "Our Office",
    office_address:
      "Fiestro Events Plot N-121,01st Floor, Chitrakoot Marg, Vaishali Nagar Jaipur, Rajasthan , India( 302021)",
    office_icon: "/img/contact-icon-1.svg",
    phone_title: "Call Us",
    phone_number: "+91-7838426565",
    phone_icon: "/img/contact-icon-2.svg",
    mail_title: "Mail Us",
    mail_address: "info@fiestroevents.com",
    mail_icon: "/img/contact-icon-3.svg",
  },
  planning: {
    planning_title: "Let's Start Planning Your Dream Wedding",
    planning_description:
      "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
    map_iframe_url:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.997523522292!2d75.73915029999999!3d26.9035737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db360555554dd%3A0xc7f025cc5215b93e!2sFiestro%20Events!5e0!3m2!1sen!2sin!4v1786706409163!5m2!1sen!2sin",
    form_disclaimer: "Your Data is 100% Confidential or encrypted in our Non-Disclosure Agreement",
  },
  seoFooter: {
    title: "Contact Us – Fiestro Events",
    content:
      "Get in touch with Fiestro Events for luxury wedding planning, destination weddings, and corporate event management in Jaipur and worldwide. Our team is available to assist you with bespoke wedding concepts, venue bookings, and seamless event execution.",
  },
};

export async function fetchContactUsPage(): Promise<ParsedContactUsData> {
  try {
    const res = await fetch(`${API_BASE_URL}/pages/slug/contact-us`, {
      next: { revalidate: 60, tags: ["page-contact-us"] },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      return DEFAULT_CONTACT_DATA;
    }

    const data = await res.json();
    if (!data) return DEFAULT_CONTACT_DATA;
    recordPageAccess(data.id);

    const sectionsMap: Record<string, any> = {};

    if (data.sections && typeof data.sections === "object" && !Array.isArray(data.sections)) {
      Object.assign(sectionsMap, data.sections);
    }

    const rawSections =
      data.published_version?.content_json?.sections ||
      data.content_json?.sections ||
      (Array.isArray(data.sections) ? data.sections : []);

    if (Array.isArray(rawSections)) {
      rawSections.forEach((sec: any) => {
        if (!sec) return;
        const key = sec.type || sec.sectionId || sec.section_type;
        if (key && sec.settings) {
          sectionsMap[key] = { ...sectionsMap[key], ...sec.settings };
        }
      });
    }

    const heroSettings = sectionsMap["contact_hero"] || {};
    const infoSettings = sectionsMap["contact_info_bar"] || sectionsMap["contact_methods"] || {};
    const planningSettings = sectionsMap["contact_planning"] || {};
    const footerSettings = sectionsMap["seo_footer"] || {};

    let parsedSchema = data.custom_schema;
    if (typeof parsedSchema === "string") {
      try {
        parsedSchema = JSON.parse(parsedSchema);
      } catch {
        // keep fallback
      }
    }

    return {
      title: data.title || DEFAULT_CONTACT_DATA.title,
      seo_title: data.seo_title || data.title || DEFAULT_CONTACT_DATA.seo_title,
      meta_description: data.meta_description || data.description || DEFAULT_CONTACT_DATA.meta_description,
      focus_keywords: Array.isArray(data.focus_keywords) ? data.focus_keywords : DEFAULT_CONTACT_DATA.focus_keywords,
      canonical_url: data.canonical_url || DEFAULT_CONTACT_DATA.canonical_url,
      og_title: data.og_title || data.seo_title || data.title || DEFAULT_CONTACT_DATA.og_title,
      og_description: data.og_description || data.meta_description || data.description || DEFAULT_CONTACT_DATA.og_description,
      og_type: data.og_type || "website",
      og_image: data.og_image || DEFAULT_CONTACT_DATA.og_image,
      og_url: data.og_url || data.canonical_url || DEFAULT_CONTACT_DATA.og_url,
      twitter_card_type: data.twitter_card_type || "summary_large_image",
      twitter_title: data.twitter_title || data.seo_title || data.title || DEFAULT_CONTACT_DATA.twitter_title,
      twitter_description: data.twitter_description || data.meta_description || data.description || DEFAULT_CONTACT_DATA.twitter_description,
      twitter_image: data.twitter_image || data.og_image || DEFAULT_CONTACT_DATA.twitter_image,
      twitter_creator: data.twitter_creator || DEFAULT_CONTACT_DATA.twitter_creator,
      sitemap_include: data.sitemap_include ?? true,
      custom_schema: parsedSchema || DEFAULT_CONTACT_DATA.custom_schema,

      hero: {
        title: heroSettings.title || DEFAULT_CONTACT_DATA.hero.title,
        description: heroSettings.description || DEFAULT_CONTACT_DATA.hero.description,
      },
      infoBar: {
        office_title: infoSettings.office_title || DEFAULT_CONTACT_DATA.infoBar.office_title,
        office_address: infoSettings.office_address || DEFAULT_CONTACT_DATA.infoBar.office_address,
        office_icon: infoSettings.office_icon || DEFAULT_CONTACT_DATA.infoBar.office_icon,
        phone_title: infoSettings.phone_title || DEFAULT_CONTACT_DATA.infoBar.phone_title,
        phone_number: infoSettings.phone_number || DEFAULT_CONTACT_DATA.infoBar.phone_number,
        phone_icon: infoSettings.phone_icon || DEFAULT_CONTACT_DATA.infoBar.phone_icon,
        mail_title: infoSettings.mail_title || DEFAULT_CONTACT_DATA.infoBar.mail_title,
        mail_address: infoSettings.mail_address || DEFAULT_CONTACT_DATA.infoBar.mail_address,
        mail_icon: infoSettings.mail_icon || DEFAULT_CONTACT_DATA.infoBar.mail_icon,
      },
      planning: {
        planning_title: planningSettings.planning_title || DEFAULT_CONTACT_DATA.planning.planning_title,
        planning_description: planningSettings.planning_description || DEFAULT_CONTACT_DATA.planning.planning_description,
        map_iframe_url: planningSettings.map_iframe_url || DEFAULT_CONTACT_DATA.planning.map_iframe_url,
        form_disclaimer: planningSettings.form_disclaimer || DEFAULT_CONTACT_DATA.planning.form_disclaimer,
      },
      seoFooter: {
        title: footerSettings.title || DEFAULT_CONTACT_DATA.seoFooter?.title || "",
        content: footerSettings.content || DEFAULT_CONTACT_DATA.seoFooter?.content || "",
      },
    };
  } catch (err) {
    console.warn("[PagesService] Failed to load Contact Us page data:", err);
    return DEFAULT_CONTACT_DATA;
  }
}

// ----------------------------------------------------
// Home Page Interfaces and Service Fetcher
// ----------------------------------------------------

export interface HomeHeroSection {
  title: string;
  colored_text?: string;
  description: string;
  button_text: string;
  button_link: string;
}

export interface DestinationCard {
  title: string;
  description: string;
  image: string;
  linkUrl?: string;
  link?: string;
  icon?: string;
  iconImage?: string;
}

export interface DestinationTab {
  tabName: string;
  title?: string;
  cards: DestinationCard[];
}

export interface HomeDestinationsSection {
  title: string;
  description: string;
  tabs?: DestinationTab[];
  destinations?: DestinationCard[];
}

export interface HomePopularVenuesCitiesSection {
  title: string;
  cities?: Array<{
    title: string;
    description: string;
    image: string;
    linkUrl?: string;
  }>;
}

export interface HomeTopVenuesSection {
  title: string;
  view_all_link: string;
  source_mode?: "auto" | "manual";
  default_city?: string;
  venues?: Array<{
    title: string;
    description?: string;
    image: string;
    linkUrl?: string;
    rating?: number;
    rooms_count?: string;
    capacity_text?: string;
  }>;
}

export interface HomeServiceItem {
  title: string;
  description: string;
  image?: string;
  icon?: string;
  iconImage?: string;
  linkUrl?: string;
  link?: string;
}

export interface HomeServicesSection {
  title: string;
  description: string;
  services?: HomeServiceItem[];
  button_text: string;
  button_link: string;
}

export interface HomeStatsSection {
  title: string;
  stats: StatItem[];
}

export interface HomeTypesOfWeddingSection {
  title: string;
  description: string;
  wedding_types?: Array<{
    title: string;
    description: string;
    image: string;
    linkUrl?: string;
  }>;
}

export interface HomeRealWeddingsSection {
  title: string;
  weddings?: Array<{
    title: string;
    venue?: string;
    location?: string;
    subtitle?: string;
    banner?: string;
    bannerImage?: string;
    avatar?: string;
    avatarImage?: string;
    description: string;
    link?: string;
    linkUrl?: string;
  }>;
}

export interface HomeReviewsSection {
  title: string;
  reviews?: Array<{
    title: string;
    subtitle?: string;
    description: string;
    image?: string;
    linkUrl?: string;
    rating?: number;
  }>;
}

export interface HomeFaqsSection {
  title: string;
  items?: Array<{
    question: string;
    answer: string;
  }>;
}

export interface HomePopularSearchItem {
  link?: string;
  text?: string;
  title?: string;
}

export interface HomePopularSearchesSection {
  title: string;
  searches?: Array<string | HomePopularSearchItem>;
}

export interface HomeSeoFooterSection {
  title: string;
  content: string;
}

export interface ParsedHomePageData {
  title: string;
  seo_title?: string;
  meta_description?: string;
  focus_keywords?: string[];
  canonical_url?: string;
  og_title?: string;
  og_description?: string;
  og_type?: string;
  og_image?: string;
  og_url?: string;
  twitter_card_type?: string;
  twitter_title?: string;
  twitter_description?: string;
  twitter_image?: string;
  twitter_creator?: string;
  sitemap_include?: boolean;
  custom_schema?: any;

  hero: HomeHeroSection;
  destinations: HomeDestinationsSection;
  popularVenuesCities: HomePopularVenuesCitiesSection;
  topVenues: HomeTopVenuesSection;
  services: HomeServicesSection;
  stats: HomeStatsSection;
  typesOfWedding: HomeTypesOfWeddingSection;
  featuredOn?: AboutFeaturedOnSection;
  realWeddings: HomeRealWeddingsSection;
  reviews: HomeReviewsSection;
  faqs: HomeFaqsSection;
  popularSearches: HomePopularSearchesSection;
  seoFooter?: HomeSeoFooterSection;
}

export const DEFAULT_HOME_DATA: ParsedHomePageData = {
  title: "Fiestro Events - Luxury Wedding & Event Planners",
  seo_title: "Fiestro Events | Luxury Wedding Planners & Destination Events",
  meta_description:
    "Discover luxury wedding venues, expert planning, décor, hospitality, and end-to-end wedding management across India and worldwide with Fiestro Events.",
  focus_keywords: [
    "Wedding Planner",
    "Destination Wedding",
    "Luxury Event Management",
    "Jaipur Wedding Planner",
    "Udaipur Palace Wedding",
  ],
  canonical_url: "https://fiestroevents.com",
  og_title: "Fiestro Events | Luxury Wedding & Event Management",
  og_description:
    "Discover luxury wedding venues, expert planning, décor, hospitality, and end-to-end wedding management—all in one place.",
  og_type: "website",
  og_image: "/img/fiestro-logo.svg",
  og_url: "https://fiestroevents.com",
  twitter_card_type: "summary_large_image",
  twitter_title: "Fiestro Events | Luxury Wedding & Event Management",
  twitter_description:
    "Discover luxury wedding venues, expert planning, décor, hospitality, and end-to-end wedding management.",
  twitter_image: "/img/fiestro-logo.svg",
  twitter_creator: "@fiestroevents",
  sitemap_include: true,
  custom_schema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://fiestroevents.com/#organization",
        name: "Fiestro Events",
        url: "https://fiestroevents.com",
        logo: "https://fiestroevents.com/img/fiestro-logo.svg",
        description:
          "Fiestro Events is a premier luxury wedding planning and destination event management company.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Plot N-121, 01st Floor, Chitrakoot Marg, Vaishali Nagar",
          addressLocality: "Jaipur",
          addressRegion: "Rajasthan",
          postalCode: "302021",
          addressCountry: "IN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-7838426565",
          contactType: "customer service",
          email: "info@fiestroevents.com",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://fiestroevents.com/#website",
        url: "https://fiestroevents.com",
        name: "Fiestro Events",
        publisher: {
          "@id": "https://fiestroevents.com/#organization",
        },
      },
    ],
  },

  hero: {
    title: "Creating Unforgettable Events",
    colored_text: "Events",
    description:
      "Discover luxury wedding venues, expert planning, décor, hospitality, and end-to-end wedding management—all in one place.",
    button_text: "Plan My Event",
    button_link: "/contact-us",
  },
  destinations: {
    title: "Fiestro Destination",
    description:
      "Fiestro Events is continuously exploring iconic wedding destinations across India and internationally, bringing couples unique venues and unforgettable experiences. From royal palaces and luxury resorts to exotic beaches and scenic mountain retreats, we turn dream weddings into reality with expert planning, creativity, and flawless execution.",
    tabs: [
      {
        tabName: "India",
        cards: [
          {
            title: "Jaipur, Rajasthan",
            description: "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
            image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/147/7e5ee143-b69c-4d5a-956a-70395587968a-Jaipur.webp",
            linkUrl: "/destination-wedding-planner-in-jaipur",
          },
          {
            title: "Udaipur, Rajasthan",
            description: "Serene lakes and romantic palaces make Udaipur the ultimate destination for couples.",
            image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/147/3cade2fd-cba6-4d13-ae9a-0e831aecb6ef-Udaipur (1).webp",
            linkUrl: "/destination-wedding-planner-in-udaipur",
          },
          {
            title: "Pushkar, Rajasthan",
            description: "Peaceful temples and scenic lake backdrops for a traditional, soulful wedding vibe.",
            image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/147/061ca679-b195-465d-8ca3-2399270c1ea2-Pushkar.webp",
            linkUrl: "/destinations/pushkar",
          },
          {
            title: "Jaisalmer, Rajasthan",
            description: "Golden sands, majestic forts, and rich heritage create a magical desert wedding experience.",
            image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/147/f6769112-27b4-4ffc-957f-f53b8f4fb9d1-jaisalmer.webp",
            linkUrl: "/destination-wedding-planner-in-jaisalmer",
          },
          {
            title: "New Delhi",
            description: "Grand wedding halls, modern amenities, and vibrant culture make New Delhi a premier choice.",
            image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/147/1d4449f5-cf4f-4769-8356-734a35cd8d88-Delhi.webp",
            linkUrl: "/destination-wedding-planner-in-delhi",
          },
          {
            title: "Goa Beachfront",
            description: "Sun-kissed beaches, beautiful sunsets, and tropical vibes for a perfect seaside wedding.",
            image: "/img/fiestro-destination-3.png",
            linkUrl: "/destination-wedding-planner-in-goa",
          },
          {
            title: "Agra, Uttar Pradesh",
            description: "Celebrate your love in the city of the Taj Mahal with breathtaking heritage backdrops.",
            image: "/img/fiestro-destination-5.png",
            linkUrl: "/destinations/agra",
          },
          {
            title: "Mumbai, Maharashtra",
            description: "Luxe coastal venues, premium hotels, and energetic city vibes for an urban wedding.",
            image: "/img/fiestro-destination-5.png",
            linkUrl: "/destinations/mumbai",
          },
          {
            title: "Shimla, Hills",
            description: "Snow-capped peaks, pine forests, and cool mountain air for a dreamy hill station wedding.",
            image: "/img/fiestro-destination-5.png",
            linkUrl: "/destinations/shimla",
          },
          {
            title: "Bengaluru, Karnataka",
            description: "Beautiful garden venues, pleasant year-round weather, and modern premium setups.",
            image: "/img/fiestro-destination-4.png",
            linkUrl: "/destinations/bengaluru",
          },
        ],
      },
      {
        tabName: "International",
        cards: [
          {
            title: "Abu Dhabi, UAE",
            description: "Timeless architecture, historic villas, and romantic vibes for a classic European wedding.",
            image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/ac905cdc-3df0-4748-83e9-c4ab1ce6f2bb-Abu dhabi.webp",
            linkUrl: "/destinations/rome",
          },
          {
            title: "Dubai, UAE",
            description: "Ultra-luxury resorts, sky-high wedding venues, and majestic desert wedding setups.",
            image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/38b4c880-2019-4fae-86fe-20bbd8392ce3-Dubai.webp",
            linkUrl: "/destinations/paris",
          },
          {
            title: "Maldives",
            description: "Turquoise waters, luxury overwater villas, and tropical sunsets for the perfect beach wedding.",
            image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/b4df7d1e-16b7-4dbf-a968-55374499473b-Maldivas.webp",
            linkUrl: "/destinations/dubai",
          },
          {
            title: "Bali, Indonesia",
            description: "Lush tropical forests, serene sea temples, and exotic cliffside wedding venues.",
            image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/ac50b136-5f5b-48b5-beb3-acdf0ca5f95e-Indonesia.webp",
            linkUrl: "/destinations/bali",
          },
          {
            title: "Vietnam",
            description: "Turquoise waters, luxury overwater villas, and tropical sunsets for the perfect beach wedding.",
            image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/60326fa5-3b23-452c-a719-54a1d521833a-Vietnam.webp",
            linkUrl: "/destinations/maldives",
          },
          {
            title: "Algeria",
            description: "Historic royal halls, beautiful riverfront views, and classic British charm.",
            image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/44c15161-ac6c-4050-aa85-fcf21e87ce75-Algeria.webp",
            linkUrl: "/destinations/london",
          },
          {
            title: "New York, USA",
            description: "Beautiful cherry blossom gardens, traditional shrines, and futuristic city skylines.",
            image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/1a430349-3693-42f1-9b2e-ebbbd3b11cf3-New york.webp",
            linkUrl: "/destinations/tokyo",
          },
          {
            title: "Afghanistan",
            description: "Iconic Central Park views, premium rooftop terraces, and Manhattan style weddings.",
            image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/539ff141-5522-4426-ac7d-58099acb1e11-Afganisthan.webp",
            linkUrl: "/destinations/new-york",
          },
          {
            title: "Brazil",
            description: "Stunning harbor views, modern beach resorts, and pleasant sunny celebrations.",
            image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/a5530277-d4c9-4f82-9df1-32ec96b55e57-Brazil.webp",
            linkUrl: "/destinations/sydney",
          },
          {
            title: "Thailand",
            description: "Majestic Table Mountain views, beautiful vineyards, and oceanside venues.",
            image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/148/22fafe43-79a7-4ccd-a9b5-b1114fe89558-Thailand.webp",
            linkUrl: "/destinations/cape-town",
          },
        ],
      },
    ],
  },
  popularVenuesCities: {
    title: "Popular Venues",
  },
  topVenues: {
    title: "Top Venues in Jaipur",
    view_all_link: "/venues",
  },
  services: {
    title: "Comprehensive Wedding & Event Planning Services",
    description:
      "Fiestro Events offers complete wedding planning, destination wedding management, corporate event planning, venue selection, décor design, entertainment coordination, hospitality management, and bespoke celebration experiences across India and international destinations. Our expert team ensures every event is flawlessly planned and beautifully executed.",
    button_text: "Talk to Our Event Experts",
    button_link: "/contact-us",
  },
  stats: {
    title: "Years of Creating Extraordinary Experiences",
    stats: [
      { value: "13+", label: "Years of Excellence" },
      { value: "100%", label: "Tailored Experiences" },
      { value: "100+", label: "Experiential Weddings" },
    ],
  },
  typesOfWedding: {
    title: "Types Of Wedding",
    description:
      "Discover different types of weddings across India and worldwide, including destination weddings, palace weddings, beach weddings, mountain weddings, heritage weddings, and intimate celebrations tailored to every couple's dream.",
  },
  featuredOn: {
    title: "Featured On",
    platforms: [
      {
        id: 1,
        name: "WedMeGood",
        rating: "4.8",
        iconSrc: "/img/features-1.svg",
      },
      {
        id: 2,
        name: "WeddingWire",
        rating: "4.8",
        iconSrc: "/img/features-2.svg",
      },
      {
        id: 3,
        name: "WeddingSutra",
        rating: "4.8",
        iconSrc: "/img/features-3.svg",
      },
      {
        id: 4,
        name: "Venue Look",
        rating: "4.8",
        iconSrc: "/img/features-4.svg",
      },
    ],
  },
  realWeddings: {
    title: "Real Weddings",
    weddings: [
      {
        title: "Vishal & Mini",
        venue: "Fairmont, Jaipur",
        location: "Jaisalmer, Rajasthan",
        subtitle:
          "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
        banner: "/img/fiestro-destination-3.png",
        avatar: "/img/wedding-gallery-1.png",
        description:
          "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
        link: "/real-weddings/vishal-and-mini",
      },
      {
        title: "Rohit & Bhavya",
        venue: "Fairmont, Jaipur",
        location: "Pushkar, Rajasthan",
        subtitle:
          "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
        banner: "/img/fiestro-destination-4.png",
        avatar: "/img/wedding-gallery-2.png",
        description:
          "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
        link: "/real-weddings/rohit-and-bhavya",
      },
      {
        title: "Karan & Siya",
        venue: "Fairmont, Jaipur",
        location: "New Delhi",
        subtitle:
          "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
        banner: "/img/fiestro-destination-5.png",
        avatar: "/img/wedding-gallery-3.png",
        description:
          "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
        link: "/real-weddings/karan-and-siya",
      },
    ],
  },
  reviews: {
    title: "Reviews That Speak Our Work",
    reviews: [
      {
        title: "Rohit & Bhavya",
        subtitle: "Destination Wedding • Jaipur",
        description:
          "From our very first meeting to the final farewell, everything was handled flawlessly. The team understood our vision perfectly and made every ceremony feel magical. We actually got to enjoy our own wedding without worrying about a single detail.",
        image: "/img/creators-2.png",
        rating: 4.0,
      },
      {
        title: "Amit & Priya",
        subtitle: "Destination Wedding • Udaipur",
        description:
          "The Fiestro team exceeded all our expectations. Every detail was meticulously planned and executed. Our guests are still talking about how beautiful and seamless everything was. Truly a dream wedding come true!",
        image: "/img/creators-1.png",
        rating: 4.0,
      },
      {
        title: "Karan & Siya",
        subtitle: "Destination Wedding • Goa",
        description:
          "We couldn't have asked for a better wedding planning experience. The team went above and beyond to make our special day absolutely perfect. From decor to coordination, everything was flawless.",
        image: "/img/creators-2.png",
        rating: 4.0,
      },
      {
        title: "Sajjan Gill",
        subtitle: "Destination Wedding • Jaipur",
        description:
          "We couldn't have asked for a better wedding planning experience. The team went above and beyond to make our special day absolutely perfect. From decor to coordination, everything was flawless.",
        image: "/img/creators-1.png",
        rating: 4.0,
      },
    ],
  },
  faqs: {
    title: "Frequently Asked Questions",
  },
  popularSearches: {
    title: "Popular Searches",
  },
  seoFooter: {
    title: "About Fiestro Events – Premier Wedding & Event Planners",
    content:
      "At Fiestro Events, we understand that a wedding is more than just a ceremony—it is a once-in-a-lifetime celebration filled with emotions, traditions, and unforgettable memories. As one of India's trusted destination wedding planners, we specialize in designing and executing extraordinary weddings that reflect your personality, style, and vision. Whether you dream of a royal palace wedding in Rajasthan, a serene beach wedding in Goa, a luxurious resort celebration in Kerala, or an elegant international destination wedding, our team is dedicated to turning your dream into reality.\n\nWith years of experience in wedding planning and event management, Fiestro Events offers comprehensive solutions that cover every aspect of your celebration. From venue selection and wedding theme conceptualization to décor design, hospitality management, entertainment, catering coordination, logistics, and guest experiences, we ensure every detail is handled with precision and professionalism. Our goal is to create a seamless planning journey, allowing you to enjoy every moment without the stress of managing countless arrangements.\n\nWhat sets Fiestro Events apart is our commitment to personalization. We believe that no two weddings should be the same. Every couple has a unique story, and we strive to bring that story to life through thoughtfully curated experiences, customized décor concepts, cultural elements, and memorable celebrations. Whether you are planning an intimate wedding with close family or a grand multi-day destination wedding with hundreds of guests, we tailor every detail to match your expectations and budget.\n\nOur extensive network of luxury hotels, heritage palaces, beach resorts, decorators, entertainers, photographers, and hospitality partners enables us to deliver exceptional experiences across some of the most sought-after wedding destinations. From welcome celebrations and pre-wedding functions to the wedding ceremony and reception, we ensure flawless execution at every stage.\n\nAt Fiestro Events, we don't just plan weddings—we create experiences that leave lasting impressions on couples, families, and guests alike. With creativity, dedication, and meticulous attention to detail, we transform beautiful destinations into magical wedding celebrations. Whether you are looking for a luxury destination wedding, a royal wedding, a beach wedding, or a customized themed celebration, our team is here to make your special day truly extraordinary and unforgettable.",
  },
};
export async function fetchHomePage(): Promise<ParsedHomePageData> {
  try {
    const url = `${API_BASE_URL}/pages/slug/home?t=${Date.now()}`;
    const res = await fetch(url, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      return DEFAULT_HOME_DATA;
    }

    const data = await res.json();
    if (!data) return DEFAULT_HOME_DATA;
    recordPageAccess(data.id);

    const sectionsMap: Record<string, any> = {};

    if (data.sections && typeof data.sections === "object" && !Array.isArray(data.sections)) {
      Object.assign(sectionsMap, data.sections);
    }

    const rawSections =
      data.published_version?.content_json?.sections ||
      data.content_json?.sections ||
      (Array.isArray(data.sections) ? data.sections : []);

    if (Array.isArray(rawSections)) {
      rawSections.forEach((sec: any) => {
        if (!sec) return;
        const key = sec.type || sec.sectionId || sec.section_type;
        if (key && sec.settings) {
          sectionsMap[key] = { ...sectionsMap[key], ...sec.settings };
        }
      });
    }

    const heroSettings = sectionsMap["home_hero"] || sectionsMap["hero"] || {};
    const destSettings = sectionsMap["home_destinations"] || sectionsMap["destinations"] || {};
    const citySettings = sectionsMap["home_popular_venues_cities"] || sectionsMap["popular_venues_cities"] || {};
    const topVenuesSettings = sectionsMap["home_top_venues"] || sectionsMap["top_venues"] || {};
    const servicesSettings = sectionsMap["home_services"] || sectionsMap["services"] || {};
    const statsSettings = sectionsMap["home_stats"] || sectionsMap["stats"] || {};
    const typesSettings = sectionsMap["home_types_of_wedding"] || sectionsMap["wedding_types"] || {};
    const featuredSettings =
      sectionsMap["home_featured_on"] ||
      sectionsMap["featured_on"] ||
      sectionsMap["about_featured_on"] ||
      sectionsMap["featured_platforms"] ||
      sectionsMap["featured_in"] ||
      {};
    const realWeddingsSettings = sectionsMap["home_real_weddings"] || sectionsMap["real_weddings"] || {};
    const reviewsSettings = sectionsMap["home_reviews"] || sectionsMap["reviews"] || {};
    const faqsSettings = sectionsMap["home_faqs"] || sectionsMap["faq"] || sectionsMap["faqs"] || {};
    const searchesSettings = sectionsMap["home_popular_searches"] || sectionsMap["popular_searches"] || {};
    const footerSettings = sectionsMap["seo_footer"] || sectionsMap["brand_story"] || {};

    let parsedSchema = data.custom_schema;
    if (typeof parsedSchema === "string") {
      try {
        parsedSchema = JSON.parse(parsedSchema);
      } catch {
        // fallback
      }
    }

    let rawServices = servicesSettings.services;
    if (typeof rawServices === "string") {
      try {
        rawServices = JSON.parse(rawServices);
      } catch {
        // ignore
      }
    }
    const parsedServices: HomeServiceItem[] | undefined = Array.isArray(rawServices)
      ? rawServices.map((s: any) => {
        if (typeof s === "string") {
          try {
            s = JSON.parse(s);
          } catch {
            return { title: s, description: "" };
          }
        }
        return {
          title: s?.title || s?.name || "",
          description: s?.description || s?.desc || "",
          image: s?.image || "",
          icon: s?.icon || s?.iconImage || s?.image || "",
          iconImage: s?.iconImage || s?.icon || "",
          linkUrl: s?.linkUrl || s?.link || s?.url || "",
          link: s?.link || s?.linkUrl || s?.url || "",
        };
      })
      : undefined;

    let rawTabs = destSettings.tabs;
    if (typeof rawTabs === "string") {
      try {
        rawTabs = JSON.parse(rawTabs);
      } catch {
        // ignore
      }
    }

    let rawDestList = destSettings.destinations;
    if (typeof rawDestList === "string") {
      try {
        rawDestList = JSON.parse(rawDestList);
      } catch {
        // ignore
      }
    }

    const fallbackDestMap = new Map<string, string>();
    if (Array.isArray(rawDestList)) {
      rawDestList.forEach((d: any) => {
        if (d && d.title && d.image) {
          const key = String(d.title).trim().toLowerCase().split(",")[0].trim();
          if (key && !fallbackDestMap.has(key)) {
            fallbackDestMap.set(key, d.image);
          }
        }
      });
    }

    const parsedTabs: DestinationTab[] | undefined = Array.isArray(rawTabs) && rawTabs.length > 0
      ? rawTabs.map((t: any) => {
        let tabCards = t.cards || t.destinations || [];
        if (typeof tabCards === "string") {
          try {
            tabCards = JSON.parse(tabCards);
          } catch {
            tabCards = [];
          }
        }
        const cards: DestinationCard[] = Array.isArray(tabCards)
          ? tabCards.map((c: any) => {
            if (typeof c === "string") {
              try {
                c = JSON.parse(c);
              } catch {
                return {
                  title: c,
                  description: "",
                  image: "/img/fiestro-destination-5.png",
                };
              }
            }
            const title = c?.title || c?.name || "";
            let image = c?.image || c?.img || "";
            if (!image || image.startsWith("/img/destination-")) {
              const key = title.trim().toLowerCase().split(",")[0].trim();
              if (fallbackDestMap.has(key)) {
                image = fallbackDestMap.get(key) || image;
              }
            }
            return {
              title,
              description: c?.description || c?.desc || c?.paragraph || c?.subtitle || "",
              image: image || "/img/fiestro-destination-5.png",
              linkUrl: c?.linkUrl || c?.link || c?.url || c?.pageUrl || "",
              link: c?.link || c?.linkUrl || c?.url || c?.pageUrl || "",
              icon: c?.icon || c?.iconImage || "",
              iconImage: c?.iconImage || c?.icon || "",
            };
          })
          : [];

        return {
          tabName: t.tabName || t.name || t.title || "Destinations",
          title: t.title || t.tabName || "",
          cards,
        };
      })
      : undefined;

    const parsedDestList: DestinationCard[] | undefined = Array.isArray(rawDestList)
      ? rawDestList.map((c: any) => ({
        title: c?.title || c?.name || "",
        description: c?.description || c?.desc || "",
        image: c?.image || "/img/fiestro-destination-5.png",
        linkUrl: c?.linkUrl || c?.link || c?.url || "",
        link: c?.link || c?.linkUrl || c?.url || "",
        icon: c?.icon || c?.iconImage || "",
        iconImage: c?.iconImage || c?.icon || "",
      }))
      : undefined;

    return {
      title: data.title || DEFAULT_HOME_DATA.title,
      seo_title: data.seo_title || data.title || DEFAULT_HOME_DATA.seo_title,
      meta_description: data.meta_description || data.description || DEFAULT_HOME_DATA.meta_description,
      focus_keywords: Array.isArray(data.focus_keywords) ? data.focus_keywords : DEFAULT_HOME_DATA.focus_keywords,
      canonical_url: data.canonical_url || DEFAULT_HOME_DATA.canonical_url,
      og_title: data.og_title || data.seo_title || data.title || DEFAULT_HOME_DATA.og_title,
      og_description:
        data.og_description || data.meta_description || data.description || DEFAULT_HOME_DATA.og_description,
      og_type: data.og_type || "website",
      og_image: data.og_image || DEFAULT_HOME_DATA.og_image,
      og_url: data.og_url || data.canonical_url || DEFAULT_HOME_DATA.og_url,
      twitter_card_type: data.twitter_card_type || "summary_large_image",
      twitter_title: data.twitter_title || data.seo_title || data.title || DEFAULT_HOME_DATA.twitter_title,
      twitter_description:
        data.twitter_description || data.meta_description || data.description || DEFAULT_HOME_DATA.twitter_description,
      twitter_image: data.twitter_image || data.og_image || DEFAULT_HOME_DATA.twitter_image,
      twitter_creator: data.twitter_creator || DEFAULT_HOME_DATA.twitter_creator,
      sitemap_include: data.sitemap_include ?? true,
      custom_schema: parsedSchema || DEFAULT_HOME_DATA.custom_schema,

      hero: {
        title: heroSettings.title || DEFAULT_HOME_DATA.hero.title,
        colored_text: heroSettings.colored_text || heroSettings.coloredText || DEFAULT_HOME_DATA.hero.colored_text,
        description: heroSettings.description || DEFAULT_HOME_DATA.hero.description,
        button_text: heroSettings.button_text || heroSettings.buttonText || DEFAULT_HOME_DATA.hero.button_text,
        button_link: heroSettings.button_link || heroSettings.buttonLink || DEFAULT_HOME_DATA.hero.button_link,
      },
      destinations: {
        title: destSettings.title || DEFAULT_HOME_DATA.destinations.title,
        description: destSettings.description || DEFAULT_HOME_DATA.destinations.description,
        tabs: parsedTabs || DEFAULT_HOME_DATA.destinations.tabs,
        destinations: parsedDestList || DEFAULT_HOME_DATA.destinations.destinations,
      },
      popularVenuesCities: {
        title: citySettings.title || DEFAULT_HOME_DATA.popularVenuesCities.title,
        cities: Array.isArray(citySettings.cities) ? citySettings.cities : undefined,
      },
      topVenues: {
        title: topVenuesSettings.title || DEFAULT_HOME_DATA.topVenues.title,
        view_all_link: topVenuesSettings.view_all_link || DEFAULT_HOME_DATA.topVenues.view_all_link,
        source_mode: topVenuesSettings.source_mode || "auto",
        default_city: topVenuesSettings.default_city || "Jaipur",
        venues: Array.isArray(topVenuesSettings.venues) ? topVenuesSettings.venues : undefined,
      },
      services: {
        title: servicesSettings.title || DEFAULT_HOME_DATA.services.title,
        description: servicesSettings.description || DEFAULT_HOME_DATA.services.description,
        services: parsedServices && parsedServices.length > 0 ? parsedServices : undefined,
        button_text: servicesSettings.button_text || DEFAULT_HOME_DATA.services.button_text,
        button_link: servicesSettings.button_link || DEFAULT_HOME_DATA.services.button_link,
      },
      stats: {
        title: statsSettings.title || DEFAULT_HOME_DATA.stats.title,
        stats: Array.isArray(statsSettings.stats) && statsSettings.stats.length > 0
          ? statsSettings.stats
          : DEFAULT_HOME_DATA.stats.stats,
      },
      typesOfWedding: {
        title: typesSettings.title || DEFAULT_HOME_DATA.typesOfWedding.title,
        description: typesSettings.description || DEFAULT_HOME_DATA.typesOfWedding.description,
        wedding_types: Array.isArray(typesSettings.wedding_types) ? typesSettings.wedding_types : undefined,
      },
      featuredOn: {
        title: featuredSettings.title || DEFAULT_HOME_DATA.featuredOn!.title,
        platforms: (() => {
          let rawPlatforms =
            featuredSettings.partners ||
            featuredSettings.platforms ||
            featuredSettings.items ||
            featuredSettings.logos;
          if (typeof rawPlatforms === "string") {
            try {
              rawPlatforms = JSON.parse(rawPlatforms);
            } catch { }
          }
          return Array.isArray(rawPlatforms) && rawPlatforms.length > 0
            ? rawPlatforms.map((p: any, idx: number) => ({
              id: p.id || idx + 1,
              name: p.name || p.title || `Brand ${idx + 1}`,
              rating: p.rating || "4.8",
              iconSrc: p.image || p.iconSrc || p.icon || p.logo || `/img/featured-${(idx % 5) + 1}.png`,
            }))
            : DEFAULT_HOME_DATA.featuredOn!.platforms;
        })(),
      },
      realWeddings: {
        title: realWeddingsSettings.title || DEFAULT_HOME_DATA.realWeddings.title,
        weddings: Array.isArray(realWeddingsSettings.weddings) && realWeddingsSettings.weddings.length > 0
          ? realWeddingsSettings.weddings
          : DEFAULT_HOME_DATA.realWeddings.weddings,
      },
      reviews: {
        title: reviewsSettings.title || DEFAULT_HOME_DATA.reviews.title,
        reviews: Array.isArray(reviewsSettings.reviews) && reviewsSettings.reviews.length > 0
          ? reviewsSettings.reviews.map((r: any) => ({
            title: r.title || "",
            subtitle: r.subtitle || r.linkUrl || "Destination Wedding • Jaipur",
            description: r.description || "",
            image: r.image || r.avatar || "/img/creators-1.png",
            rating: typeof r.rating === "number" ? r.rating : (parseFloat(String(r.rating || "")) || 4.0),
          }))
          : DEFAULT_HOME_DATA.reviews.reviews,
      },
      faqs: {
        title: faqsSettings.title || DEFAULT_HOME_DATA.faqs.title,
        items: Array.isArray(faqsSettings.items) ? faqsSettings.items : undefined,
      },
      popularSearches: {
        title: searchesSettings.title || DEFAULT_HOME_DATA.popularSearches.title,
        searches: Array.isArray(searchesSettings.searches) ? searchesSettings.searches : undefined,
      },
      seoFooter: {
        title: footerSettings.title || DEFAULT_HOME_DATA.seoFooter?.title || "",
        content: footerSettings.content || DEFAULT_HOME_DATA.seoFooter?.content || "",
      },
    };
  } catch (err) {
    console.warn("[PagesService] Failed to load Home page data:", err);
    return DEFAULT_HOME_DATA;
  }
}

export interface FaqItem {
  question: string;
  answer: string;
  image?: string;
}

export interface VenuesHeroSearchSection {
  title: string;
  subtitle: string;
  looking_for_label?: string;
  when_label?: string;
  where_label?: string;
  capacity_label?: string;
  budget_label?: string;
  search_btn_text?: string;
}

export interface VenuesGridDirectorySection {
  source_mode?: "auto" | "manual";
  default_limit?: number;
  load_more_text?: string;
  empty_message?: string;
}

export interface VenuesNextEventDestinationsSection {
  title: string;
  categories?: Array<{
    title: string;
    description: string;
    image?: string;
  }>;
}

export interface VenuesFaqsSection {
  title: string;
  faqs?: FaqItem[];
}

export interface VenuesPageData {
  title: string;
  slug: string;
  seo_title?: string;
  meta_description?: string;
  focus_keywords?: string[];
  canonical_url?: string;
  og_title?: string;
  og_description?: string;
  og_type?: string;
  og_image?: string;
  og_url?: string;
  twitter_card_type?: string;
  twitter_title?: string;
  twitter_description?: string;
  twitter_image?: string;
  twitter_creator?: string;
  sitemap_include?: boolean;
  custom_schema?: any;
  heroSearch: VenuesHeroSearchSection;
  gridDirectory: VenuesGridDirectorySection;
  nextEventDestinations: VenuesNextEventDestinationsSection;
  faqsSection: VenuesFaqsSection;
}

export const DEFAULT_VENUES_PAGE_DATA: VenuesPageData = {
  title: "Find Your Perfect Event Venue | Fiestro Events",
  slug: "venues",
  meta_description:
    "Search from 500+ Events venues across Jaipur, Udaipur, Goa, Mussoorie & more. Filter by capacity, budget, destination and venue types.",
  focus_keywords: ["wedding venues", "event venues", "jaipur venues", "udaipur venues", "goa wedding resorts"],
  canonical_url: "https://fiestroevents.com/venues",
  og_title: "Find Your Perfect Event Venue | Fiestro Events",
  og_description: "Search from 500+ Events venues across Jaipur, Udaipur, Goa, Mussoorie & more.",
  heroSearch: {
    title: "Find Your Perfect Event Venue",
    subtitle: "Search from 500+ Events venues across Jaipur, Udaipur, Goa, Mussoorie & more",
    looking_for_label: "Looking For",
    when_label: "When",
    where_label: "Where",
    capacity_label: "Capacity",
    budget_label: "Budget",
    search_btn_text: "Search",
  },
  gridDirectory: {
    source_mode: "auto",
    default_limit: 8,
    load_more_text: "View More",
    empty_message: "No Matching Venues Found",
  },
  nextEventDestinations: {
    title: "Your Next Event Begins Here",
    categories: [
      {
        title: "Featured",
        description: "Jaipur, Rajasthan | Udaipur, Rajasthan | Goa, India | Mussoorie, Uttarakhand | Jaisalmer, Rajasthan | Jim Corbett, Uttarakhand",
      },
      {
        title: "Royal Wedding",
        description: "Jaipur, Rajasthan | Udaipur, Rajasthan | Jaisalmer, Rajasthan | Jodhpur, Rajasthan | Bikaner, Rajasthan | Pushkar, Rajasthan | Alwar, Rajasthan | Neemrana, Rajasthan | Ranthambore, Rajasthan | Kumbhalgarh, Rajasthan | Chittorgarh, Rajasthan | Gwalior, Madhya Pradesh | Orchha, Madhya Pradesh | Mandawa, Rajasthan",
      },
      {
        title: "Mountain Wedding",
        description: "Mussoorie, Uttarakhand | Jim Corbett, Uttarakhand | Rishikesh, Uttarakhand | Nainital, Uttarakhand | Shimla, Himachal Pradesh | Manali, Himachal Pradesh | Dharamshala, Himachal Pradesh | Kasauli, Himachal Pradesh | Dalhousie, Himachal Pradesh | Munnar, Kerala | Coorg, Karnataka | Ooty, Tamil Nadu | Srinagar, Kashmir | Gangtok, Sikkim",
      },
      {
        title: "Beach Wedding",
        description: "Goa, India | Alibaug, Maharashtra | Kovalam, Kerala | Mahabalipuram, Tamil Nadu | Puri, Odisha | Gokarna, Karnataka | Pondicherry, India | Varkala, Kerala | Daman, India | Havelock, Andaman | Diu, India | Marari, Kerala | Bekal, Kerala | Mangalore, Karnataka",
      },
      {
        title: "Heritage Wedding",
        description: "Jaipur, Rajasthan | Udaipur, Rajasthan | Agra, Uttar Pradesh | Varanasi, Uttar Pradesh | Hampi, Karnataka | Chettinad, Tamil Nadu | Khajuraho, Madhya Pradesh | Mysore, Karnataka | Fort Kochi, Kerala | Thanjavur, Tamil Nadu | Amritsar, Punjab | Gwalior, Madhya Pradesh",
      },
      {
        title: "Backwater Wedding",
        description: "Kumarakom, Kerala | Alleppey, Kerala | Kochi, Kerala | Poovar, Kerala | Kollam, Kerala | Bekal, Kerala | Vembanad, Kerala | Punnamada, Kerala | Kuttanad, Kerala | Ashtamudi, Kerala | Vayalar, Kerala | Cherai, Kerala",
      },
    ],
  },
  faqsSection: {
    title: "Frequently Asked Questions",
    faqs: [
      {
        question: "What does an event planner do?",
        answer: "An event planner manages every aspect of an event, including venue selection, décor, catering, entertainment, guest management, logistics, and on-site coordination to ensure a seamless experience.",
      },
      {
        question: "Do you plan destination weddings outside Rajasthan?",
        answer: "Yes! We plan destination weddings across India (Goa, Kerala, Himachal, Uttarakhand, Delhi) as well as international destinations.",
      },
      {
        question: "What services are included in wedding planning?",
        answer: "Full planning includes theme and décor design, venue sourcing, vendor coordination, hospitality, catering management, entertainment, logistics, and complete day-of coordination.",
      },
      {
        question: "Can you work within our specific budget?",
        answer: "Absolutely. We tailor every package to match your budget while maintaining the highest quality of service and décor.",
      },
      {
        question: "How far in advance should we hire an event planner?",
        answer: "We recommend booking 6 to 12 months in advance to secure top dates, premier venues, and the best vendor teams.",
      },
      {
        question: "How do we get started with Fiestro Events?",
        answer: "Simply reach out via our contact form, WhatsApp, or phone. We'll schedule an initial consultation to discuss your vision, dates, and preferences.",
      },
    ],
  },
};

export async function fetchVenuesPage(): Promise<VenuesPageData> {
  try {
    const res = await fetch(`${API_BASE_URL}/pages/slug/venues?t=${Date.now()}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      return DEFAULT_VENUES_PAGE_DATA;
    }

    const data = await res.json();
    if (!data) return DEFAULT_VENUES_PAGE_DATA;
    recordPageAccess(data.id);

    const sectionsMap: Record<string, any> = {};

    if (data.sections && typeof data.sections === "object" && !Array.isArray(data.sections)) {
      Object.assign(sectionsMap, data.sections);
    }

    const rawSections =
      data.published_version?.content_json?.sections ||
      data.content_json?.sections ||
      (Array.isArray(data.sections) ? data.sections : []);

    if (Array.isArray(rawSections)) {
      rawSections.forEach((sec: any) => {
        if (!sec) return;
        const key = sec.type || sec.sectionId || sec.section_type;
        if (key && sec.settings) {
          sectionsMap[key] = { ...sectionsMap[key], ...sec.settings };
        }
      });
    }

    const heroSearchSettings = sectionsMap["venues_hero_search"] || {};
    const gridDirectorySettings = sectionsMap["venues_grid_directory"] || {};
    const nextEventSettings = sectionsMap["venues_next_event_destinations"] || {};
    const faqsSettings = sectionsMap["venues_faqs"] || {};

    return {
      title: data.title || DEFAULT_VENUES_PAGE_DATA.title,
      slug: data.slug || "venues",
      seo_title: data.seo_title,
      meta_description: data.meta_description || DEFAULT_VENUES_PAGE_DATA.meta_description,
      focus_keywords: Array.isArray(data.focus_keywords) ? data.focus_keywords : DEFAULT_VENUES_PAGE_DATA.focus_keywords,
      canonical_url: data.canonical_url || DEFAULT_VENUES_PAGE_DATA.canonical_url,
      og_title: data.og_title,
      og_description: data.og_description,
      og_image: data.og_image,
      og_type: data.og_type,
      og_url: data.og_url,
      twitter_card_type: data.twitter_card_type,
      twitter_title: data.twitter_title,
      twitter_description: data.twitter_description,
      twitter_image: data.twitter_image,
      twitter_creator: data.twitter_creator,
      sitemap_include: data.sitemap_include,
      custom_schema: data.custom_schema,
      heroSearch: {
        title: heroSearchSettings.title || DEFAULT_VENUES_PAGE_DATA.heroSearch.title,
        subtitle: heroSearchSettings.subtitle || DEFAULT_VENUES_PAGE_DATA.heroSearch.subtitle,
        looking_for_label: heroSearchSettings.looking_for_label || DEFAULT_VENUES_PAGE_DATA.heroSearch.looking_for_label,
        when_label: heroSearchSettings.when_label || DEFAULT_VENUES_PAGE_DATA.heroSearch.when_label,
        where_label: heroSearchSettings.where_label || DEFAULT_VENUES_PAGE_DATA.heroSearch.where_label,
        capacity_label: heroSearchSettings.capacity_label || DEFAULT_VENUES_PAGE_DATA.heroSearch.capacity_label,
        budget_label: heroSearchSettings.budget_label || DEFAULT_VENUES_PAGE_DATA.heroSearch.budget_label,
        search_btn_text: heroSearchSettings.search_btn_text || DEFAULT_VENUES_PAGE_DATA.heroSearch.search_btn_text,
      },
      gridDirectory: {
        source_mode: gridDirectorySettings.source_mode || "auto",
        default_limit: typeof gridDirectorySettings.default_limit === "number" ? gridDirectorySettings.default_limit : 8,
        load_more_text: gridDirectorySettings.load_more_text || DEFAULT_VENUES_PAGE_DATA.gridDirectory.load_more_text,
        empty_message: gridDirectorySettings.empty_message || DEFAULT_VENUES_PAGE_DATA.gridDirectory.empty_message,
      },
      nextEventDestinations: {
        title: nextEventSettings.title || DEFAULT_VENUES_PAGE_DATA.nextEventDestinations.title,
        categories: Array.isArray(nextEventSettings.categories) ? nextEventSettings.categories : DEFAULT_VENUES_PAGE_DATA.nextEventDestinations.categories,
      },
      faqsSection: {
        title: faqsSettings.title || DEFAULT_VENUES_PAGE_DATA.faqsSection.title,
        faqs: Array.isArray(faqsSettings.faqs) ? faqsSettings.faqs : DEFAULT_VENUES_PAGE_DATA.faqsSection.faqs,
      },
    };
  } catch (err) {
    console.warn("[PagesService] Failed to load Venues page data:", err);
    return DEFAULT_VENUES_PAGE_DATA;
  }
}

// ----------------------------------------------------
// Types Of Wedding Service Page Types & Default Data
// ----------------------------------------------------

export interface TypesWeddingHeroSection {
  title: string;
  subtitle: string;
  cta_btn_text: string;
  cta_btn_link: string;
}

export interface TypesWeddingWhyChooseSection {
  title: string;
  description: string;
  features: Array<{ title: string; description: string; image: string }>;
}

export interface TypesWeddingPopularVenuesSection {
  title: string;
  subtitle: string;
  source_mode: string;
  venues?: any[];
  items?: any[];
  venue_ids?: Array<number | string>;
  category?: string;
  city?: string;
}

export interface TypesWeddingDestinationsSection {
  title: string;
  destinations: Array<{ title: string; description?: string; image: string; link?: string }>;
}

export interface TypesWeddingServicesSection {
  title: string;
  services: Array<{ title: string; description: string; image: string; link?: string }>;
}

export interface TypesWeddingThemesSection {
  title: string;
  subtitle: string;
  themes: Array<{ title: string; description?: string; image: string; link?: string }>;
}

export interface TypesWeddingRealWeddingsSection {
  title: string;
  weddings: Array<{
    title: string;
    description: string;
    image: string;
    link?: string;
    location?: string;
    venue?: string;
    avatar?: string;
    banner?: string;
  }>;
}

export interface TypesWeddingPartnersSection {
  title: string;
  partners: Array<{ title: string; description: string; image: string }>;
}

export interface TypesWeddingFaqsSection {
  title: string;
  faqs: Array<{ question: string; answer: string }>;
}

export interface TypesWeddingSeoFooterSection {
  title: string;
  content: string;
}

export interface TypesOfWeddingPageData {
  title: string;
  slug: string;
  seo_title?: string;
  meta_description?: string;
  focus_keywords?: string[];
  canonical_url?: string;
  og_title?: string;
  og_description?: string;
  og_image?: string;
  og_type?: string;
  og_url?: string;
  twitter_card_type?: string;
  twitter_title?: string;
  twitter_description?: string;
  twitter_image?: string;
  twitter_creator?: string;
  sitemap_include?: boolean;
  custom_schema?: any;
  hero: TypesWeddingHeroSection;
  whyChoose: TypesWeddingWhyChooseSection;
  popularVenues: TypesWeddingPopularVenuesSection;
  destinations: TypesWeddingDestinationsSection;
  services: TypesWeddingServicesSection;
  themes: TypesWeddingThemesSection;
  realWeddings: TypesWeddingRealWeddingsSection;
  partners: TypesWeddingPartnersSection;
  faqsSection: TypesWeddingFaqsSection;
  seoFooter: TypesWeddingSeoFooterSection;
}

export const DEFAULT_TYPES_OF_WEDDING_DATA: TypesOfWeddingPageData = {
  title: "Royal Palace Wedding",
  slug: "royal-palace-wedding",
  seo_title: "Royal Palace Wedding | Destination Wedding in Jaipur - Fiestro Events",
  meta_description: "Plan a royal destination wedding in Jaipur with Fiestro Events. From heritage palaces and luxury resorts to complete wedding planning, décor, hospitality, and entertainment.",
  focus_keywords: ["Royal Palace Wedding", "Jaipur Wedding", "Destination Wedding Planner", "Palace Wedding Themes"],
  canonical_url: "https://fiestroevents.com/types-of-wedding",
  og_title: "Royal Palace Wedding | Fiestro Events",
  og_description: "Celebrate your special day in the timeless elegance of India's magnificent palaces, where rich heritage meets modern luxury.",
  og_image: "/img/delhi-gate.png",
  og_type: "website",
  og_url: "https://fiestroevents.com/types-of-wedding",
  hero: {
    title: "Royal Palace Wedding",
    subtitle: "Plan a royal destination wedding in Jaipur with Fiestro Events. From heritage palaces and luxury resorts to complete wedding planning, décor, hospitality, and entertainment, we create unforgettable celebrations in the Pink City.",
    cta_btn_text: "Plan My Wedding",
    cta_btn_link: "#inquiry-form",
  },
  whyChoose: {
    title: "Why Choose a Royal Palace Wedding?",
    description: "Celebrate your special day in the timeless elegance of India's magnificent palaces, where rich heritage meets modern luxury. A royal palace wedding offers breathtaking architecture, grand courtyards, world-class hospitality, and unforgettable experiences that create memories for a lifetime. Whether you dream of a traditional royal ceremony or a luxurious destination celebration, palace venues provide the perfect setting for an extraordinary wedding.",
    features: [
      {
        title: "Majestic Heritage Venues",
        description: "Exchange vows in centuries-old palaces and forts featuring intricate architecture, royal courtyards, and breathtaking interiors.",
        image: "/img/delhi-gate.png",
      },
      {
        title: "Unmatched Luxury Experience",
        description: "Immerse in world-class hospitality, personalized concierge services, and bespoke royal wedding arrangements.",
        image: "/img/jaisalmer-killa.png",
      },
      {
        title: "Grand Royal Décor",
        description: "Transform your venue with regal mandaps, intricate floral craftings, lavish lighting, and palace embellishments.",
        image: "/img/wedding-gallery-2.png",
      },
      {
        title: "Picture-Perfect Backdrops",
        description: "Capture timeless memories framed by heritage arches, grand royal courtyards, and majestic sunset views.",
        image: "/img/wedding-gallery-3.png",
      },
    ],
  },
  popularVenues: {
    title: "Featured Royal Palace Venues",
    subtitle: "Discover India's most iconic royal palaces and heritage forts, each offering a unique blend of regal architecture, luxury hospitality, and unforgettable wedding experiences. From lakeside palaces to majestic hilltop forts, we help you find the perfect venue for a truly royal celebration.",
    source_mode: "auto",
  },
  destinations: {
    title: "Explore Royal Wedding Destinations",
    destinations: [
      {
        title: "Jaipur, Rajasthan",
        description: "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
        image: "/img/dest-jaipur-clean.jpg",
        link: "/destination-wedding-planner-in-jaipur",
      },
      {
        title: "Udaipur, Rajasthan",
        description: "Lakeside palaces, royal romance, and regal hospitality in the City of Lakes.",
        image: "/img/dest-udaipur-clean.jpg",
        link: "/destination-wedding-planner-in-udaipur",
      },
      {
        title: "Pushkar, Rajasthan",
        description: "Sacred ghats, palace pavilions, and serene heritage wedding vibes.",
        image: "/img/dest-pushkar-clean.jpg",
        link: "/venues?city=Pushkar",
      },
      {
        title: "Jaisalmer Rajasthan",
        description: "Golden sandstone architecture, desert majesty, and lake royal heritage.",
        image: "/img/dest-jaisalmer-clean.jpg",
        link: "/destination-wedding-planner-in-jaisalmer",
      },
      {
        title: "Jodhpur, Rajasthan",
        description: "Majestic blue city palaces and grand heritage celebrations.",
        image: "/img/jodhpur-tab-1.png",
        link: "/destination-wedding-planner-in-jodhpur",
      },
      {
        title: "Mussoorie, Uttarakhand",
        description: "Serene mountain backdrops and luxury hill resort weddings.",
        image: "/img/mussorie-img-anout-card.png",
        link: "/destination-wedding-planner-in-mussoorie",
      },
    ],
  },
  services: {
    title: "Our Royal Wedding Services",
    services: [
      {
        title: "Venue Selection",
        description: "Discover magnificent palaces, forts, and heritage hotels that perfectly match your wedding vision, guest count, budget, and preferred destination.",
        image: "/img/delhi-gate.png",
        link: "/venues",
      },
      {
        title: "Luxury Wedding Décor",
        description: "Discover magnificent palaces, forts, and heritage hotels that perfectly match your wedding vision, guest count, budget, and preferred destination.",
        image: "/img/wedding-gallery-2.png",
        link: "/services",
      },
      {
        title: "Complete Wedding Planning",
        description: "Discover magnificent palaces, forts, and heritage hotels that perfectly match your wedding vision, guest count, budget, and preferred destination.",
        image: "/img/jaisalmer-killa.png",
        link: "/services",
      },
      {
        title: "Entertainment & Performances",
        description: "Discover magnificent palaces, forts, and heritage hotels that perfectly match your wedding vision, guest count, budget, and preferred destination.",
        image: "/img/wedding-gallery-3.png",
        link: "/services",
      },
    ],
  },
  themes: {
    title: "Types of Wedding We Plan In Royal Theme",
    subtitle: "From timeless heritage celebrations to contemporary palace weddings, explore our carefully curated royal wedding themes designed to match your vision, personality, and dream destination.",
    themes: [
      {
        title: "Rajput Wedding",
        description: "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
        image: "/img/delhi-gate.png",
        link: "/types-of-wedding/rajput-wedding",
      },
      {
        title: "Royal Heritage Wedding",
        description: "Grand heritage palace venues with royal processions and bespoke hospitality.",
        image: "/img/wedding-gallery-2.png",
        link: "/types-of-wedding/royal-heritage-wedding",
      },
      {
        title: "Grand Fort Wedding",
        description: "Centuries-old majestic hill forts offering dramatic panoramic views.",
        image: "/img/jaisalmer-killa.png",
        link: "/types-of-wedding/grand-fort-wedding",
      },
    ],
  },
  realWeddings: {
    title: "Real Weddings",
    weddings: [
      {
        title: "Vishal & Mini",
        location: "Fairmont, Jaipur",
        venue: "Fairmont, Jaipur",
        description: "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
        image: "/img/wedding-gallery-1.png",
        avatar: "/img/wedding-gallery-1.png",
        link: "/real-weddings/vishal-mini",
      },
      {
        title: "Rohit & Bhavya",
        location: "Fairmont, Jaipur",
        venue: "Fairmont, Jaipur",
        description: "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
        image: "/img/wedding-gallery-2.png",
        avatar: "/img/wedding-gallery-2.png",
        link: "/real-weddings/rohit-bhavya",
      },
      {
        title: "Karan & Siya",
        location: "Fairmont, Jaipur",
        venue: "Fairmont, Jaipur",
        description: "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
        image: "/img/wedding-gallery-3.png",
        avatar: "/img/wedding-gallery-3.png",
        link: "/real-weddings/karan-siya",
      },
    ],
  },
  partners: {
    title: "Featured In",
    partners: [
      { title: "WedMeGood", description: "WedMeGood", image: "/img/featured-1.png" },
      { title: "WeddingSutra", description: "WeddingSutra.com", image: "/img/featured-2.png" },
      { title: "WeddingWire", description: "WEDDINGWIRE", image: "/img/featured-3.png" },
      { title: "TripAdvisor", description: "Tripadvisor", image: "/img/featured-4.png" },
      { title: "ShaadiSaga", description: "ShaadiSaga", image: "/img/featured-5.png" },
    ],
  },
  faqsSection: {
    title: "Frequently Asked Questions",
    faqs: [
      {
        question: "What does an event planner do?",
        answer: "An event planner manages every aspect of an event, including venue selection, décor, catering, entertainment, guest management, logistics, and on-site coordination to ensure a seamless experience.",
      },
      {
        question: "Do you plan destination weddings outside Rajasthan?",
        answer: "Yes! We plan destination weddings across India (Goa, Kerala, Himachal, Uttarakhand, Delhi) as well as international destinations.",
      },
      {
        question: "What services are included in wedding planning?",
        answer: "Full planning includes theme and décor design, venue sourcing, vendor coordination, hospitality, catering management, entertainment, logistics, and complete day-of coordination.",
      },
      {
        question: "Can you work within our specific budget?",
        answer: "Absolutely. We tailor every package to match your budget while maintaining the highest quality of service and décor.",
      },
      {
        question: "How far in advance should we hire an event planner?",
        answer: "We recommend booking 6 to 12 months in advance to secure top dates, premier venues, and the best vendor teams.",
      },
      {
        question: "How do we get started with Fiestro Events?",
        answer: "Simply reach out via our contact form, WhatsApp, or phone. We'll schedule an initial consultation to discuss your vision, dates, and preferences.",
      },
    ],
  },
  seoFooter: {
    title: "About Fiestro Events Royal Weddings",
    content: "At Fiestro Events, we understand that a wedding is more than just a ceremony—it is a once-in-a-lifetime celebration filled with emotions, traditions, and unforgettable memories. As one of India's trusted destination wedding planners, we specialize in designing and executing extraordinary weddings that reflect your personality, style, and vision. Whether you dream of a royal palace wedding in Rajasthan, a serene beach wedding in Goa, a luxurious resort celebration in Kerala, or an elegant international destination wedding, our team is dedicated to turning your dream into reality.\n\nWith years of experience in wedding planning and event management, Fiestro Events offers comprehensive solutions that cover every aspect of your celebration. From venue selection and wedding theme conceptualization to décor design, hospitality management, entertainment, catering coordination, logistics, and guest experiences, we ensure every detail is handled with precision and professionalism. Our goal is to create a seamless planning journey, allowing you to enjoy every moment without the stress of managing countless arrangements.\n\nWhat sets Fiestro Events apart is our commitment to personalization. We believe that no two weddings should be the same. Every couple has a unique story, and we strive to bring that story to life through thoughtfully curated experiences, customized décor concepts, cultural elements, and memorable celebrations. Whether you are planning an intimate wedding with close family or a grand multi-day destination wedding with hundreds of guests, we tailor every detail to match your expectations and budget.\n\nOur extensive network of luxury hotels, heritage palaces, beach resorts, decorators, entertainers, photographers, and hospitality partners enables us to deliver exceptional experiences across some of the most sought-after wedding destinations. From welcome celebrations and pre-wedding functions to the wedding ceremony and reception, we ensure flawless execution at every stage.\n\nAt Fiestro Events, we don't just plan weddings—we create experiences that leave lasting impressions on couples, families, and guests alike. With creativity, dedication, and meticulous attention to detail, we transform beautiful destinations into magical wedding celebrations. Whether you are looking for a luxury destination wedding, a royal wedding, a beach wedding, or a customized themed celebration, our team is here to make your special day truly extraordinary and unforgettable.",
  },
};

export async function fetchTypesOfWeddingPage(slug: string = "types-of-wedding"): Promise<TypesOfWeddingPageData> {
  try {
    const cleanSlug = slug ? slug.trim().toLowerCase().replace(/^\/+|\/+$/g, '') : "types-of-wedding";
    const cacheBuster = `?t=${Date.now()}`;
    let res = await fetch(`${API_BASE_URL}/pages/slug/${cleanSlug}${cacheBuster}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (!res.ok && cleanSlug !== "types-of-wedding") {
      res = await fetch(`${API_BASE_URL}/pages/slug/types-of-wedding${cacheBuster}`, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
    }

    if (!res.ok && cleanSlug !== "royal-palace-wedding") {
      res = await fetch(`${API_BASE_URL}/pages/slug/royal-palace-wedding${cacheBuster}`, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
    }

    if (!res.ok) {
      return DEFAULT_TYPES_OF_WEDDING_DATA;
    }

    const data = await res.json();
    if (!data) return DEFAULT_TYPES_OF_WEDDING_DATA;
    recordPageAccess(data.id);

    const sectionsMap: Record<string, any> = {};

    if (data.sections && typeof data.sections === "object" && !Array.isArray(data.sections)) {
      Object.assign(sectionsMap, data.sections);
    }

    const rawSections =
      data.published_version?.content_json?.sections ||
      data.content_json?.sections ||
      (Array.isArray(data.sections) ? data.sections : []);

    if (Array.isArray(rawSections)) {
      rawSections.forEach((sec: any) => {
        if (!sec) return;
        const key = sec.type || sec.sectionId || sec.section_type;
        if (key && sec.settings) {
          sectionsMap[key] = { ...sectionsMap[key], ...sec.settings };
        }
      });
    }

    const heroSettings = sectionsMap["types_wedding_hero"] || {};
    const whyChooseSettings = sectionsMap["types_wedding_why_choose"] || {};
    const popularVenuesSettings = sectionsMap["types_wedding_popular_venues"] || {};
    const destinationsSettings = sectionsMap["types_wedding_destinations"] || {};
    const servicesSettings = sectionsMap["types_wedding_services"] || {};
    const themesSettings = sectionsMap["types_wedding_themes"] || {};
    const realWeddingsSettings = sectionsMap["types_wedding_real_weddings"] || {};
    const partnersSettings = sectionsMap["types_wedding_partners"] || {};
    const faqsSettings = sectionsMap["types_wedding_faqs"] || {};
    const seoFooterSettings = sectionsMap["types_wedding_seo_footer"] || {};

    return {
      title: data.title || DEFAULT_TYPES_OF_WEDDING_DATA.title,
      slug: data.slug || cleanSlug,
      seo_title: data.seo_title,
      meta_description: data.meta_description || DEFAULT_TYPES_OF_WEDDING_DATA.meta_description,
      focus_keywords: Array.isArray(data.focus_keywords) ? data.focus_keywords : DEFAULT_TYPES_OF_WEDDING_DATA.focus_keywords,
      canonical_url: data.canonical_url || DEFAULT_TYPES_OF_WEDDING_DATA.canonical_url,
      og_title: data.og_title,
      og_description: data.og_description,
      og_image: data.og_image,
      og_type: data.og_type,
      og_url: data.og_url,
      twitter_card_type: data.twitter_card_type,
      twitter_title: data.twitter_title,
      twitter_description: data.twitter_description,
      twitter_image: data.twitter_image,
      twitter_creator: data.twitter_creator,
      sitemap_include: data.sitemap_include,
      custom_schema: data.custom_schema,
      hero: {
        title: heroSettings.title || DEFAULT_TYPES_OF_WEDDING_DATA.hero.title,
        subtitle: heroSettings.subtitle || DEFAULT_TYPES_OF_WEDDING_DATA.hero.subtitle,
        cta_btn_text: heroSettings.cta_btn_text || DEFAULT_TYPES_OF_WEDDING_DATA.hero.cta_btn_text,
        cta_btn_link: heroSettings.cta_btn_link || DEFAULT_TYPES_OF_WEDDING_DATA.hero.cta_btn_link,
      },
      whyChoose: {
        title: whyChooseSettings.title || DEFAULT_TYPES_OF_WEDDING_DATA.whyChoose.title,
        description: whyChooseSettings.description || DEFAULT_TYPES_OF_WEDDING_DATA.whyChoose.description,
        features: Array.isArray(whyChooseSettings.features) && whyChooseSettings.features.length > 0 ? whyChooseSettings.features : DEFAULT_TYPES_OF_WEDDING_DATA.whyChoose.features,
      },
      popularVenues: {
        title: popularVenuesSettings.title || DEFAULT_TYPES_OF_WEDDING_DATA.popularVenues.title,
        subtitle: popularVenuesSettings.subtitle || DEFAULT_TYPES_OF_WEDDING_DATA.popularVenues.subtitle,
        source_mode: popularVenuesSettings.source_mode || "auto",
        venues: Array.isArray(popularVenuesSettings.venues) && popularVenuesSettings.venues.length > 0
          ? popularVenuesSettings.venues
          : Array.isArray(popularVenuesSettings.items) && popularVenuesSettings.items.length > 0
            ? popularVenuesSettings.items
            : Array.isArray(popularVenuesSettings.selected_venues) && popularVenuesSettings.selected_venues.length > 0
              ? popularVenuesSettings.selected_venues
              : Array.isArray(popularVenuesSettings.venue_cards) && popularVenuesSettings.venue_cards.length > 0
                ? popularVenuesSettings.venue_cards
                : undefined,
        items: Array.isArray(popularVenuesSettings.items) && popularVenuesSettings.items.length > 0 ? popularVenuesSettings.items : undefined,
        venue_ids: Array.isArray(popularVenuesSettings.venue_ids)
          ? popularVenuesSettings.venue_ids
          : Array.isArray(popularVenuesSettings.venueIds)
            ? popularVenuesSettings.venueIds
            : undefined,
        category: popularVenuesSettings.category || popularVenuesSettings.venue_type || popularVenuesSettings.type,
        city: popularVenuesSettings.city,
      },
      destinations: {
        title: destinationsSettings.title || DEFAULT_TYPES_OF_WEDDING_DATA.destinations.title,
        destinations: Array.isArray(destinationsSettings.destinations) ? destinationsSettings.destinations : [],
      },
      services: {
        title: servicesSettings.title || DEFAULT_TYPES_OF_WEDDING_DATA.services.title,
        services: Array.isArray(servicesSettings.services) ? servicesSettings.services : DEFAULT_TYPES_OF_WEDDING_DATA.services.services,
      },
      themes: {
        title: themesSettings.title || DEFAULT_TYPES_OF_WEDDING_DATA.themes.title,
        subtitle: themesSettings.subtitle || DEFAULT_TYPES_OF_WEDDING_DATA.themes.subtitle,
        themes: Array.isArray(themesSettings.themes) ? themesSettings.themes : DEFAULT_TYPES_OF_WEDDING_DATA.themes.themes,
      },
      realWeddings: {
        title: realWeddingsSettings.title || DEFAULT_TYPES_OF_WEDDING_DATA.realWeddings.title,
        weddings: Array.isArray(realWeddingsSettings.weddings) && realWeddingsSettings.weddings.length > 0
          ? realWeddingsSettings.weddings
          : DEFAULT_TYPES_OF_WEDDING_DATA.realWeddings.weddings,
      },
      partners: {
        title: partnersSettings.title || DEFAULT_TYPES_OF_WEDDING_DATA.partners.title,
        partners: Array.isArray(partnersSettings.partners) ? partnersSettings.partners : DEFAULT_TYPES_OF_WEDDING_DATA.partners.partners,
      },
      faqsSection: {
        title: faqsSettings.title || DEFAULT_TYPES_OF_WEDDING_DATA.faqsSection.title,
        faqs: Array.isArray(faqsSettings.faqs) ? faqsSettings.faqs : DEFAULT_TYPES_OF_WEDDING_DATA.faqsSection.faqs,
      },
      seoFooter: {
        title: seoFooterSettings.title || DEFAULT_TYPES_OF_WEDDING_DATA.seoFooter.title,
        content: seoFooterSettings.content || DEFAULT_TYPES_OF_WEDDING_DATA.seoFooter.content,
      },
    };
  } catch (err) {
    console.warn("[PagesService] Failed to load Types Of Wedding page data:", err);
    return DEFAULT_TYPES_OF_WEDDING_DATA;
  }
}

// ----------------------------------------------------
// Services (Corporate Event Management) Page Types & Default Data
// ----------------------------------------------------

export interface ServicesHeroSection {
  title: string;
  subtitle: string;
  cta_btn_text: string;
  cta_btn_link: string;
}

export interface ServicesWhyChooseSection {
  title: string;
  description: string;
  features: Array<{ title: string; description: string; image: string }>;
}

export interface ServicesEndToEndCard {
  title: string;
  description: string;
  image?: string;
  icon?: string;
  iconSrc?: string;
  link?: string;
  tags?: string[];
}

export interface ServicesEndToEndSection {
  title: string;
  subtitle: string;
  cards: ServicesEndToEndCard[];
}

export interface ServicesIndustryItem {
  title: string;
  description: string;
  image?: string;
  tags?: string[];
}

export interface ServicesIndustriesSection {
  title: string;
  subtitle: string;
  industries: ServicesIndustryItem[];
}

export interface ServicesWhyChooseFiestroSection {
  title: string;
  subtitle: string;
  features: Array<{ title: string; description: string; image?: string }>;
}

export interface ServicesGallerySection {
  title: string;
  images: Array<{ title: string; description?: string; image: string; link?: string }>;
}

export interface ServicesReviewItem {
  title: string;
  description: string;
  image?: string;
  rating?: number;
  author?: string;
  subtitle?: string;
}

export interface ServicesReviewsSection {
  title: string;
  reviews: ServicesReviewItem[];
}

export interface ServicesFaqsSection {
  title: string;
  faqs: Array<{ question: string; answer: string }>;
}

export interface ServicesSeoFooterSection {
  title: string;
  content: string;
}

export interface ServicesPageData {
  title: string;
  slug: string;
  seo_title?: string;
  meta_description?: string;
  focus_keywords?: string[];
  canonical_url?: string;
  og_title?: string;
  og_description?: string;
  og_image?: string;
  og_type?: string;
  og_url?: string;
  twitter_card_type?: string;
  twitter_title?: string;
  twitter_description?: string;
  twitter_image?: string;
  twitter_creator?: string;
  sitemap_include?: boolean;
  custom_schema?: any;
  hero: ServicesHeroSection;
  whyChoose: ServicesWhyChooseSection;
  endToEnd: ServicesEndToEndSection;
  industries: ServicesIndustriesSection;
  whyChooseFiestro: ServicesWhyChooseFiestroSection;
  gallery: ServicesGallerySection;
  reviews: ServicesReviewsSection;
  faqsSection: ServicesFaqsSection;
  seoFooter: ServicesSeoFooterSection;
}

export const DEFAULT_SERVICES_PAGE_DATA: ServicesPageData = {
  title: "Corporate Event Management Services",
  slug: "services",
  seo_title: "Corporate Event Management Services | Fiestro Events",
  meta_description: "Plan a royal destination wedding in Jaipur with Fiestro Events. From heritage palaces and luxury resorts to complete wedding planning, décor, hospitality, and entertainment.",
  focus_keywords: ["Corporate Event Management", "Event Planning Services", "Fiestro Events", "Jaipur Corporate Events"],
  canonical_url: "https://fiestroevents.com/services",
  og_title: "Corporate Event Management Services | Fiestro Events",
  og_description: "Celebrate your special day in the timeless elegance of India's magnificent palaces, where rich heritage meets modern luxury.",
  og_image: "/img/delhi-gate.png",
  og_type: "website",
  og_url: "https://fiestroevents.com/services",
  hero: {
    title: "Corporate Event Management Services",
    subtitle: "Plan a royal destination wedding in Jaipur with Fiestro Events. From heritage palaces and luxury resorts to complete wedding planning, décor, hospitality, and entertainment, we create unforgettable celebrations in the Pink City.",
    cta_btn_text: "Plan My Event",
    cta_btn_link: "#inquiry-form",
  },
  whyChoose: {
    title: "Why Choose a Royal Palace Wedding?",
    description: "Celebrate your special day in the timeless elegance of India's magnificent palaces, where rich heritage meets modern luxury. A royal palace wedding offers breathtaking architecture, grand courtyards, world-class hospitality, and unforgettable experiences that create memories for a lifetime. Whether you dream of a traditional royal ceremony or a luxurious destination celebration, palace venues provide the perfect setting for an extraordinary wedding.",
    features: [
      {
        title: "Majestic Heritage Venues",
        description: "Exchange vows in centuries-old palaces and forts featuring intricate architecture, royal courtyards, and breathtaking interiors.",
        image: "/img/delhi-gate.png",
      },
      {
        title: "Unmatched Luxury Experience",
        description: "Immerse in world-class hospitality, personalized concierge services, and bespoke royal wedding arrangements.",
        image: "/img/jaisalmer-killa.png",
      },
      {
        title: "Grand Royal Décor",
        description: "Transform your venue with regal mandaps, intricate floral craftings, lavish lighting, and palace embellishments.",
        image: "/img/wedding-gallery-2.png",
      },
      {
        title: "Picture-Perfect Backdrops",
        description: "Capture timeless memories framed by heritage arches, grand royal courtyards, and majestic sunset views.",
        image: "/img/wedding-gallery-3.png",
      },
    ],
  },
  endToEnd: {
    title: "End-to-End Corporate Event Management Services",
    subtitle: "Whether you're celebrating a birthday, anniversary, baby shower, housewarming, or private gathering, we provide end-to-end event planning services to ensure every detail is professionally managed from start to finish.",
    cards: [
      {
        title: "Venue Selection",
        description: "Find the perfect venue for your celebration, from banquet halls and luxury hotels to resorts, private villas, rooftop spaces, and outdoor venues that suit your event size and style.",
        image: "/img/delhi-gate.png",
        link: "/venues",
        tags: ["Banquet Halls", "Hotels & Resorts", "Farmhouses", "Rooftop Venues"],
      },
      {
        title: "Decoration & Styling",
        description: "Find the perfect venue for your celebration, from banquet halls and luxury hotels to resorts, private villas, rooftop spaces, and outdoor venues that suit your event size and style.",
        image: "/img/wedding-gallery-2.png",
        link: "/services",
        tags: ["Theme Decoration", "Balloon Décor", "Floral Styling", "Entrance Décor"],
      },
      {
        title: "Entertainment",
        description: "Find the perfect venue for your celebration, from banquet halls and luxury hotels to resorts, private villas, rooftop spaces, and outdoor venues that suit your event size and style.",
        image: "/img/jaisalmer-killa.png",
        link: "/services",
        tags: ["Live Music", "Anchor / Emcee", "Kids Entertainment", "Games"],
      },
      {
        title: "Photography",
        description: "Find the perfect venue for your celebration, from banquet halls and luxury hotels to resorts, private villas, rooftop spaces, and outdoor venues that suit your event size and style.",
        image: "/img/wedding-gallery-3.png",
        link: "/services",
        tags: ["Event Photography", "Highlight Reels", "Cinematic Videos", "Drone Coverage"],
      },
    ],
  },
  industries: {
    title: "Industries We Serve",
    subtitle: "Every industry has unique goals, audiences, and event requirements. Our experienced corporate event planners deliver customized event management solutions designed to align with your brand, business objectives, and industry standards.",
    industries: [
      {
        title: "IT & Technology",
        description: "From intimate pre-wedding gatherings to grand wedding celebrations, we plan and manage every function with precision and creativity. Our team handles venue selection, décor, entertainment, hospitality, catering, and coordination to ensure a seamless experience. Whether it's a traditional ceremony or a modern celebration, we create memorable events tailored to your vision.",
        image: "/img/delhi-gate.png",
        tags: ["Tech Conferences", "Product Launches", "Town Halls", "Team Building"],
      },
      {
        title: "Healthcare",
        description: "Medical conferences, healthcare symposiums, product launches, and gala award ceremonies organized with pristine precision and VIP hospitality.",
        image: "/img/jaisalmer-killa.png",
        tags: ["Medical Conferences", "CME Seminars", "Hospitality Management", "Award Ceremonies"],
      },
      {
        title: "Education",
        description: "Academic summits, alumni reunions, convocation events, and international education forums managed with excellence.",
        image: "/img/wedding-gallery-2.png",
        tags: ["Summits", "Alumni Meets", "Convocations", "Workshops"],
      },
      {
        title: "Banking & Finance",
        description: "Leadership conclaves, investor meets, annual milestone galas, and corporate networking retreats tailored to finance leaders.",
        image: "/img/wedding-gallery-3.png",
        tags: ["Leadership Conclaves", "Investor Meets", "Annual Galas", "Retreats"],
      },
    ],
  },
  whyChooseFiestro: {
    title: "Why Choose Fiestro for Your Wedding Planning?",
    subtitle: "Planning a destination wedding requires expertise, creativity, and flawless execution. At Fiestro Events, we specialize in creating unforgettable wedding experiences at India's most stunning destinations. From royal palaces and luxury resorts to beachfront venues and mountain retreats, our team handles every detail with precision and care.",
    features: [
      {
        title: "End-to-End Wedding Planning",
        description: "From venue selection and guest management to décor, entertainment, hospitality, and logistics, we manage every aspect of your wedding journey, ensuring a seamless celebration.",
      },
      {
        title: "Venue Selection & Booking",
        description: "Helping you discover and secure the perfect royal palace, luxury heritage resort, or grand banquet hall in Jaipur tailored to your style and guest list.",
      },
      {
        title: "Customized Decor & Design",
        description: "Transforming venues with extraordinary floral setups, royal palace themes, intricate drapery, and contemporary aesthetic lighting for magical celebrations.",
      },
      {
        title: "Guest Hospitality & Logistics",
        description: "Managing airport transfers, hotel check-ins, welcome hampers, and personalized guest assistance to ensure your guests experience royal warmth.",
      },
    ],
  },
  gallery: {
    title: "Our Corporate Event Gallery",
    images: [
      {
        title: "Corporate Gala Jaipur",
        description: "Grand decor and corporate galas",
        image: "/img/wedding-gallery-2.png",
        link: "/services",
      },
      {
        title: "Award Celebration",
        description: "Exclusive lighting and stage design",
        image: "/img/wedding-gallery-3.png",
        link: "/services",
      },
      {
        title: "Jaisalmer, Rajasthan",
        description: "palaces, rich heritage, and luxury hospitality make Jaipur a dream destination.",
        image: "/img/jaisalmer-killa.png",
        link: "/services",
      },
    ],
  },
  reviews: {
    title: "Reviews That Speak Our Work",
    reviews: [
      {
        title: "Rohit & Bhavya",
        author: "Rohit & Bhavya",
        subtitle: "Destination Wedding · Jaipur",
        rating: 4.0,
        description: "From our very first meeting to the final farewell, everything was handled flawlessly. The team understood our vision perfectly and made every ceremony feel magical. We actually got to enjoy our own wedding without worrying about a single detail.",
        image: "/img/fiestro-destination-5.png",
      },
      {
        title: "Rohit & Bhavya",
        author: "Rohit & Bhavya",
        subtitle: "Destination Wedding · Jaipur",
        rating: 4.0,
        description: "From our very first meeting to the final farewell, everything was handled flawlessly. The team understood our vision perfectly and made every ceremony feel magical. We actually got to enjoy our own wedding without worrying about a single detail.",
        image: "/img/delhi-gate.png",
      },
      {
        title: "Rohit & Bhavya",
        author: "Rohit & Bhavya",
        subtitle: "Destination Wedding · Jaipur",
        rating: 4.0,
        description: "From our very first meeting to the final farewell, everything was handled flawlessly. The team understood our vision perfectly and made every ceremony feel magical. We actually got to enjoy our own wedding without worrying about a single detail.",
        image: "/img/jaisalmer-killa.png",
      },
      {
        title: "Rohit & Bhavya",
        author: "Rohit & Bhavya",
        subtitle: "Destination Wedding · Jaipur",
        rating: 4.0,
        description: "From our very first meeting to the final farewell, everything was handled flawlessly. The team understood our vision perfectly and made every ceremony feel magical. We actually got to enjoy our own wedding without worrying about a single detail.",
        image: "/img/wedding-gallery-2.png",
      },
    ],
  },
  faqsSection: {
    title: "Frequently Asked Questions",
    faqs: [
      {
        question: "What does an event planner do?",
        answer: "An event planner manages every aspect of an event, including venue selection, décor, catering, entertainment, guest management, logistics, and on-site coordination to ensure a seamless experience.",
      },
      {
        question: "Do you plan destination weddings outside Rajasthan?",
        answer: "Yes! We plan destination weddings across India (Goa, Kerala, Himachal, Uttarakhand, Delhi) as well as international destinations.",
      },
      {
        question: "What services are included in wedding planning?",
        answer: "Full planning includes theme and décor design, venue sourcing, vendor coordination, hospitality, catering management, entertainment, logistics, and complete day-of coordination.",
      },
      {
        question: "Can you work within our specific budget?",
        answer: "Absolutely. We tailor every package to match your budget while maintaining the highest quality of service and décor.",
      },
      {
        question: "How far in advance should we hire an event planner?",
        answer: "We recommend booking 6 to 12 months in advance to secure top dates, premier venues, and the best vendor teams.",
      },
      {
        question: "How do we get started with Fiestro Events?",
        answer: "Simply reach out via our contact form, WhatsApp, or phone. We'll schedule an initial consultation to discuss your vision, dates, and preferences.",
      },
    ],
  },
  seoFooter: {
    title: "About Fiestro Events Services",
    content: "At Fiestro Events, we understand that a wedding is more than just a ceremony—it is a once-in-a-lifetime celebration filled with emotions, traditions, and unforgettable memories. As one of India's trusted destination wedding planners, we specialize in designing and executing extraordinary weddings that reflect your personality, style, and vision. Whether you dream of a royal palace wedding in Rajasthan, a serene beach wedding in Goa, a luxurious resort celebration in Kerala, or an elegant international destination wedding, our team is dedicated to turning your dream into reality.\n\nWith years of experience in wedding planning and event management, Fiestro Events offers comprehensive solutions that cover every aspect of your celebration. From venue selection and wedding theme conceptualization to décor design, hospitality management, entertainment, catering coordination, logistics, and guest experiences, we ensure every detail is handled with precision and professionalism. Our goal is to create a seamless planning journey, allowing you to enjoy every moment without the stress of managing countless arrangements.\n\nWhat sets Fiestro Events apart is our commitment to personalization. We believe that no two weddings should be the same. Every couple has a unique story, and we strive to bring that story to life through thoughtfully curated experiences, customized décor concepts, cultural elements, and memorable celebrations. Whether you are planning an intimate wedding with close family or a grand multi-day destination wedding with hundreds of guests, we tailor every detail to match your expectations and budget.\n\nOur extensive network of luxury hotels, heritage palaces, beach resorts, decorators, entertainers, photographers, and hospitality partners enables us to deliver exceptional experiences across some of the most sought-after wedding destinations. From welcome celebrations and pre-wedding functions to the wedding ceremony and reception, we ensure flawless execution at every stage.\n\nAt Fiestro Events, we don't just plan weddings—we create experiences that leave lasting impressions on couples, families, and guests alike. With creativity, dedication, and meticulous attention to detail, we transform beautiful destinations into magical wedding celebrations. Whether you are looking for a luxury destination wedding, a royal wedding, a beach wedding, or a customized themed celebration, our team is here to make your special day truly extraordinary and unforgettable.",
  },
};

export async function fetchServicesPage(slug: string = "services"): Promise<ServicesPageData> {
  try {
    const cleanSlug = slug ? slug.trim().toLowerCase().replace(/^\/+|\/+$/g, '') : "services";
    let res = await fetch(`${API_BASE_URL}/pages/slug/${cleanSlug}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (!res.ok && cleanSlug !== "services") {
      res = await fetch(`${API_BASE_URL}/pages/slug/services`, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
    }

    if (!res.ok && cleanSlug !== "corporate-event-management") {
      res = await fetch(`${API_BASE_URL}/pages/slug/corporate-event-management`, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
    }

    if (!res.ok) {
      return DEFAULT_SERVICES_PAGE_DATA;
    }

    const data = await res.json();
    if (!data) return DEFAULT_SERVICES_PAGE_DATA;
    recordPageAccess(data.id);

    const sectionsMap: Record<string, any> = {};

    if (data.sections && typeof data.sections === "object" && !Array.isArray(data.sections)) {
      Object.assign(sectionsMap, data.sections);
    }

    const rawSections =
      data.published_version?.content_json?.sections ||
      data.content_json?.sections ||
      (Array.isArray(data.sections) ? data.sections : []);

    if (Array.isArray(rawSections)) {
      rawSections.forEach((sec: any) => {
        if (!sec) return;
        const key = sec.type || sec.sectionId || sec.section_type;
        if (key && sec.settings) {
          sectionsMap[key] = { ...sectionsMap[key], ...sec.settings };
        }
      });
    }

    const heroSettings = sectionsMap["services_hero"] || {};
    const whyChooseSettings = sectionsMap["services_why_choose"] || {};
    const endToEndSettings = sectionsMap["services_end_to_end"] || {};
    const industriesSettings = sectionsMap["services_industries"] || {};
    const whyChooseFiestroSettings = sectionsMap["services_why_choose_fiestro"] || {};
    const gallerySettings = sectionsMap["services_gallery"] || {};
    const reviewsSettings = sectionsMap["services_reviews"] || {};
    const faqsSettings = sectionsMap["services_faqs"] || {};
    const seoFooterSettings = sectionsMap["services_seo_footer"] || {};

    return {
      title: data.title || DEFAULT_SERVICES_PAGE_DATA.title,
      slug: data.slug || cleanSlug,
      seo_title: data.seo_title,
      meta_description: data.meta_description || DEFAULT_SERVICES_PAGE_DATA.meta_description,
      focus_keywords: Array.isArray(data.focus_keywords) ? data.focus_keywords : DEFAULT_SERVICES_PAGE_DATA.focus_keywords,
      canonical_url: data.canonical_url || DEFAULT_SERVICES_PAGE_DATA.canonical_url,
      og_title: data.og_title,
      og_description: data.og_description,
      og_image: data.og_image,
      og_type: data.og_type,
      og_url: data.og_url,
      twitter_card_type: data.twitter_card_type,
      twitter_title: data.twitter_title,
      twitter_description: data.twitter_description,
      twitter_image: data.twitter_image,
      twitter_creator: data.twitter_creator,
      sitemap_include: data.sitemap_include,
      custom_schema: data.custom_schema,
      hero: {
        title: heroSettings.title || DEFAULT_SERVICES_PAGE_DATA.hero.title,
        subtitle: heroSettings.subtitle || DEFAULT_SERVICES_PAGE_DATA.hero.subtitle,
        cta_btn_text: heroSettings.cta_btn_text || DEFAULT_SERVICES_PAGE_DATA.hero.cta_btn_text,
        cta_btn_link: heroSettings.cta_btn_link || DEFAULT_SERVICES_PAGE_DATA.hero.cta_btn_link,
      },
      whyChoose: {
        title: whyChooseSettings.title || DEFAULT_SERVICES_PAGE_DATA.whyChoose.title,
        description: whyChooseSettings.description || DEFAULT_SERVICES_PAGE_DATA.whyChoose.description,
        features: Array.isArray(whyChooseSettings.features) ? whyChooseSettings.features : DEFAULT_SERVICES_PAGE_DATA.whyChoose.features,
      },
      endToEnd: {
        title: endToEndSettings.title || DEFAULT_SERVICES_PAGE_DATA.endToEnd.title,
        subtitle: endToEndSettings.subtitle || DEFAULT_SERVICES_PAGE_DATA.endToEnd.subtitle,
        cards: Array.isArray(endToEndSettings.cards) ? endToEndSettings.cards : DEFAULT_SERVICES_PAGE_DATA.endToEnd.cards,
      },
      industries: {
        title: industriesSettings.title || DEFAULT_SERVICES_PAGE_DATA.industries.title,
        subtitle: industriesSettings.subtitle || DEFAULT_SERVICES_PAGE_DATA.industries.subtitle,
        industries: Array.isArray(industriesSettings.industries) ? industriesSettings.industries : DEFAULT_SERVICES_PAGE_DATA.industries.industries,
      },
      whyChooseFiestro: {
        title: whyChooseFiestroSettings.title || DEFAULT_SERVICES_PAGE_DATA.whyChooseFiestro.title,
        subtitle: whyChooseFiestroSettings.subtitle || DEFAULT_SERVICES_PAGE_DATA.whyChooseFiestro.subtitle,
        features: Array.isArray(whyChooseFiestroSettings.features) ? whyChooseFiestroSettings.features : DEFAULT_SERVICES_PAGE_DATA.whyChooseFiestro.features,
      },
      gallery: {
        title: gallerySettings.title || DEFAULT_SERVICES_PAGE_DATA.gallery.title,
        images: Array.isArray(gallerySettings.images) ? gallerySettings.images : DEFAULT_SERVICES_PAGE_DATA.gallery.images,
      },
      reviews: {
        title: reviewsSettings.title || DEFAULT_SERVICES_PAGE_DATA.reviews.title,
        reviews: Array.isArray(reviewsSettings.reviews) ? reviewsSettings.reviews : DEFAULT_SERVICES_PAGE_DATA.reviews.reviews,
      },
      faqsSection: {
        title: faqsSettings.title || DEFAULT_SERVICES_PAGE_DATA.faqsSection.title,
        faqs: Array.isArray(faqsSettings.faqs) ? faqsSettings.faqs : DEFAULT_SERVICES_PAGE_DATA.faqsSection.faqs,
      },
      seoFooter: {
        title: seoFooterSettings.title || DEFAULT_SERVICES_PAGE_DATA.seoFooter.title,
        content: seoFooterSettings.content || DEFAULT_SERVICES_PAGE_DATA.seoFooter.content,
      },
    };
  } catch (err) {
    console.warn("[PagesService] Failed to load Services page data:", err);
    return DEFAULT_SERVICES_PAGE_DATA;
  }
}

// ----------------------------------------------------
// Wedding Planning Services Page Types & Default Data
// ----------------------------------------------------

export interface WeddingPlanningHeroSection {
  title: string;
  subtitle: string;
  cta_btn_text: string;
  cta_btn_link: string;
}

export interface WeddingPlanningTabCard {
  id?: number | string;
  title: string;
  description?: string;
  desc?: string;
  image: string;
  link?: string;
}

export interface WeddingPlanningTabItem {
  id?: string;
  name?: string;
  tabName: string;
  icon?: string;
  tabIcon?: string;
  cards: WeddingPlanningTabCard[];
}

export interface WeddingPlanningServicesTabsSection {
  title: string;
  tabs: WeddingPlanningTabItem[];
}

export interface WeddingPlanningWhyChooseFeature {
  title: string;
  description?: string;
  desc?: string;
  image?: string;
  icon?: string;
}

export interface WeddingPlanningWhyChooseSection {
  title: string;
  subtitle: string;
  features: WeddingPlanningWhyChooseFeature[];
}

export interface WeddingPlanningFaqsSection {
  title: string;
  faqs: Array<{ question: string; answer: string }>;
}

export interface WeddingPlanningSeoFooterSection {
  title: string;
  content: string;
}

export interface WeddingPlanningServicesPageData {
  title: string;
  slug: string;
  seo_title?: string;
  meta_description?: string;
  focus_keywords?: string[];
  canonical_url?: string;
  og_title?: string;
  og_description?: string;
  og_image?: string;
  og_type?: string;
  og_url?: string;
  twitter_card_type?: string;
  twitter_title?: string;
  twitter_description?: string;
  twitter_image?: string;
  twitter_creator?: string;
  sitemap_include?: boolean;
  custom_schema?: any;
  hero: WeddingPlanningHeroSection;
  servicesTabs: WeddingPlanningServicesTabsSection;
  whyChoose: WeddingPlanningWhyChooseSection;
  faqsSection: WeddingPlanningFaqsSection;
  seoFooter: WeddingPlanningSeoFooterSection;
}

export const DEFAULT_WEDDING_PLANNING_PAGE_DATA: WeddingPlanningServicesPageData = {
  title: "Wedding Planning Services",
  slug: "wedding-planning-services",
  seo_title: "Wedding Planning Services | Fiestro Events",
  meta_description: "Plan a royal destination wedding in Jaipur with Fiestro Events. From heritage palaces and luxury resorts to complete wedding planning, décor, hospitality, and entertainment.",
  hero: {
    title: "Wedding Planning Services",
    subtitle: "Plan a royal destination wedding in Jaipur with Fiestro Events. From heritage palaces and luxury resorts to complete wedding planning, décor, hospitality, and entertainment, we create unforgettable celebrations in the Pink City.",
    cta_btn_text: "Plan My Wedding",
    cta_btn_link: "",
  },
  servicesTabs: {
    title: "Everything You Need for a Perfect Wedding",
    tabs: [
      {
        tabName: "Planning & Venues",
        tabIcon: "bi-geo-alt",
        cards: [
          {
            title: "Venue Selection & Booking",
            description: "Discover handpicked wedding venues across India, including royal palaces, luxury resorts, beachfront locations, heritage hotels, farmhouses, and elegant banquet halls.",
            image: "/img/wedding-card-venue.png",
            link: "/venues",
          },
        ],
      },
    ],
  },
  whyChoose: {
    title: "Why Choose Fiestro for Your Wedding Planning?",
    subtitle: "Planning a destination wedding requires expertise, creativity, and flawless execution. At Fiestro Events, we specialize in creating unforgettable wedding experiences at India's most stunning destinations.",
    features: [
      {
        title: "End-to-End Wedding Planning",
        description: "From venue selection and guest management to décor, entertainment, hospitality, and logistics, we manage every aspect of your wedding journey, ensuring a seamless celebration.",
        image: "/img/delhi-gate.png",
      },
      {
        title: "Venue Selection & Booking",
        description: "Helping you discover and secure the perfect royal palace, luxury heritage resort, or grand banquet hall in Jaipur tailored to your style and guest list.",
        image: "/img/jaisalmer-killa.png",
      },
      {
        title: "Customized Decor & Design",
        description: "Transforming venues with extraordinary floral setups, royal palace themes, intricate drapery, and contemporary aesthetic lighting for magical celebrations.",
        image: "/img/wedding-gallery-2.png",
      },
      {
        title: "Guest Hospitality & Logistics",
        description: "Managing airport transfers, hotel check-ins, welcome hampers, and personalized guest assistance to ensure your guests experience royal warmth.",
        image: "/img/wedding-gallery-3.png",
      },
    ],
  },
  faqsSection: {
    title: "Frequently Asked Questions",
    faqs: [
      {
        question: "What does an event planner do?",
        answer: "An event planner manages every aspect of your wedding, including venue selection, décor, catering, entertainment, guest management, logistics, and on-site coordination to ensure a seamless experience.",
      },
      {
        question: "Do you plan destination weddings outside Rajasthan?",
        answer: "Yes! While we specialize in Rajasthan destinations like Jaipur, Udaipur, and Jodhpur, we also organize destination weddings across Goa, Kerala, Delhi NCR, Mussoorie, Jim Corbett, and international destinations.",
      },
      {
        question: "What services are included in wedding planning?",
        answer: "Our services include venue selection, customized themes and decor, catering curation, photography & cinematography, guest hospitality & logistics, entertainment & celebrity management, and complete day-of wedding coordination.",
      },
      {
        question: "Can you work within our specific budget?",
        answer: "Absolutely. We tailor every wedding package to align with your vision and budget, offering cost optimization without compromising on quality or elegance.",
      },
      {
        question: "How far in advance should we hire an event planner?",
        answer: "We recommend booking 6 to 12 months in advance, especially for peak wedding seasons and royal heritage venues, to ensure venue availability and seamless planning.",
      },
      {
        question: "How do we get started with Fiestro Events?",
        answer: "Simply reach out via our contact form, WhatsApp, or phone. Our team will schedule an initial consultation to understand your requirements, vision, guest count, and preferred dates.",
      },
    ],
  },
  seoFooter: {
    title: "About Fiestro Events Wedding Planning",
    content: "At Fiestro Events, we understand that a wedding is more than just a ceremony—it is a once-in-a-lifetime celebration filled with emotions, traditions, and unforgettable memories. As one of India's trusted destination wedding planners, we specialize in designing and executing extraordinary weddings that reflect your personality, style, and vision. Whether you dream of a royal palace wedding in Rajasthan, a serene beach wedding in Goa, a luxurious resort celebration in Kerala, or an elegant international destination wedding, our team is dedicated to turning your dream into reality.",
  },
};

export async function fetchWeddingPlanningServicesPage(slug: string = "wedding-planning-services"): Promise<WeddingPlanningServicesPageData> {
  try {
    const cleanSlug = slug ? slug.trim().toLowerCase().replace(/^\/+|\/+$/g, '') : "wedding-planning-services";
    const res = await fetch(`${API_BASE_URL}/pages/slug/${cleanSlug}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      return DEFAULT_WEDDING_PLANNING_PAGE_DATA;
    }

    const data = await res.json();
    if (!data) return DEFAULT_WEDDING_PLANNING_PAGE_DATA;
    recordPageAccess(data.id);

    const sectionsMap: Record<string, any> = {};

    if (data.sections && typeof data.sections === "object" && !Array.isArray(data.sections)) {
      Object.assign(sectionsMap, data.sections);
    }

    const rawSections =
      data.published_version?.content_json?.sections ||
      data.content_json?.sections ||
      (Array.isArray(data.sections) ? data.sections : []);

    if (Array.isArray(rawSections)) {
      rawSections.forEach((sec: any) => {
        if (!sec) return;
        const key = sec.type || sec.sectionId || sec.section_type;
        if (key && sec.settings) {
          sectionsMap[key] = { ...sectionsMap[key], ...sec.settings };
        }
      });
    }

    const heroSettings = sectionsMap["wedding_planning_hero"] || {};
    const servicesTabsSettings = sectionsMap["wedding_planning_services_tabs"] || {};
    const whyChooseSettings = sectionsMap["wedding_planning_why_choose"] || {};
    const faqsSettings = sectionsMap["wedding_planning_faq"] || {};
    const seoFooterSettings = sectionsMap["wedding_planning_seo_footer"] || {};

    return {
      title: data.title || DEFAULT_WEDDING_PLANNING_PAGE_DATA.title,
      slug: data.slug || cleanSlug,
      seo_title: data.seo_title,
      meta_description: data.meta_description || DEFAULT_WEDDING_PLANNING_PAGE_DATA.meta_description,
      focus_keywords: Array.isArray(data.focus_keywords) ? data.focus_keywords : DEFAULT_WEDDING_PLANNING_PAGE_DATA.focus_keywords,
      canonical_url: data.canonical_url || DEFAULT_WEDDING_PLANNING_PAGE_DATA.canonical_url,
      og_title: data.og_title,
      og_description: data.og_description,
      og_image: data.og_image,
      og_type: data.og_type,
      og_url: data.og_url,
      twitter_card_type: data.twitter_card_type,
      twitter_title: data.twitter_title,
      twitter_description: data.twitter_description,
      twitter_image: data.twitter_image,
      twitter_creator: data.twitter_creator,
      sitemap_include: data.sitemap_include,
      custom_schema: data.custom_schema,
      hero: {
        title: heroSettings.title || DEFAULT_WEDDING_PLANNING_PAGE_DATA.hero.title,
        subtitle: heroSettings.subtitle || DEFAULT_WEDDING_PLANNING_PAGE_DATA.hero.subtitle,
        cta_btn_text: heroSettings.cta_btn_text || DEFAULT_WEDDING_PLANNING_PAGE_DATA.hero.cta_btn_text,
        cta_btn_link: heroSettings.cta_btn_link || DEFAULT_WEDDING_PLANNING_PAGE_DATA.hero.cta_btn_link,
      },
      servicesTabs: {
        title: servicesTabsSettings.title || DEFAULT_WEDDING_PLANNING_PAGE_DATA.servicesTabs.title,
        tabs: Array.isArray(servicesTabsSettings.tabs) ? servicesTabsSettings.tabs : DEFAULT_WEDDING_PLANNING_PAGE_DATA.servicesTabs.tabs,
      },
      whyChoose: {
        title: whyChooseSettings.title || DEFAULT_WEDDING_PLANNING_PAGE_DATA.whyChoose.title,
        subtitle: whyChooseSettings.subtitle || DEFAULT_WEDDING_PLANNING_PAGE_DATA.whyChoose.subtitle,
        features: Array.isArray(whyChooseSettings.features) ? whyChooseSettings.features : DEFAULT_WEDDING_PLANNING_PAGE_DATA.whyChoose.features,
      },
      faqsSection: {
        title: faqsSettings.title || DEFAULT_WEDDING_PLANNING_PAGE_DATA.faqsSection.title,
        faqs: Array.isArray(faqsSettings.faqs) ? faqsSettings.faqs : DEFAULT_WEDDING_PLANNING_PAGE_DATA.faqsSection.faqs,
      },
      seoFooter: {
        title: seoFooterSettings.title || DEFAULT_WEDDING_PLANNING_PAGE_DATA.seoFooter.title,
        content: seoFooterSettings.content || DEFAULT_WEDDING_PLANNING_PAGE_DATA.seoFooter.content,
      },
    };
  } catch (err) {
    console.warn("[PagesService] Failed to load Wedding Planning Services page data:", err);
    return DEFAULT_WEDDING_PLANNING_PAGE_DATA;
  }
}

// ----------------------------------------------------
// Real Weddings Listing Page Types & Default Data
// ----------------------------------------------------

export interface RealWeddingsListingHeroSection {
  title: string;
  subtitle: string;
  cta_btn_text: string;
  cta_btn_link: string;
}

export interface RealWeddingsListingGridSection {
  title: string;
  subtitle: string;
  weddings: Array<{
    title: string;
    venue: string;
    location: string;
    subtitle: string;
    bannerImage: string;
    avatarImage: string;
    description: string;
    linkUrl: string;
  }>;
}

export interface RealWeddingsListingPageData {
  title: string;
  slug: string;
  description?: string;
  seo_title?: string;
  meta_description?: string;
  focus_keywords?: string[];
  canonical_url?: string;
  og_title?: string;
  og_description?: string;
  og_image?: string;
  og_type?: string;
  og_url?: string;
  twitter_card_type?: string;
  twitter_title?: string;
  twitter_description?: string;
  twitter_image?: string;
  twitter_creator?: string;
  sitemap_include?: boolean;
  custom_schema?: any;
  hero: RealWeddingsListingHeroSection;
  grid: RealWeddingsListingGridSection;
  partners?: {
    title: string;
    partners: Array<{ title: string; description: string; image: string }>;
  };
  faqsSection?: {
    title: string;
    faqs: Array<{ question: string; answer: string }>;
  };
  seoFooter?: {
    title: string;
    content: string;
  };
}

export const DEFAULT_REAL_WEDDINGS_PAGE_DATA: RealWeddingsListingPageData = {
  title: "Real Weddings",
  slug: "real-weddings",
  description:
    "Explore real weddings planned by Fiestro Events, featuring stunning décor, beautiful venues, and unforgettable destination wedding celebrations across India.",
  seo_title: "Real Weddings | Real Couple Stories & Destination Weddings | Fiestro Events",
  meta_description:
    "Plan a royal destination wedding in Jaipur with Fiestro Events. From heritage palaces and luxury resorts to complete wedding planning, décor, hospitality, and entertainment, we create unforgettable celebrations in the Pink City.",
  focus_keywords: ["Real Weddings", "Destination Wedding Stories", "Jaipur Palace Wedding", "Wedding Photos"],
  canonical_url: "https://fiestroevents.com/real-weddings",
  og_title: "Real Weddings | Fiestro Events",
  og_description:
    "Plan a royal destination wedding in Jaipur with Fiestro Events. From heritage palaces and luxury resorts to complete wedding planning, décor, hospitality, and entertainment.",
  og_image: "/img/jaisalmer-killa.png",
  og_type: "website",
  og_url: "https://fiestroevents.com/real-weddings",
  hero: {
    title: "Real Weddings",
    subtitle:
      "From quiet promises to grand palace echoes, explore the real love stories we’ve had the honour of writing. These wedding stories feature raw emotions, breathtaking decor and unforgettable celebrations brought to life.",
    cta_btn_text: "Plan My Wedding",
    cta_btn_link: "",
  },
  grid: {
    title: "Real Weddings",
    subtitle:
      "Plan a royal destination wedding in Jaipur with Fiestro Events. From heritage palaces and luxury resorts to complete wedding planning, décor, hospitality, and entertainment, we create unforgettable celebrations in the Pink City.",
    weddings: [
      {
        title: "Vishal & Mini",
        venue: "Fairmont, Jaipur",
        location: "Jaisalmer, Rajasthan",
        subtitle: "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
        bannerImage: "/img/jaisalmer-killa.png",
        avatarImage: "/img/wedding-gallery-1.png",
        description:
          "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
        linkUrl: "/real-weddings/vishal-and-mini",
      },
      {
        title: "Vishal & Mini",
        venue: "Fairmont, Jaipur",
        location: "Pushkar, Rajasthan",
        subtitle: "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
        bannerImage: "/img/fiestro-destination-5.png",
        avatarImage: "/img/wedding-gallery-2.png",
        description:
          "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
        linkUrl: "/real-weddings/vishal-and-mini",
      },
      {
        title: "Vishal & Mini",
        venue: "Fairmont, Jaipur",
        location: "New Delhi",
        subtitle: "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
        bannerImage: "/img/delhi-gate.png",
        avatarImage: "/img/wedding-gallery-3.png",
        description:
          "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
        linkUrl: "/real-weddings/vishal-and-mini",
      },
      {
        title: "Vishal & Mini",
        venue: "Fairmont, Jaipur",
        location: "Jaisalmer, Rajasthan",
        subtitle: "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
        bannerImage: "/img/jaisalmer-killa.png",
        avatarImage: "/img/wedding-gallery-1.png",
        description:
          "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
        linkUrl: "/real-weddings/vishal-and-mini",
      },
      {
        title: "Vishal & Mini",
        venue: "Fairmont, Jaipur",
        location: "Pushkar, Rajasthan",
        subtitle: "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
        bannerImage: "/img/fiestro-destination-5.png",
        avatarImage: "/img/wedding-gallery-2.png",
        description:
          "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
        linkUrl: "/real-weddings/vishal-and-mini",
      },
      {
        title: "Vishal & Mini",
        venue: "Fairmont, Jaipur",
        location: "New Delhi",
        subtitle: "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
        bannerImage: "/img/delhi-gate.png",
        avatarImage: "/img/wedding-gallery-3.png",
        description:
          "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
        linkUrl: "/real-weddings/vishal-and-mini",
      },
    ],
  },
  partners: {
    title: "Featured In",
    partners: [
      { title: "WedMeGood", description: "WedMeGood", image: "/img/wedmegood.png" },
      { title: "WeddingSutra", description: "WeddingSutra.com", image: "/img/weddingsutra.png" },
      { title: "WeddingWire", description: "WEDDINGWIRE", image: "/img/weddingwire.png" },
      { title: "TripAdvisor", description: "Tripadvisor", image: "/img/tripadvisor.png" },
      { title: "ShaadiSaga", description: "ShaadiSaga", image: "/img/shaadisaga.png" },
    ],
  },
  faqsSection: {
    title: "Frequently Asked Questions",
    faqs: [
      {
        question: "What does an event planner do?",
        answer:
          "An event planner manages every aspect of an event, including venue selection, décor, catering, entertainment, guest management, logistics, and on-site coordination to ensure a seamless experience.",
      },
      {
        question: "Do you plan destination weddings outside Rajasthan?",
        answer:
          "Yes! We plan destination weddings across India (Goa, Kerala, Himachal, Uttarakhand, Delhi) as well as international destinations.",
      },
      {
        question: "What services are included in wedding planning?",
        answer:
          "Full planning includes theme and décor design, venue sourcing, vendor coordination, hospitality, catering management, entertainment, logistics, and complete day-of coordination.",
      },
    ],
  },
  seoFooter: {
    title: "About Fiestro Events Real Weddings",
    content:
      "At Fiestro Events, we understand that a wedding is more than just a ceremony—it is a once-in-a-lifetime celebration filled with emotions, traditions, and unforgettable memories...",
  },
};

export async function fetchRealWeddingsPage(slug: string = "real-weddings"): Promise<RealWeddingsListingPageData> {
  try {
    const cleanSlug = slug ? slug.trim().toLowerCase().replace(/^\/+|\/+$/g, "") : "real-weddings";
    let res = await fetch(`${API_BASE_URL}/pages/slug/${cleanSlug}?t=${Date.now()}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (!res.ok && cleanSlug !== "real-weddings") {
      res = await fetch(`${API_BASE_URL}/pages/slug/real-weddings?t=${Date.now()}`, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
    }

    if (!res.ok) {
      return DEFAULT_REAL_WEDDINGS_PAGE_DATA;
    }

    const data = await res.json();
    if (!data) return DEFAULT_REAL_WEDDINGS_PAGE_DATA;
    recordPageAccess(data.id);

    const sectionsMap: Record<string, any> = {};

    if (data.sections && typeof data.sections === "object" && !Array.isArray(data.sections)) {
      Object.assign(sectionsMap, data.sections);
    }

    const rawSections =
      data.published_version?.content_json?.sections ||
      data.content_json?.sections ||
      (Array.isArray(data.sections) ? data.sections : []);

    if (Array.isArray(rawSections)) {
      rawSections.forEach((sec: any) => {
        if (!sec) return;
        const key = sec.type || sec.sectionId || sec.section_type;
        if (key && sec.settings) {
          sectionsMap[key] = { ...sectionsMap[key], ...sec.settings };
        }
      });
    }

    const heroSettings = sectionsMap["real_weddings_hero"] || {};
    const gridSettings = sectionsMap["real_weddings_grid"] || {};
    const partnersSettings = sectionsMap["real_weddings_partners"] || {};
    const faqsSettings = sectionsMap["real_weddings_faqs"] || {};
    const seoFooterSettings = sectionsMap["real_weddings_seo_footer"] || {};

    const pageTitle =
      data.title ||
      data.published_version?.content_json?.title ||
      heroSettings.title ||
      DEFAULT_REAL_WEDDINGS_PAGE_DATA.title;

    const pageDescription =
      data.description ||
      data.published_version?.content_json?.description ||
      data.meta_description ||
      heroSettings.subtitle ||
      DEFAULT_REAL_WEDDINGS_PAGE_DATA.description;

    return {
      title: pageTitle,
      description: pageDescription,
      slug: data.slug || cleanSlug,
      seo_title: data.seo_title || pageTitle,
      meta_description: pageDescription || data.meta_description,
      focus_keywords: Array.isArray(data.focus_keywords) ? data.focus_keywords : DEFAULT_REAL_WEDDINGS_PAGE_DATA.focus_keywords,
      canonical_url: data.canonical_url || DEFAULT_REAL_WEDDINGS_PAGE_DATA.canonical_url,
      og_title: data.og_title || pageTitle,
      og_description: data.og_description || pageDescription,
      og_image: data.og_image,
      og_type: data.og_type,
      og_url: data.og_url,
      twitter_card_type: data.twitter_card_type,
      twitter_title: data.twitter_title || pageTitle,
      twitter_description: data.twitter_description || pageDescription,
      twitter_image: data.twitter_image,
      twitter_creator: data.twitter_creator,
      sitemap_include: data.sitemap_include,
      custom_schema: data.custom_schema,
      hero: {
        title: heroSettings.title || DEFAULT_REAL_WEDDINGS_PAGE_DATA.hero.title,
        subtitle: heroSettings.subtitle !== undefined ? heroSettings.subtitle : DEFAULT_REAL_WEDDINGS_PAGE_DATA.hero.subtitle,
        cta_btn_text: heroSettings.cta_btn_text || DEFAULT_REAL_WEDDINGS_PAGE_DATA.hero.cta_btn_text,
        cta_btn_link: heroSettings.cta_btn_link !== undefined ? heroSettings.cta_btn_link : "",
      },
      grid: {
        title: gridSettings.title || DEFAULT_REAL_WEDDINGS_PAGE_DATA.grid.title,
        subtitle: gridSettings.subtitle || DEFAULT_REAL_WEDDINGS_PAGE_DATA.grid.subtitle,
        weddings: Array.isArray(gridSettings.weddings) ? gridSettings.weddings : DEFAULT_REAL_WEDDINGS_PAGE_DATA.grid.weddings,
      },
      partners: {
        title: partnersSettings.title || DEFAULT_REAL_WEDDINGS_PAGE_DATA.partners?.title || "Featured In",
        partners: Array.isArray(partnersSettings.partners) ? partnersSettings.partners : DEFAULT_REAL_WEDDINGS_PAGE_DATA.partners?.partners || [],
      },
      faqsSection: {
        title: faqsSettings.title || DEFAULT_REAL_WEDDINGS_PAGE_DATA.faqsSection?.title || "Frequently Asked Questions",
        faqs: Array.isArray(faqsSettings.faqs) ? faqsSettings.faqs : DEFAULT_REAL_WEDDINGS_PAGE_DATA.faqsSection?.faqs || [],
      },
      seoFooter: {
        title: seoFooterSettings.title || DEFAULT_REAL_WEDDINGS_PAGE_DATA.seoFooter?.title || "About Fiestro Events Real Weddings",
        content: seoFooterSettings.content || DEFAULT_REAL_WEDDINGS_PAGE_DATA.seoFooter?.content || "",
      },
    };
  } catch (err) {
    console.warn("[PagesService] Failed to load Real Weddings page data:", err);
    return DEFAULT_REAL_WEDDINGS_PAGE_DATA;
  }
}

/* ==========================================================================
   DESTINATION WEDDING (JAIPUR / CITY) CMS SERVICE
   ========================================================================== */

/* ==========================================================================
   REAL WEDDING DETAIL PAGE CMS SERVICE
   ========================================================================== */

export interface RealWeddingHeroSection {
  title: string;
  subtitle: string;
  hero_image: string;
  is_active?: boolean;
}

export interface RealWeddingCeremonySection {
  title: string;
  subtitle: string;
  image1?: string;
  image2?: string;
  image3?: string;
  image4?: string;
  images?: string[];
  is_active?: boolean;
}

export interface RealWeddingStorySection {
  title?: string;
  content: string;
  is_active?: boolean;
}

export interface RealWeddingFeaturedStoryItem {
  id?: number | string;
  title: string;
  venue?: string;
  location?: string;
  subtitle?: string;
  bannerImage?: string;
  avatarImage?: string;
  banner?: string;
  avatar?: string;
  description: string;
  linkUrl?: string;
  link?: string;
}

export interface RealWeddingFeaturedStoriesSection {
  title: string;
  weddings: RealWeddingFeaturedStoryItem[];
  is_active?: boolean;
}

export interface RealWeddingDetailPageData {
  id?: number;
  title: string;
  slug: string;
  seo_title?: string;
  meta_description?: string;
  focus_keywords?: string[];
  canonical_url?: string;
  og_title?: string;
  og_description?: string;
  og_image?: string;
  og_type?: string;
  og_url?: string;
  twitter_card_type?: string;
  twitter_title?: string;
  twitter_description?: string;
  twitter_image?: string;
  twitter_creator?: string;
  sitemap_include?: boolean;
  custom_schema?: any;
  hero: RealWeddingHeroSection;
  ceremonies: RealWeddingCeremonySection[];
  story: RealWeddingStorySection;
  featuredStories: RealWeddingFeaturedStoriesSection;
}

export const DEFAULT_REAL_WEDDING_DETAIL_DATA: RealWeddingDetailPageData = {
  title: "Manshi & Kushal",
  slug: "manshi-and-kushal",
  seo_title: "Manshi & Kushal Real Wedding | Fairmont, Jaipur | Fiestro Events",
  meta_description:
    "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love.",
  focus_keywords: ["Real Wedding", "Manshi & Kushal", "Jaipur Destination Wedding", "Fairmont Jaipur Wedding"],
  canonical_url: "https://fiestroevents.com/real-weddings/manshi-and-kushal",
  og_title: "Manshi & Kushal Real Wedding | Fiestro Events",
  og_description:
    "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance.",
  og_image: "/img/jodhpur-tab-1.png",
  og_type: "article",
  og_url: "https://fiestroevents.com/real-weddings/manshi-and-kushal",
  hero: {
    title: "Manshi & Kushal",
    subtitle:
      "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
    hero_image: "/img/jodhpur-tab-1.png",
    is_active: true,
  },
  ceremonies: [
    {
      title: "Haldi: An Ode to Nature, Tradition & Celebration",
      subtitle:
        "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
      image1: "/img/wedding-gallery-1.png",
      image2: "/img/fiestro-destination-4.png",
      image3: "/img/beach-img.png",
      image4: "/img/mountains.png",
      is_active: true,
    },
    {
      title: "Sangeet: An Evening in Red",
      subtitle:
        "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
      image1: "/img/wedding-gallery-2.png",
      image2: "/img/fiestro-destination-5.png",
      image3: "/img/by-air.png",
      image4: "/img/by-bus.png",
      is_active: true,
    },
    {
      title: "The Beginning of Forever",
      subtitle:
        "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
      image1: "/img/wedding-gallery-3.png",
      image2: "/img/jaisalmer-killa.png",
      image3: "/img/lal-killa.png",
      image4: "/img/reach-kaisalmer.png",
      is_active: true,
    },
  ],
  story: {
    title: "A Journey of Love & Celebration",
    content:
      "A wedding is one of the most cherished milestones in a couple's life, marking the beginning of a beautiful journey together. Planning a wedding involves countless decisions, from selecting the perfect venue and choosing a memorable theme to coordinating vendors and creating a seamless guest experience. Starting the planning process early allows couples to explore their options, compare services, and make informed choices without unnecessary stress. Whether you're dreaming of a grand royal celebration, a romantic beach ceremony, or an intimate garden wedding, careful preparation ensures every detail comes together beautifully.\n\nThe first step in wedding planning is establishing a realistic budget that covers all major expenses, including the venue, catering, decor, photography, entertainment, attire, transportation, and guest hospitality. Once the budget is finalized, selecting a venue becomes much easier, as it sets the overall atmosphere and influences many other aspects of the celebration. Couples should also choose a wedding theme that reflects their personal style and creates a cohesive visual style through colors, floral arrangements, lighting, and decor elements.\n\nHiring experienced professionals is equally important for creating a stress-free celebration. Wedding planners, photographers, makeup artists, decorators, caterers, and entertainment teams each play a vital role in executing the event run smoothly. Researching vendors, reviewing their portfolios, and reading client testimonials can help couples find reliable partners who understand their vision. Effective communication with every vendor ensures expectations are aligned well before the wedding day arrives.",
    is_active: true,
  },
  featuredStories: {
    title: "Featured Wedding Stories",
    weddings: [
      {
        title: "Vishal & Mini",
        venue: "Fairmont, Jaipur",
        location: "Fairmont, Jaipur",
        subtitle: "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
        avatarImage: "/img/wedding-gallery-1.png",
        bannerImage: "/img/fiestro-destination-3.png",
        description:
          "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
        linkUrl: "/real-weddings/vishal-and-mini",
      },
      {
        title: "Vishal & Mini",
        venue: "Fairmont, Jaipur",
        location: "Fairmont, Jaipur",
        subtitle: "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
        avatarImage: "/img/wedding-gallery-2.png",
        bannerImage: "/img/fiestro-destination-4.png",
        description:
          "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
        linkUrl: "/real-weddings/vishal-and-mini",
      },
      {
        title: "Vishal & Mini",
        venue: "Fairmont, Jaipur",
        location: "Fairmont, Jaipur",
        subtitle: "Royal palaces, rich heritage, and luxury hospitality make Jaipur a dream wedding destination.",
        avatarImage: "/img/wedding-gallery-3.png",
        bannerImage: "/img/fiestro-destination-5.png",
        description:
          "Every wedding tells a unique story, and this celebration was no exception. Surrounded by family, friends, and timeless elegance, the couple exchanged vows in a day that perfectly reflected their love, personalities, and dreams for the future.",
        linkUrl: "/real-weddings/vishal-and-mini",
      },
    ],
    is_active: true,
  },
};

export async function fetchRealWeddingDetailPage(
  slug: string
): Promise<RealWeddingDetailPageData> {
  try {
    const cleanSlug = slug
      ? slug.trim().toLowerCase().replace(/^\/+|\/+$/g, "").replace(/^real-weddings\//, "")
      : "manshi-and-kushal";

    // 1. Try slug directly
    let res = await fetch(`${API_BASE_URL}/pages/slug/${cleanSlug}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    // 2. If not found, try with real-weddings/ prefix
    if (!res.ok) {
      res = await fetch(`${API_BASE_URL}/pages/slug/real-weddings/${cleanSlug}`, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
    }

    if (!res.ok) {
      return {
        ...DEFAULT_REAL_WEDDING_DETAIL_DATA,
        slug: cleanSlug,
      };
    }

    const data = await res.json();
    if (!data) return DEFAULT_REAL_WEDDING_DETAIL_DATA;
    recordPageAccess(data.id);

    const sectionsMap: Record<string, any> = {};

    if (data.sections && typeof data.sections === "object" && !Array.isArray(data.sections)) {
      Object.assign(sectionsMap, data.sections);
    }

    const rawSections =
      data.published_version?.content_json?.sections ||
      data.content_json?.sections ||
      (Array.isArray(data.sections) ? data.sections : []);

    if (Array.isArray(rawSections)) {
      rawSections.forEach((sec: any) => {
        if (!sec) return;
        const key = sec.type || sec.sectionId || sec.section_type;
        if (key && sec.settings) {
          sectionsMap[key] = { ...sectionsMap[key], ...sec.settings };
        }
      });
    }

    const heroSettings = sectionsMap["rw_hero"] || {};
    const storySettings = sectionsMap["rw_story"] || {};
    const featuredStoriesSettings = sectionsMap["rw_featured_stories"] || {};

    // Collect all ceremony sections (e.g., rw_ceremony_1, rw_ceremony_2, rw_ceremony_3, etc.)
    const ceremonyKeys = Object.keys(sectionsMap)
      .filter((k) => k.startsWith("rw_ceremony_"))
      .sort();

    let ceremonies: RealWeddingCeremonySection[] = [];
    if (ceremonyKeys.length > 0) {
      ceremonies = ceremonyKeys
        .map((k) => sectionsMap[k])
        .filter((c: any) => c && c.is_active !== false);
    } else {
      ceremonies = DEFAULT_REAL_WEDDING_DETAIL_DATA.ceremonies;
    }

    return {
      id: data.id,
      title: data.title || DEFAULT_REAL_WEDDING_DETAIL_DATA.title,
      slug: data.slug || cleanSlug,
      seo_title: data.seo_title,
      meta_description: data.meta_description || DEFAULT_REAL_WEDDING_DETAIL_DATA.meta_description,
      focus_keywords: Array.isArray(data.focus_keywords) ? data.focus_keywords : DEFAULT_REAL_WEDDING_DETAIL_DATA.focus_keywords,
      canonical_url: data.canonical_url || `https://fiestroevents.com/real-weddings/${cleanSlug}`,
      og_title: data.og_title,
      og_description: data.og_description,
      og_image: data.og_image || heroSettings.hero_image,
      og_type: data.og_type || "article",
      og_url: data.og_url,
      twitter_card_type: data.twitter_card_type,
      twitter_title: data.twitter_title,
      twitter_description: data.twitter_description,
      twitter_image: data.twitter_image || heroSettings.hero_image,
      twitter_creator: data.twitter_creator,
      sitemap_include: data.sitemap_include,
      custom_schema: data.custom_schema,
      hero: {
        title: heroSettings.title || data.title || DEFAULT_REAL_WEDDING_DETAIL_DATA.hero.title,
        subtitle: heroSettings.subtitle || DEFAULT_REAL_WEDDING_DETAIL_DATA.hero.subtitle,
        hero_image: heroSettings.hero_image || DEFAULT_REAL_WEDDING_DETAIL_DATA.hero.hero_image,
        is_active: heroSettings.is_active !== false,
      },
      ceremonies: ceremonies.length > 0 ? ceremonies : DEFAULT_REAL_WEDDING_DETAIL_DATA.ceremonies,
      story: {
        title: storySettings.title || DEFAULT_REAL_WEDDING_DETAIL_DATA.story.title,
        content: storySettings.content || DEFAULT_REAL_WEDDING_DETAIL_DATA.story.content,
        is_active: storySettings.is_active !== false,
      },
      featuredStories: {
        title: featuredStoriesSettings.title || DEFAULT_REAL_WEDDING_DETAIL_DATA.featuredStories.title,
        weddings: Array.isArray(featuredStoriesSettings.weddings) && featuredStoriesSettings.weddings.length > 0
          ? featuredStoriesSettings.weddings
          : DEFAULT_REAL_WEDDING_DETAIL_DATA.featuredStories.weddings,
        is_active: featuredStoriesSettings.is_active !== false,
      },
    };
  } catch (err) {
    console.warn("[PagesService] Failed to load Real Wedding detail page data:", err);
    return DEFAULT_REAL_WEDDING_DETAIL_DATA;
  }
}

export interface DestinationWeddingPageData {
  id?: number;
  title: string;
  slug: string;
  page_reference_type?: string;
  seo_title?: string;
  meta_description?: string;
  focus_keywords?: string[];
  canonical_url?: string;
  og_title?: string;
  og_description?: string;
  og_image?: string;
  og_type?: string;
  og_url?: string;
  twitter_card_type?: string;
  twitter_title?: string;
  twitter_description?: string;
  twitter_image?: string;
  custom_schema?: any;
  hero: {
    title: string;
    colored_text: string;
    subtitle: string;
    cta_btn_text: string;
    cta_btn_link: string;
    page_reference_type?: string;
    is_active: boolean;
  };
  whyChoose: {
    title: string;
    subtitle: string;
    features: { title: string; description?: string; image?: string }[];
    side_image?: string;
    side_graphic?: string;
    layout_style?: string;
    is_active: boolean;
  };
  howToReach: {
    title: string;
    subtitle: string;
    cards: { type?: string; title: string; subtitle?: string; description?: string; icon?: string; image?: string }[];
    side_image?: string;
    layout_style?: string;
    image_position?: string;
    is_active: boolean;
  };
  venuesCarousel: {
    title: string;
    venues: {
      title: string;
      image?: string;
      rating?: number;
      rooms_count?: string;
      capacity_text?: string;
      linkUrl?: string;
      description?: string;
    }[];
    is_active: boolean;
  };
  decorIdeas: {
    title: string;
    subtitle: string;
    themes: {
      title: string;
      description?: string;
      desc?: string;
      image1?: string;
      image2?: string;
      image3?: string;
      images?: any[];
      image?: string;
      view_all_link?: string;
      viewAllLink?: string;
      pageUrl?: string;
      linkUrl?: string;
      link?: string;
      view_all_text?: string;
      viewAllText?: string;
      [key: string]: any;
    }[];
    images: { image: string; title?: string; description?: string }[];
    view_all_link?: string;
    viewAllLink?: string;
    is_active: boolean;
  };
  weather: {
    title: string;
    seasons: {
      seasonName?: string;
      name?: string;
      season_tab_label?: string;
      title?: string;
      heading_title?: string;
      description?: string;
      desc?: string;
      climate_description?: string;
      tags?: string[];
      badges?: string[];
      highlight_badges?: string | string[];
      feature_tags?: string | string[];
      venues?: {
        name?: string;
        title?: string;
        image?: string;
        img?: string;
        cover_image?: string;
        rating?: number;
        rooms_count?: string;
        rooms?: string;
        capacity_text?: string;
        capacity?: string;
        linkUrl?: string;
        link?: string;
        description?: string;
        desc?: string;
        [key: string]: any;
      }[];
      suggested_venues?: any[];
      [key: string]: any;
    }[];
    is_active: boolean;
  };
  suggestedVenues: {
    title: string;
    venues: any[];
    is_active: boolean;
  };
  shopping: {
    title: string;
    subtitle: string;
    items: {
      title: string;
      locationTag?: string;
      location?: string;
      image?: string;
      img?: string;
      linkUrl?: string;
    }[];
    is_active: boolean;
  };
  typesOfWedding: {
    title: string;
    subtitle: string;
    wedding_types: any[];
    is_active: boolean;
  };
  placesToVisit: {
    title: string;
    places: {
      title: string;
      description?: string;
      desc?: string;
      image?: string;
      img?: string;
      linkUrl?: string;
    }[];
    is_active: boolean;
  };
  whyChooseFiestro: {
    title: string;
    subtitle: string;
    features: {
      title: string;
      description?: string;
      desc?: string;
      image?: string;
    }[];
    is_active: boolean;
  };
  faqs: {
    title: string;
    faqs: { question: string; answer: string }[];
    is_active: boolean;
  };
  reviews?: {
    title: string;
    reviews: {
      title?: string;
      name?: string;
      subtitle?: string;
      rating?: number;
      description?: string;
      text?: string;
      image?: string;
      avatar?: string;
    }[];
    is_active: boolean;
  };
  subDestinationsTabs?: {
    title: string;
    subtitle: string;
    tabs: any[];
    is_active: boolean;
  };
  travelGuide?: {
    title: string;
    subtitle: string;
    guide_title?: string;
    guide_description?: string;
    badge_image?: string;
    badge_position?: string;
    is_active: boolean;
  };
  seoFooter: {
    title: string;
    content: string;
    is_active: boolean;
  };
}

export const DEFAULT_DESTINATION_JAIPUR_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding Planner in Jaipur",
  slug: "destination-wedding-planner-in-jaipur",
  seo_title: "Destination Wedding Planner in Jaipur",
  meta_description: "Destination Wedding Planner in Jaipur",
  focus_keywords: ["jaipur"],
  canonical_url: "destination-wedding-planner-in-jaipur",
  og_title: "Destination Wedding Planner in Jaipur",
  og_description: "Destination Wedding Planner in Jaipur",
  hero: {
    title: "Destination Wedding Planner in Jaipur",
    colored_text: "Jaipur",
    subtitle: "Plan a royal destination wedding in Jaipur with Fiestro Events. From heritage palaces and luxury resorts to complete wedding planning, décor, hospitality, and entertainment, we create unforgettable celebrations in the Pink City.",
    cta_btn_text: "Plan My Wedding",
    cta_btn_link: "#",
    is_active: true,
  },
  whyChoose: {
    title: "Why Choose Jaipur for a Destination Wedding?",
    subtitle: "Known as the Pink City, Jaipur is one of India's most sought-after wedding destinations. With majestic palaces, luxury hotels, vibrant culture, and excellent connectivity, Jaipur offers the perfect blend of royal charm and modern hospitality for unforgettable wedding celebrations.",
    features: [
      { title: "Royal Palace Weddings", image: "/img/delhi-gate.png" },
      { title: "Luxury Heritage Hotels", image: "/img/delhi-gate.png" },
      { title: "Rich Rajasthani Culture", image: "/img/delhi-gate.png" },
      { title: "Easy Airport Connectivity", image: "/img/delhi-gate.png" },
    ],
    side_image: "/img/hawa-mahal.svg",
    is_active: true,
  },
  howToReach: {
    title: "How to Reach Jaipur for Your Wedding",
    subtitle: "One of the biggest advantages of planning a destination wedding in Jaipur is its excellent connectivity. The city is easily accessible by air, rail, and road, allowing guests from across India and abroad to travel comfortably.",
    cards: [
      {
        icon: "bi-airplane",
        title: "By Air - Fast & Convenient Travel",
        subtitle: "Direct Flights",
        description: "Jaipur International Airport connects the city with major destinations including Delhi, Mumbai, Bengaluru, Hyderabad, Kolkata, and Chennai. Multiple daily flights operated by leading airlines make air travel the most convenient option for wedding guests, especially those traveling from distant cities.",
      },
      {
        icon: "bi-train-front",
        title: "By Train - Scenic & Smooth Rail Network",
        subtitle: "Superfast Express Trains",
        description: "Jaipur Junction is a major railway hub with frequent Vande Bharat, Shatabdi, and Superfast express trains connecting comfortably across India.",
      },
      {
        icon: "bi-bus-front",
        title: "By Road - Smooth Expressways & Luxury Coaches",
        subtitle: "Delhi-Mumbai Expressway",
        description: "Well-connected via state-of-the-art national expressways, private chauffeured luxury cabs, and sleeper buses make road journeys enjoyable.",
      },
    ],
    side_image: "/img/lal-killa.png",
    is_active: true,
  },
  venuesCarousel: {
    title: "Best Wedding Venues in Jaipur",
    venues: [
      {
        image: "/img/fiestro-destination-5.png",
        title: "Rambagh Palace, Jaipur",
        rating: 4.9,
        linkUrl: "/venues/rambagh-palace-jaipur",
        rooms_count: "100+",
        capacity_text: "2500",
      },
      {
        image: "/img/delhi-gate.png",
        title: "Jai Mahal Palace, Jaipur",
        rating: 4.8,
        linkUrl: "/venues/jai-mahal-palace-jaipur",
        rooms_count: "100+",
        capacity_text: "2500",
      },
      {
        image: "/img/jaisalmer-killa.png",
        title: "Fairmont, Jaipur",
        rating: 4.8,
        linkUrl: "/venues/fairmont-jaipur",
        rooms_count: "240+",
        capacity_text: "2000",
      },
      {
        image: "/img/wedding-gallery-1.png",
        title: "The Oberoi Rajvilas, Jaipur",
        rating: 4.9,
        linkUrl: "/venues/the-oberoi-rajvilas-jaipur",
        rooms_count: "70+",
        capacity_text: "1500",
      },
    ],
    is_active: true,
  },
  decorIdeas: {
    title: "Royal Wedding Décor Ideas in Jaipur",
    subtitle: "Jaipur provides the perfect canvas for extraordinary wedding décor. From regal palace settings and grand floral installations to contemporary luxury designs, every celebration can be tailored to reflect your unique style.",
    themes: [
      {
        title: "Royal Palace Theme",
        description: "Inspired by Jaipur's majestic forts and palaces, this décor style features grand chandeliers, golden accents, candlelit pathways, ornate seating, and luxurious drapery. Perfect for couples dreaming of a royal wedding surrounded by timeless grandeur and heritage charm.",
      },
      {
        title: "Floral Luxury Theme",
        description: "Cascading floral mandaps, fragrant rose chandeliers, suspended carnations, and vibrant pastel botanical installations creating an enchanting garden atmosphere.",
      },
      {
        title: "Traditional Rajasthani Theme",
        description: "Authentic marigold setups, block-print royal canopies, brass lanterns, mirror work cushions, and traditional jharokha backdrops.",
      },
      {
        title: "Modern Luxury Theme",
        description: "Sleek geometric backdrops, crystal mirror walkways, contemporary LED ambient mood lighting, and minimalist luxury aesthetics.",
      },
    ],
    images: [
      { image: "/img/wedding-gallery-1.png", title: "Bridal Portrait" },
      { image: "/img/wedding-gallery-2.png", title: "Haldi & Pre-wedding" },
      { image: "/img/wedding-gallery-3.png", title: "Couple Reception" },
    ],
    view_all_link: "/services",
    is_active: true,
  },
  weather: {
    title: "Weather in Jaipur for Weddings",
    seasons: [
      {
        tags: ["Perfect Weather", "Outdoor Function", "Palace Wedding", "Sunset Photography"],
        title: "Winter Wedding Season",
        seasonName: "Winter Season",
        description: "Winter is the most popular season for destination weddings in Jaipur. Pleasant temperatures, clear skies, and comfortable evenings create the perfect setting for outdoor ceremonies, palace weddings, and grand receptions. The season also offers ideal conditions for wedding photography, guest experiences, and multi-day celebrations.",
      },
      {
        tags: ["Floral Bloom", "Pleasant Evenings", "Day Weddings", "Comfortable Climate"],
        title: "Spring Wedding Season",
        seasonName: "Spring Season",
        description: "Spring brings blooming floral gardens, moderate sunny days, and breezy romantic evenings perfect for courtyard pheras and pool parties.",
      },
      {
        tags: ["Scenic Aravalli Hills", "Lush Gardens", "Cozy Ambience", "Value Season"],
        title: "Monsoon Wedding Season",
        seasonName: "Monsoon Season",
        description: "Lush greenery transforms the surrounding Aravalli hills, creating breathtaking dramatic backdrops for intimate indoor palace weddings.",
      },
      {
        tags: ["AC Ballrooms", "Night Sangeet", "Luxury Staycations", "Cost-Effective"],
        title: "Summer Wedding Season",
        seasonName: "Summer Season",
        description: "Ideal for indoor air-conditioned palatial ballrooms, night-time star-lit celebrations, and luxurious resort staycations.",
      },
    ],
    is_active: true,
  },
  suggestedVenues: {
    title: "Suggested Venues",
    venues: [],
    is_active: true,
  },
  shopping: {
    title: "Wedding Shopping in Jaipur",
    subtitle: "From bridal jewellery and designer lehengas to handcrafted wedding favors, Jaipur offers endless shopping opportunities for couples and guests.",
    items: [
      { image: "/img/wedding-gallery-1.png", title: "Jewelry Shopping", locationTag: "Johari Bazaar" },
      { image: "/img/wedding-gallery-2.png", title: "Wedding Accessories", locationTag: "Bapu Bazaar" },
      { image: "/img/wedding-gallery-3.png", title: "Traditional Items", locationTag: "Tripolia Bazaar" },
      { image: "/img/wedding-gallery-2.png", title: "Footwear & Gifts", locationTag: "Nehru Bazaar" },
    ],
    is_active: true,
  },
  typesOfWedding: {
    title: "Types Of Wedding",
    subtitle: "Discover different types of weddings across India and worldwide, including destination weddings, palace weddings, beach weddings, mountain weddings, heritage weddings, and intimate celebrations tailored to every couple's dream.",
    wedding_types: [],
    is_active: true,
  },
  placesToVisit: {
    title: "Places to Visit in Jaipur During Your Wedding",
    places: [
      {
        image: "/img/wedding-gallery-1.png",
        title: "Nahargarh Fort",
        description: "Perched high on the Aravalli hills, Nahargarh Fort offers sweeping sunset views of the entire Pink City skyline.",
      },
      {
        image: "/img/wedding-gallery-2.png",
        title: "Amber Fort",
        description: "Experience the grandeur of Rajasthan at Amber Fort, known for its majestic architecture, royal courtyards, and stunning hilltop views. A must-visit landmark for guests exploring Jaipur's rich heritage.",
      },
      {
        image: "/img/wedding-gallery-3.png",
        title: "Jal Mahal",
        description: "Floating gracefully on the tranquil waters of Man Sagar Lake, Jal Mahal is an architectural marvel surrounded by serene hills.",
      },
    ],
    is_active: true,
  },
  whyChooseFiestro: {
    title: "Why Choose Fiestro for Your Wedding Planning?",
    subtitle: "Planning a destination wedding requires expertise, creativity, and flawless execution. At Fiestro Events, we specialize in creating unforgettable wedding experiences at India's most stunning destinations. From royal palaces and luxury resorts to beachfront venues and mountain retreats, our team handles every detail with precision and care.",
    features: [
      {
        title: "End-to-End Wedding Planning",
        description: "From venue selection and guest management to décor, entertainment, hospitality, and logistics, we manage every aspect of your wedding journey, ensuring a seamless celebration.",
      },
      {
        title: "Venue Selection & Booking",
        description: "Helping you discover and secure the perfect royal palace, luxury heritage resort, or grand banquet hall in Jaipur tailored to your style and guest list.",
      },
      {
        title: "Customized Decor & Design",
        description: "Transforming venues with extraordinary floral setups, royal palace themes, intricate drapery, and contemporary aesthetic lighting for magical celebrations.",
      },
      {
        title: "Guest Hospitality & Logistics",
        description: "Managing airport transfers, hotel check-ins, welcome hampers, and personalized guest assistance to ensure your guests experience royal warmth.",
      },
      {
        title: "Entertainment & Artist Management",
        description: "Curating top folk performers, celebrity artists, DJs, live bands, and traditional Rajasthani cultural troupes to keep your celebrations vibrant.",
      },
      {
        title: "Food & Catering Management",
        description: "Crafting bespoke royal dining menus featuring authentic Rajasthani delicacies, gourmet international cuisines, and exquisite live food counters.",
      },
    ],
    is_active: true,
  },
  faqs: {
    title: "Frequently Asked Questions",
    faqs: [
      {
        question: "What does an event planner do?",
        answer: "An event planner manages every aspect of an event, including venue selection, décor, catering, entertainment, guest management, logistics, and on-site coordination to ensure a seamless experience.",
      },
      {
        question: "Do you plan destination weddings outside Rajasthan?",
        answer: "Yes! While we specialize in Rajasthan destinations like Jaipur, Udaipur, and Jodhpur, we also organize destination weddings across Goa, Kerala, Delhi NCR, Mussoorie, Jim Corbett, and international destinations like UAE, Thailand, Vietnam, and Indonesia.",
      },
      {
        question: "What services are included in wedding planning?",
        answer: "Our services include venue selection, customized themes and decor, catering curation, photography & cinematography, guest hospitality & logistics, entertainment & celebrity management, and complete day-of wedding coordination.",
      },
      {
        question: "Can you work within our specific budget?",
        answer: "Absolutely. We tailor every wedding package to align with your vision and budget, offering cost optimization without compromising on quality or elegance.",
      },
      {
        question: "How far in advance should we hire an event planner?",
        answer: "We recommend booking 6 to 12 months in advance, especially for peak wedding seasons and royal heritage venues, to ensure venue availability and seamless planning.",
      },
      {
        question: "How do we get started with Fiestro Events?",
        answer: "Simply reach out via our contact form, WhatsApp, or phone. Our team will schedule an initial consultation to understand your requirements, vision, guest count, and preferred dates.",
      },
    ],
    is_active: true,
  },
  reviews: {
    title: "Reviews That Speak Our Work",
    reviews: [
      {
        image: "/img/fiestro-destination-5.png",
        title: "Rohit & Bhavya",
        rating: 4,
        subtitle: "Destination Wedding · Jaipur",
        description:
          "From our very first meeting to the final farewell, everything was handled flawlessly. The team understood our vision perfectly and made every ceremony feel magical. We actually got to enjoy our own wedding without worrying about a single detail.",
      },
      {
        image: "/img/delhi-gate.png",
        title: "Aman & Sneha",
        rating: 4,
        subtitle: "Destination Wedding · Udaipur",
        description:
          "From our very first meeting to the final farewell, everything was handled flawlessly. The team understood our vision perfectly and made every ceremony feel magical. We actually got to enjoy our own wedding without worrying about a single detail.",
      },
      {
        image: "/img/jaisalmer-killa.png",
        title: "Karan & Pooja",
        rating: 4,
        subtitle: "Destination Wedding · Jaisalmer",
        description:
          "From our very first meeting to the final farewell, everything was handled flawlessly. The team understood our vision perfectly and made every ceremony feel magical. We actually got to enjoy our own wedding without worrying about a single detail.",
      },
    ],
    is_active: true,
  },
  seoFooter: {
    title: "About Fiestro Events Destination Wedding Planning",
    content: "At Fiestro Events, we understand that a wedding is more than just a ceremony—it is a once-in-a-lifetime celebration filled with emotions, traditions, and unforgettable memories. As one of India's trusted destination wedding planners, we specialize in designing and executing extraordinary weddings that reflect your personality, style, and vision. Whether you dream of a royal palace wedding in Rajasthan, a serene beach wedding in Goa, a luxurious resort celebration in Kerala, or an elegant international destination wedding, our team is dedicated to turning your dream into reality.\n\nWith years of experience in wedding planning and event management, Fiestro Events offers comprehensive solutions that cover every aspect of your celebration. From venue selection and wedding theme conceptualization to décor design, hospitality management, entertainment, catering coordination, logistics, and guest experiences, we ensure every detail is handled with precision and professionalism. Our goal is to create a seamless planning journey, allowing you to enjoy every moment without the stress of managing countless arrangements.\n\nWhat sets Fiestro Events apart is our commitment to personalization. We believe that no two weddings should be the same. Every couple has a unique story, and we strive to bring that story to life through thoughtfully curated experiences, customized décor concepts, cultural elements, and memorable celebrations. Whether you are planning an intimate wedding with close family or a grand multi-day destination wedding with hundreds of guests, we tailor every detail to match your expectations and budget.\n\nOur extensive network of luxury hotels, heritage palaces, beach resorts, decorators, entertainers, photographers, and hospitality partners enables us to deliver exceptional experiences across some of the most sought-after wedding destinations. From welcome celebrations and pre-wedding functions to the wedding ceremony and reception, we ensure flawless execution at every stage.\n\nAt Fiestro Events, we don't just plan weddings—we create experiences that leave lasting impressions on couples, families, and guests alike. With creativity, dedication, and meticulous attention to detail, we transform beautiful destinations into magical wedding celebrations. Whether you are looking for a luxury destination wedding, a royal wedding, a beach wedding, or a customized themed celebration, our team is here to make your special day truly extraordinary and unforgettable.",
    is_active: true,
  },
};

export const DEFAULT_DESTINATION_UAE_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding in UAE",
  slug: "destination-wedding-in-uae",
  seo_title: "Destination Wedding in UAE | Luxury Wedding Planner | Fiestro Events",
  meta_description: "Plan your luxury destination wedding in UAE with Fiestro Events. 5-star venues, beachfront resorts, desert mandaps, and world-class wedding planning in Dubai & Abu Dhabi.",
  focus_keywords: ["uae", "dubai", "abu dhabi", "destination wedding"],
  canonical_url: "https://fiestroevents.com/destination-wedding-in-uae",
  og_title: "Destination Wedding in UAE | Fiestro Events",
  og_description: "Plan your luxury destination wedding in UAE with Fiestro Events.",
  hero: {
    title: "Destination Wedding in UAE",
    colored_text: "UAE",
    subtitle: "Discover luxury wedding venues, expert planning, décor, hospitality, and entertainment in Dubai, Abu Dhabi, and across the UAE.",
    cta_btn_text: "Plan My Wedding",
    cta_btn_link: "#",
    is_active: true,
  },
  whyChoose: {
    title: "Why Choose UAE for Your Destination Wedding?",
    subtitle: "Known for its ultra-luxury beachfront resorts, futuristic skylines, opulent royal palaces, and warm Arabian hospitality, UAE provides an extraordinary backdrop for a magical and unforgettable destination wedding.",
    features: [
      { title: "Ultra-Luxury 5-Star Resorts & Palaces", description: "Home to world-famous iconic venues like Atlantis The Palm, Emirates Palace, and Ritz-Carlton.", image: "/img/burj-al-arab-tab.png" },
      { title: "Iconic Beachfront & Skyline Backdrops", description: "Breathtaking wedding venues along the pristine Arabian Gulf shores paired with futuristic skylines.", image: "/img/burj-al-arab-tab.png" },
      { title: "Royal Arabian Desert Dune Ceremonies", description: "Magical golden desert wedding mandaps, starlit sangeet galas, and authentic Bedouin-style luxury.", image: "/img/burj-al-arab-tab.png" },
    ],
    side_image: "/img/burj-al-arab-tab.png",
    is_active: true,
  },
  subDestinationsTabs: {
    title: "Discover the Perfect Wedding Destination In UAE",
    subtitle: "Explore world-renowned destinations offering unmatched luxury, iconic skylines, and pristine shorelines for your royal destination wedding.",
    tabs: [
      {
        id: "dubai",
        name: "Dubai",
        tabName: "Dubai",
        title: "Why Choose Dubai?",
        description: "Dubai is one of the world's most prestigious destination wedding locations, renowned for its unmatched luxury, iconic skyline, and exceptional hospitality.",
        image: "/img/dubai-tab-1.png",
      },
      {
        id: "abu-dhabi",
        name: "Abu Dhabi",
        tabName: "Abu Dhabi",
        title: "Why Choose Abu Dhabi?",
        description: "Abu Dhabi combines cultural richness with lavish modern resorts, offering private island venues, grand ballrooms, and serene desert palaces.",
        image: "/img/fiestro-destination-3.png",
      },
      {
        id: "ras-al-khaimah",
        name: "Ras Al Khaimah",
        tabName: "Ras Al Khaimah",
        title: "Why Choose Ras Al Khaimah?",
        description: "Ras Al Khaimah offers picturesque coastal views, pristine beachfront luxury, and dramatic mountain backdrops perfect for romantic weddings.",
        image: "/img/goa-beach-landscape.png",
      },
    ],
    is_active: true,
  },
  travelGuide: {
    title: "Getting to the United Arab Emirates",
    subtitle: "Traveling to the United Arab Emirates is simple and convenient, thanks to its world-class aviation network and modern infrastructure.",
    guide_title: "Travel Guide to UAE",
    guide_description: "Dubai is one of the world's most prestigious destination wedding locations, renowned for its unmatched luxury, iconic skyline, and exceptional hospitality. With year-round sunshine, world-class hotels, seamless international connectivity, and premium wedding services, couples and guests enjoy a flawless celebration from start to finish.",
    badge_image: "/img/travel-guide-uae.png",
    badge_position: "right",
    is_active: true,
  },
  howToReach: {
    title: "How to Reach UAE for Your Wedding",
    subtitle: "UAE is globally connected through world-leading airlines and state-of-the-art international airports.",
    cards: [
      {
        type: "air",
        icon: "bi-airplane",
        image: "/img/by-air.png",
        title: "By Air – Global Non-Stop Connectivity",
        subtitle: "Direct Flights",
        description: "Dubai International Airport (DXB) and Abu Dhabi (AUH) are global aviation centers connected with non-stop flights from Delhi, Mumbai, Bengaluru, London, New York, and major worldwide destinations.",
      },
      {
        type: "road",
        icon: "bi-car-front",
        image: "/img/by-train.png",
        title: "Luxury Chauffeur & Private Transfers",
        subtitle: "VIP Fleet",
        description: "We arrange premium luxury private cars, VIP coach fleets, and private airport greeters to ensure seamless guest arrivals from the airport directly to your venue.",
      },
      {
        type: "transit",
        icon: "bi-bus-front",
        image: "/img/by-bus.png",
        title: "Metro & High-Speed Transit",
        subtitle: "Express Mobility",
        description: "State-of-the-art metro systems and rapid highway networks provide fast, air-conditioned inter-city travel between all prime celebration locations.",
      },
    ],
    side_image: "/img/fiestro-destination-5.png",
    is_active: true,
  },
  venuesCarousel: {
    title: "Best Wedding Venues in UAE",
    venues: [
      {
        image: "/img/fiestro-destination-5.png",
        title: "Atlantis The Palm, Dubai",
        rating: 4.9,
        linkUrl: "/venues",
        rooms_count: "150+",
        capacity_text: "2000",
      },
      {
        image: "/img/dubai-tab-1.png",
        title: "Emirates Palace Mandarin Oriental, Abu Dhabi",
        rating: 5.0,
        linkUrl: "/venues",
        rooms_count: "300+",
        capacity_text: "2500",
      },
      {
        image: "/img/fiestro-destination-4.png",
        title: "The Ritz-Carlton, Dubai",
        rating: 4.8,
        linkUrl: "/venues",
        rooms_count: "200+",
        capacity_text: "1500",
      },
      {
        image: "/img/wedding-gallery-2.png",
        title: "Waldorf Astoria Ras Al Khaimah",
        rating: 4.8,
        linkUrl: "/venues",
        rooms_count: "150+",
        capacity_text: "1200",
      },
    ],
    is_active: true,
  },
  decorIdeas: {
    title: "Royal Wedding Décor Ideas in UAE",
    subtitle: "Exquisite Arabian glam, floral arches, and modern luxury mandaps.",
    themes: [],
    images: [],
    is_active: true,
  },
  weather: {
    title: "Weather in UAE for Weddings",
    seasons: [
      {
        name: "Winter (Nov - Mar)",
        seasonName: "Winter (Nov - Mar)",
        description: "Peak wedding season with pleasant sunshine and cool evenings, ideal for outdoor beach and desert celebrations.",
        tags: ["Peak Season", "Pleasant Weather", "Outdoor Events"],
      },
      {
        name: "Summer (Apr - Oct)",
        seasonName: "Summer (Apr - Oct)",
        description: "Best for indoor royal ballrooms and climate-controlled luxury banquet ceremonies.",
        tags: ["Indoor Weddings", "Luxury Ballrooms"],
      },
    ],
    is_active: true,
  },
  suggestedVenues: {
    title: "Suggested Venues",
    venues: [
      {
        image: "/img/fiestro-destination-5.png",
        title: "Atlantis The Palm, Dubai",
        rating: 4.9,
        rooms_count: "150+",
        capacity_text: "2000",
        linkUrl: "/venues",
      },
      {
        image: "/img/dubai-tab-1.png",
        title: "Emirates Palace, Abu Dhabi",
        rating: 5.0,
        rooms_count: "300+",
        capacity_text: "2500",
        linkUrl: "/venues",
      },
    ],
    is_active: true,
  },
  shopping: {
    title: "Wedding Shopping in UAE",
    subtitle: "Explore gold souks, luxury designer fashion, and bridal accessories.",
    items: [],
    is_active: true,
  },
  typesOfWedding: {
    title: "Types Of Wedding We Plan in UAE",
    subtitle: "From lavish palace receptions to beachfront nuptials and romantic desert dune ceremonies.",
    wedding_types: [],
    is_active: true,
  },
  placesToVisit: {
    title: "Places to Visit in UAE During Your Wedding",
    places: [
      {
        title: "Burj Khalifa & Downtown",
        desc: "Marvel at the world's tallest skyscraper, spectacular Dubai Fountain displays, and glamorous nightlife perfect for wedding guest outings and photoshoots.",
        img: "/img/dubai-tab-1.png",
      },
      {
        title: "Sheikh Zayed Grand Mosque",
        desc: "One of the world's largest and most majestic mosques featuring 82 white marble domes, 24-carat gold chandeliers, and stunning reflective pools in Abu Dhabi.",
        img: "/img/fiestro-destination-3.png",
      },
      {
        title: "Palm Jumeirah & The Pointe",
        desc: "Iconic tree-shaped archipelago boasting luxury beach clubs, world-class waterfront restaurants, and breathtaking sunset panoramas.",
        img: "/img/fiestro-destination-5.png",
      },
    ],
    is_active: true,
  },
  whyChooseFiestro: {
    title: "Why Choose Fiestro for Your UAE Wedding Planning?",
    subtitle: "Planning an international destination wedding in the UAE requires flawless logistics, elite venue connections, and creative perfection.",
    features: [
      {
        title: "End-to-End International Planning",
        desc: "From destination selection and venue booking to guest flight concierge, luxury transfers, visas, and multi-day hospitality.",
      },
      {
        title: "Exclusive Venue Partnerships",
        desc: "Privileged access and negotiated rates at iconic UAE 5-star properties, private islands, and luxury desert resorts.",
      },
      {
        title: "Bespoke Royal Décor & Production",
        desc: "State-of-the-art stage engineering, floral artistry, customized mandaps, and cutting-edge lighting.",
      },
      {
        title: "VIP Hospitality & Guest Logistics",
        desc: "Dedicated hospitality desks, customized welcome hampers, airport fast-track service, and seamless transport.",
      },
    ],
    is_active: true,
  },
  faqs: {
    title: "Frequently Asked Questions",
    faqs: [
      {
        question: "Why is UAE a top destination for luxury weddings?",
        answer: "UAE offers unmatched 5-star luxury venues, world-class connectivity from India and globally, visa ease, and lavish hospitality options.",
      },
      {
        question: "What is the best time of year to host a wedding in the UAE?",
        answer: "November to March is the ideal wedding season with pleasant daytime temperatures and breezy evenings perfect for outdoor celebrations.",
      },
      {
        question: "Can Fiestro Events manage guest visas and airport transfers in the UAE?",
        answer: "Yes, our dedicated international hospitality team manages fast-track e-visas, airport greetings, luxury coach transfers, and hotel check-ins.",
      },
    ],
    is_active: true,
  },
  reviews: {
    title: "Reviews That Speak Our Work",
    reviews: [
      {
        name: "Rahul & Sneha",
        subtitle: "Destination Wedding in Dubai",
        text: "Our 3-day wedding celebration at Atlantis The Palm was pure magic. Fiestro Events took care of every single detail with perfection!",
        rating: 5,
        avatar: "/img/fiestro-destination-5.png",
      },
      {
        name: "Aman & Pooja",
        subtitle: "Destination Wedding in Abu Dhabi",
        text: "From our desert sangeet to the grand palace reception, Fiestro Events delivered a 7-star royal experience for all our guests.",
        rating: 5,
        avatar: "/img/fiestro-destination-4.png",
      },
    ],
    is_active: true,
  },
  seoFooter: {
    title: "About Fiestro Events UAE Destination Wedding Planning",
    content: "At Fiestro Events, we understand that an international destination wedding is a once-in-a-lifetime journey. As leading destination wedding planners, we specialize in curating ultra-luxury weddings across Dubai, Abu Dhabi, Ras Al Khaimah, and throughout the UAE.",
    is_active: true,
  },
};

export const DEFAULT_DESTINATION_CORBETT_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding Planner in Jim Corbett",
  slug: "destination-wedding-planner-in-jim-corbett",
  seo_title: "Destination Wedding Planner in Jim Corbett | Luxury Wedding Planners | Fiestro Events",
  meta_description: "Plan your royal destination wedding in Jim Corbett with Fiestro Events. Riverside resorts, jungle mandaps, and luxury wedding planning in Uttarakhand.",
  focus_keywords: ["jim corbett", "destination wedding in jim corbett", "wedding planner in jim corbett"],
  canonical_url: "https://fiestroevents.com/destination-wedding-planner-in-jim-corbett",
  hero: {
    title: "Destination Wedding Planner in Jim Corbett",
    colored_text: "Jim Corbett",
    subtitle: "Plan an enchanting destination wedding in Jim Corbett with Fiestro Events. Surrounded by the serene Himalayan foothills, lush riverbanks, and ultra-luxury wildlife resorts.",
    cta_btn_text: "Plan My Wedding",
    cta_btn_link: "#",
    is_active: true,
  },
  whyChoose: {
    title: "Why Choose Jim Corbett for a Destination Wedding?",
    subtitle: "Nestled amidst the Himalayan foothills and surrounded by lush forests, Jim Corbett offers a unique blend of natural beauty, luxury resorts, and serene landscapes. Whether you envision a riverside ceremony, an intimate forest wedding, or a grand resort celebration, Jim Corbett creates unforgettable wedding experiences away from the city's hustle.",
    features: [
      {
        title: "Luxury Jungle Resorts",
        description: "From premium wildlife resorts to elegant nature retreats, Jim Corbett features exceptional venues that blend modern luxury with the tranquility of the wilderness, making them perfect for intimate weddings and grand multi-day celebrations.",
      },
      {
        title: "Scenic Riverside Mandaps",
        description: "Exchange vows along the banks of the Kosi River with misty mountain backdrops and ambient forest sounds for an unforgettable wedding ceremony.",
      },
      {
        title: "Easy Delhi NCR Access",
        description: "Conveniently accessible for guests traveling from Delhi NCR, Jaipur, and northern cities, providing seamless transportation and guest management.",
      },
      {
        title: "Bespoke Wilderness Experiences",
        description: "Jungle safari adventures, bonfire musical nights, and eco-friendly wedding setups designed to create unforgettable memories for you and your guests.",
      },
    ],
    is_active: true,
  },
  howToReach: {
    title: "How to Reach Jim Corbett for Your Wedding",
    subtitle: "One of the biggest advantages of planning a destination wedding in Jim Corbett is its excellent connectivity from Delhi NCR and major cities.",
    cards: [
      {
        type: "air",
        icon: "bi-airplane",
        title: "By Air - Fast & Convenient Travel",
        subtitle: "Direct Flights",
        description: "Pantnagar Airport (PGH) is located ~80 km away, and Indira Gandhi International Airport (DEL) in New Delhi connects globally with smooth highway drives.",
        image: "/img/by-air.png",
      },
      {
        type: "train",
        icon: "bi-train-front",
        title: "By Train - Direct Superfast Express",
        subtitle: "Ramnagar Railway Station",
        description: "Ramnagar (RMR) railway station has direct trains like Ranikhet Express and Corbett Park Link connecting Delhi and northern hubs.",
        image: "/img/by-train.png",
      },
      {
        type: "road",
        icon: "bi-bus-front",
        title: "By Road - Smooth Expressways & Luxury Coaches",
        subtitle: "Delhi-Corbett Highway",
        description: "A pleasant 4 to 5 hour drive from Delhi NCR via NH9 with well-maintained highways, luxury private cabs, and Volvo coaches.",
        image: "/img/by-bus.png",
      },
    ],
    side_image: "/img/by-air.png",
    is_active: true,
  },
  venuesCarousel: {
    title: "Best Wedding Venues in Jim Corbett",
    venues: [
      {
        image: "/img/fiestro-destination-5.png",
        title: "Taj Corbett Resort & Spa",
        rating: 4.9,
        linkUrl: "/venues",
        rooms_count: "60+",
        capacity_text: "800",
      },
      {
        image: "/img/fiestro-destination-4.png",
        title: "The Riverview Retreat, Corbett",
        rating: 4.8,
        linkUrl: "/venues",
        rooms_count: "90+",
        capacity_text: "1000",
      },
      {
        image: "/img/fiestro-destination-3.png",
        title: "Namah Resort Jim Corbett",
        rating: 4.8,
        linkUrl: "/venues",
        rooms_count: "50+",
        capacity_text: "600",
      },
      {
        image: "/img/wedding-gallery-2.png",
        title: "Aahana The Corbett Wilderness",
        rating: 4.9,
        linkUrl: "/venues",
        rooms_count: "48+",
        capacity_text: "500",
      },
    ],
    is_active: true,
  },
  decorIdeas: {
    title: "Royal Wedding Décor Ideas in Jim Corbett",
    subtitle: "From rustic boho forest mandaps and fairy-light canopies to luxury riverside setups.",
    themes: [],
    images: [],
    is_active: true,
  },
  weather: {
    title: "Weather in Jim Corbett for Weddings",
    seasons: [
      {
        seasonName: "Autumn & Winter (Oct - Feb)",
        title: "Peak Wedding Season",
        description: "Crisp mountain air, cozy bonfire evenings, and sunny daytime ceremonies perfect for riverside nuptials.",
        tags: ["Peak Season", "Pleasant Days", "Bonfire Nights"],
      },
      {
        seasonName: "Spring (Mar - Apr)",
        title: "Blooming Forest Season",
        description: "Lush green foliage and pleasant weather ideal for outdoor lawn celebrations.",
        tags: ["Floral Vibe", "Great Climate"],
      },
      {
        seasonName: "Summer & Monsoon (May - Sep)",
        title: "Intimate Resort Season",
        description: "Serene mist-covered hills and special luxury resort availability.",
        tags: ["Indoor Luxury", "Scenic Hills"],
      },
    ],
    is_active: true,
  },
  suggestedVenues: {
    title: "Suggested Venues",
    venues: [],
    is_active: false,
  },
  shopping: {
    title: "Wedding Shopping & Local Favors in Corbett",
    subtitle: "Handcrafted wooden souvenirs, organic Himalayan honey, herbal teas, and regional artisanal wedding favors.",
    items: [],
    is_active: true,
  },
  typesOfWedding: {
    title: "Types Of Wedding We Plan in Jim Corbett",
    subtitle: "From riverside nuptials and luxury forest resorts to intimate mountain celebrations.",
    wedding_types: [],
    is_active: true,
  },
  placesToVisit: {
    title: "Places to Visit in Jim Corbett During Your Wedding",
    places: [
      {
        title: "Jim Corbett National Park Safari",
        desc: "Embark on an exhilarating open jeep safari in Dhikala, Bijrani, or Jhirna zones to spot Bengal tigers, wild elephants, and exotic wildlife.",
        img: "/img/fiestro-destination-3.png",
      },
      {
        title: "Garjiya Devi Temple",
        desc: "A sacred hilltop temple perched on a massive rock amidst the Kosi River, offering panoramic river views and divine blessings for newlywed couples.",
        img: "/img/fiestro-destination-4.png",
      },
      {
        title: "Corbett Falls & Sitabani",
        desc: "A scenic 20-meter cascade surrounded by dense teak forests, ideal for morning guest excursions and pre-wedding bridal photoshoots.",
        img: "/img/fiestro-destination-5.png",
      },
    ],
    is_active: true,
  },
  whyChooseFiestro: {
    title: "Why Choose Fiestro for Your Jim Corbett Wedding Planning?",
    subtitle: "Planning a destination wedding in the wilderness requires specialized logistics, forest permits, luxury resort coordination, and creative perfection.",
    features: [
      {
        title: "Exclusive Forest Resort Partnerships",
        desc: "Privileged rates and preferred booking across Corbett's finest luxury riverside and jungle properties.",
      },
      {
        title: "Comprehensive Guest Logistics & Transfers",
        desc: "Comfortable luxury transfers from Delhi NCR and Pantnagar, airport greeters, and hotel check-in desks.",
      },
      {
        title: "Wilderness-Inspired Bespoke Décor",
        desc: "Eco-friendly floral mandaps, fairy-light forest canopies, and state-of-the-art sound and lighting.",
      },
      {
        title: "Guest Safari & Activity Concierge",
        desc: "Pre-booked jungle safaris, bonfire musical nights, riverside picnics, and curated guest itineraries.",
      },
    ],
    is_active: true,
  },
  faqs: {
    title: "Frequently Asked Questions",
    faqs: [
      {
        question: "Why is Jim Corbett an ideal wedding destination?",
        answer: "Jim Corbett offers an enchanting blend of scenic Himalayan foothills, riverside venues, luxury wildlife resorts, and serene wilderness away from city noise, conveniently accessible from Delhi NCR.",
      },
      {
        question: "What is the best time for a wedding in Jim Corbett?",
        answer: "October to April is the prime wedding season with clear skies, pleasant daytime sunshine, and cool starlit evenings ideal for outdoor functions.",
      },
      {
        question: "Can Fiestro Events arrange guest transport from Delhi?",
        answer: "Yes, we coordinate private luxury coaches, chauffeur sedans, and Volvo bus fleets directly from Delhi NCR, Pantnagar Airport, and Ramnagar station.",
      },
    ],
    is_active: true,
  },
  reviews: {
    title: "Reviews That Speak Our Work",
    reviews: [],
    is_active: false,
  },
  seoFooter: {
    title: "About Fiestro Events Jim Corbett Destination Wedding Planning",
    content: "At Fiestro Events, we specialize in curating bespoke luxury destination weddings in Jim Corbett. From majestic riverside pheras to starlit jungle sangeets, our experienced planners manage every aspect of your celebration with passion and precision.",
    is_active: true,
  },
};

export const DEFAULT_DESTINATION_GOA_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding Planner in Goa",
  slug: "destination-wedding-planner-in-goa",
  seo_title: "Destination Wedding Planner in Goa | Luxury Beach Wedding | Fiestro Events",
  meta_description: "Plan your dream beach destination wedding in Goa with Fiestro Events. Beachfront venues, luxury resorts, Portuguese heritage villas, and world-class wedding planning.",
  focus_keywords: ["goa", "destination wedding in goa", "wedding planner in goa", "beach wedding goa"],
  canonical_url: "https://fiestroevents.com/destination-wedding-planner-in-goa",
  hero: {
    title: "Destination Wedding Planner in Goa",
    colored_text: "Goa",
    subtitle: "Plan your dream beach destination wedding in Goa with Fiestro Events. Pristine shores, luxury resorts, and breathtaking sunsets create the perfect backdrop for unforgettable celebrations.",
    cta_btn_text: "Plan My Wedding",
    cta_btn_link: "#",
    is_active: true,
  },
  whyChoose: {
    title: "Why Choose Goa for a Destination Wedding?",
    subtitle: "Goa is India's most iconic beach wedding destination, offering pristine shorelines, luxury resorts, Portuguese-inspired architecture, and breathtaking sunsets. Whether you're planning an intimate beachfront ceremony or a lavish multi-day celebration, Goa provides the perfect blend of romance, luxury, and unforgettable coastal experiences.",
    features: [
      { title: "Beachfront Wedding Venues", description: "Exchange your vows against the backdrop of the Arabian Sea, where golden sands, gentle waves, and breathtaking sunsets create a naturally romantic setting." },
      { title: "Portuguese Heritage Villas", description: "Celebrate in historic colonial villas, heritage forts, and sprawling tropical lawns that offer romantic old-world charm and exquisite architecture." },
      { title: "Luxury Beach Resorts", description: "Host your guests at world-class 5-star luxury beach resorts featuring private pools, ocean-facing suites, fine dining restaurants, and vibrant beach clubs." },
      { title: "Sunset Cocktail & Sangeet", description: "Host unforgettable sunset cocktail parties, beach sangeet celebrations, and late-night afterparties under starry skies." },
      { title: "Gourmet Coastal Dining", description: "Treat your guests to authentic Goan seafood delicacies, gourmet Portuguese cuisine, and bespoke international wedding buffets." },
      { title: "Seamless Flight Connectivity", description: "Conveniently connected by Dabolim and MOPA International Airports with direct daily flights from major Indian cities and international hubs." },
    ],
    side_image: "/img/beach-img.png",
    is_active: true,
  },
  subDestinationsTabs: {
    title: "Discover Goa's Wedding Locations",
    subtitle: "",
    tabs: [],
    is_active: false,
  },
  howToReach: {
    title: "How to Reach Goa for Your Wedding",
    subtitle: "One of the biggest advantages of planning a destination wedding in Goa is its excellent connectivity. The city is easily accessible by air, rail, and road, allowing guests from across India and abroad to travel comfortably.",
    cards: [],
    is_active: true,
  },
  travelGuide: {
    title: "Getting to Goa",
    subtitle: "",
    guide_title: "Travel Guide to Goa",
    guide_description: "",
    badge_image: "/img/fiestro-destination-5.png",
    badge_position: "right",
    is_active: false,
  },
  venuesCarousel: {
    title: "Best Wedding Venues in Goa",
    venues: [],
    is_active: true,
  },
  decorIdeas: {
    title: "Royal Wedding Décor Ideas in Goa",
    subtitle: "From tropical floral mandaps to candlelit beach setups, discover stunning décor inspirations for your Goa destination wedding.",
    themes: [],
    images: [],
    is_active: true,
  },
  weather: {
    title: "Weather in Goa for Weddings",
    seasons: [],
    is_active: true,
  },
  suggestedVenues: {
    title: "Suggested Venues",
    venues: [],
    is_active: true,
  },
  shopping: {
    title: "Wedding Shopping in Goa",
    subtitle: "From local artisan markets to luxury boutiques, Goa offers unique wedding shopping experiences.",
    items: [],
    is_active: true,
  },
  typesOfWedding: {
    title: "Types Of Wedding We Plan in Goa",
    subtitle: "From intimate beachfront ceremonies to grand resort celebrations.",
    wedding_types: [],
    is_active: true,
  },
  placesToVisit: {
    title: "Places to Visit in Goa During Your Wedding",
    places: [
      { title: "Basilica of Bom Jesus", desc: "A UNESCO World Heritage Site and iconic Portuguese colonial church, perfect for a spiritual pre-wedding blessing and stunning heritage photography.", img: "/img/fiestro-destination-3.png" },
      { title: "Dudhsagar Waterfalls", desc: "One of India's tallest waterfalls surrounded by lush green forests, ideal for adventurous pre-wedding photoshoots and guest excursions.", img: "/img/fiestro-destination-4.png" },
      { title: "Anjuna & Vagator Beach", desc: "Iconic north Goa beaches known for vibrant sunset vibes, cliff-top views, and a lively atmosphere perfect for pre-wedding parties.", img: "/img/fiestro-destination-5.png" },
    ],
    is_active: true,
  },
  whyChooseFiestro: {
    title: "Why Choose Fiestro for Your Goa Wedding Planning?",
    subtitle: "Planning a destination beach wedding requires specialized logistics, resort coordination, and creative perfection in a unique coastal environment.",
    features: [
      { title: "Exclusive Beach Resort Partnerships", desc: "Privileged rates and preferred booking across Goa's finest luxury beachfront and heritage resort properties." },
      { title: "Comprehensive Guest Logistics", desc: "Comfortable luxury transfers from Dabolim & MOPA airports, hotel check-in assistance, and guest management." },
      { title: "Coastal-Inspired Bespoke Décor", desc: "Sea-shell floral mandaps, fairy-light beach canopies, and state-of-the-art sound and lighting for magical beach celebrations." },
      { title: "Guest Activities Concierge", desc: "Pre-booked water sports, sunset cruises, heritage fort tours, spice plantation visits, and curated guest itineraries." },
    ],
    is_active: true,
  },
  faqs: {
    title: "Frequently Asked Questions",
    faqs: [
      { question: "Why is Goa an ideal wedding destination?", answer: "Goa offers an enchanting blend of pristine beaches, luxury resorts, Portuguese heritage, and vibrant nightlife, conveniently accessible from major Indian cities with direct flights." },
      { question: "What is the best time for a wedding in Goa?", answer: "October to March is the prime wedding season with pleasant weather, clear skies, and comfortable evenings ideal for outdoor beach functions and resort celebrations." },
      { question: "Can Fiestro Events arrange guest transport from major cities?", answer: "Yes, we coordinate private luxury coaches, chartered flights, airport transfers, and hotel pickups from Mumbai, Delhi, Bengaluru, and all major Indian cities." },
    ],
    is_active: true,
  },
  reviews: {
    title: "Reviews That Speak Our Work",
    reviews: [],
    is_active: false,
  },
  seoFooter: {
    title: "About Fiestro Events Goa Destination Wedding Planning",
    content: "At Fiestro Events, we specialize in curating bespoke luxury destination weddings in Goa. From magical beachfront pheras to vibrant resort sangeet nights, our experienced planners manage every aspect of your celebration with passion and precision.",
    is_active: true,
  },
};

export const DEFAULT_DESTINATION_MUSSOORIE_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding Planner in Mussoorie",
  slug: "destination-wedding-planner-in-mussoorie",
  seo_title: "Destination Wedding Planner in Mussoorie | Luxury Hill Wedding | Fiestro Events",
  meta_description: "Plan your dream destination wedding in Mussoorie with Fiestro Events. Mountain view venues, colonial heritage estates, and luxury hill station wedding planning.",
  focus_keywords: ["mussoorie", "destination wedding in mussoorie", "wedding planner in mussoorie", "hill station wedding"],
  canonical_url: "https://fiestroevents.com/destination-wedding-planner-in-mussoorie",
  hero: {
    title: "Destination Wedding Planner in Mussoorie",
    colored_text: "Mussoorie",
    subtitle: "Plan your dream hill station destination wedding in Mussoorie with Fiestro Events. Mist-covered mountains, luxury estates, and breathtaking Himalayan views create the perfect backdrop for unforgettable celebrations.",
    cta_btn_text: "Plan My Wedding",
    cta_btn_link: "#",
    is_active: true,
  },
  whyChoose: {
    title: "Why Choose Mussoorie for a Destination Wedding?",
    subtitle: "Mussoorie, the Queen of Hill Stations, offers a stunning blend of colonial heritage, Himalayan grandeur, and luxury mountain resorts. Whether you're dreaming of a misty morning ceremony or a starlit bonfire reception, Mussoorie provides a naturally romantic and intimate setting for unforgettable wedding celebrations.",
    features: [
      { title: "Mountain View Wedding Venues", description: "Celebrate amidst the breathtaking Himalayan foothills, where mist-covered mountains, lush pine forests, and panoramic valley views create a naturally romantic setting." },
      { title: "Colonial Heritage Resorts & Estates", description: "Host lavish wedding functions at historic British-era heritage hotels and luxury mountain estates offering majestic architecture and sprawling scenic lawns." },
      { title: "Pleasant Year-Round Weather", description: "Enjoy crisp mountain air, pleasant summer breezes, and enchanting winter chill that make Mussoorie ideal for outdoor nuptials and sundowner cocktail nights." },
      { title: "Intimate Luxury & Serene Ambiance", description: "Escape the city bustle to create an exclusive multi-day wedding celebration with private valley-facing luxury suites and bonfire dinners." },
      { title: "Exquisite Hill Station Hospitality", description: "Indulge your guests with warm Garhwali hospitality, gourmet multi-cuisine banquets, live pahadi food counters, and royal dining experiences." },
      { title: "Convenient Connectivity via Dehradun", description: "Located just 60 km from Jolly Grant Airport in Dehradun and 35 km from Dehradun Railway Station, offering seamless connectivity from major metros." },
    ],
    side_image: "/img/mountains.png",
    is_active: true,
  },
  subDestinationsTabs: {
    title: "Discover Mussoorie Wedding Locations",
    subtitle: "",
    tabs: [],
    is_active: false,
  },
  howToReach: {
    title: "How to Reach Mussoorie for Your Wedding",
    subtitle: "One of the biggest advantages of planning a destination wedding in Mussoorie is its excellent connectivity. The city is easily accessible by air, rail, and road, allowing guests from across India and abroad to travel comfortably.",
    cards: [],
    side_image: "/img/mountains.png",
    is_active: true,
  },
  travelGuide: {
    title: "Getting to Mussoorie",
    subtitle: "",
    guide_title: "Travel Guide to Mussoorie",
    guide_description: "",
    badge_image: "/img/fiestro-destination-5.png",
    badge_position: "right",
    is_active: false,
  },
  venuesCarousel: {
    title: "Best Wedding Venues in Mussoorie",
    venues: [],
    is_active: true,
  },
  decorIdeas: {
    title: "Royal Wedding Décor Ideas in Mussoorie",
    subtitle: "From floral mountain mandaps to candlelit heritage ballrooms, discover stunning décor inspirations for your Mussoorie destination wedding.",
    themes: [],
    images: [],
    is_active: true,
  },
  weather: {
    title: "Weather in Mussoorie for Weddings",
    seasons: [],
    is_active: true,
  },
  suggestedVenues: {
    title: "Suggested Venues",
    venues: [],
    is_active: true,
  },
  shopping: {
    title: "Wedding Shopping in Mussoorie",
    subtitle: "From local artisan markets to curated luxury boutiques, Mussoorie offers unique wedding shopping experiences.",
    items: [],
    is_active: true,
  },
  typesOfWedding: {
    title: "Types Of Wedding We Plan in Mussoorie",
    subtitle: "From intimate mountain ceremonies to grand heritage resort celebrations.",
    wedding_types: [],
    is_active: true,
  },
  placesToVisit: {
    title: "Places to Visit in Mussoorie During Your Wedding",
    places: [
      { title: "Mall Road", desc: "Mussoorie's iconic promenade with panoramic Himalayan views, charming colonial architecture, and vibrant local markets perfect for pre-wedding strolls.", img: "/img/fiestro-destination-3.png" },
      { title: "Kempty Falls", desc: "A spectacular waterfall set amidst lush greenery, ideal for adventurous guest excursions and pre-wedding photoshoots in a natural setting.", img: "/img/fiestro-destination-4.png" },
      { title: "Landour", desc: "A quiet cantonment area with colonial bungalows, pine forests, and scenic trekking trails offering a peaceful retreat for wedding guests.", img: "/img/fiestro-destination-5.png" },
    ],
    is_active: true,
  },
  whyChooseFiestro: {
    title: "Why Choose Fiestro for Your Mussoorie Wedding Planning?",
    subtitle: "Planning a destination hill station wedding requires specialized logistics, resort coordination, and creative perfection in a unique mountain environment.",
    features: [
      { title: "Exclusive Hill Resort Partnerships", desc: "Privileged rates and preferred booking across Mussoorie's finest luxury heritage and mountain resort properties." },
      { title: "Comprehensive Guest Logistics", desc: "Comfortable luxury transfers from Dehradun Airport & Railway Station, hotel check-in assistance, and guest management." },
      { title: "Mountain-Inspired Bespoke Décor", desc: "Floral mountain mandaps, fairy-light heritage ballrooms, and state-of-the-art sound for magical hill celebrations." },
      { title: "Guest Activities Concierge", desc: "Pre-booked Kempty Falls excursions, mall road walks, heritage tours, nature treks, and curated guest itineraries." },
    ],
    is_active: true,
  },
  faqs: {
    title: "Frequently Asked Questions",
    faqs: [
      { question: "Why is Mussoorie an ideal wedding destination?", answer: "Mussoorie offers breathtaking Himalayan views, colonial heritage estates, pleasant weather, and excellent connectivity via Dehradun, making it perfect for intimate luxury destination weddings." },
      { question: "What is the best time for a wedding in Mussoorie?", answer: "April to June and September to November offer the most pleasant weather for outdoor functions. December to February provides a magical winter wonderland experience for intimate celebrations." },
      { question: "Can Fiestro Events arrange guest transport from major cities?", answer: "Yes, we coordinate private luxury coaches, chartered flights to Dehradun, airport & railway station transfers, and hotel pickups from Delhi, Mumbai, and all major Indian cities." },
    ],
    is_active: true,
  },
  reviews: {
    title: "Reviews That Speak Our Work",
    reviews: [],
    is_active: false,
  },
  seoFooter: {
    title: "About Fiestro Events Mussoorie Destination Wedding Planning",
    content: "At Fiestro Events, we specialize in curating bespoke luxury destination weddings in Mussoorie. From misty mountain pheras to vibrant heritage resort sangeet nights, our experienced planners manage every aspect of your celebration with passion and precision.",
    is_active: true,
  },
};

export const DEFAULT_DESTINATION_JAISALMER_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding Planner in Jaisalmer",
  slug: "destination-wedding-planner-in-jaisalmer",
  seo_title: "Destination Wedding Planner in Jaisalmer | Royal Desert Wedding | Fiestro Events",
  meta_description: "Plan your dream royal desert destination wedding in Jaisalmer with Fiestro Events. Golden fort venues, luxury heritage resorts, and sand dune celebrations.",
  focus_keywords: ["jaisalmer", "destination wedding in jaisalmer", "wedding planner in jaisalmer", "desert wedding"],
  canonical_url: "https://fiestroevents.com/destination-wedding-planner-in-jaisalmer",
  hero: {
    title: "Destination Wedding Planner in Jaisalmer",
    colored_text: "Jaisalmer",
    subtitle: "Plan your dream royal desert destination wedding in Jaisalmer with Fiestro Events. Golden sandstone forts, luxury heritage resorts, and breathtaking Thar Desert sunsets create the perfect backdrop.",
    cta_btn_text: "Plan My Wedding",
    cta_btn_link: "#",
    is_active: true,
  },
  whyChoose: {
    title: "Why Choose Jaisalmer for a Destination Wedding?",
    subtitle: "Known as the 'Golden City', Jaisalmer offers a magical fairytale backdrop of yellow sandstone architecture, historic desert forts, luxury heritage resorts, and sunset sand dune celebrations.",
    features: [
      { title: "Royal Fort & Desert Palace Venues", description: "Celebrate amidst majestic golden sandstone forts, ancient desert palaces, and grand Rajasthani havelis that offer an authentic royal heritage ambiance." },
      { title: "Golden Sand Dune Thar Celebrations", description: "Host magical starry-night Sangeet functions, bonfire sundowner cocktails, and vibrant folk performances amidst the golden sand dunes of the Thar Desert." },
      { title: "Luxury Heritage Resorts & Estates", description: "Choose from world-class 5-star desert luxury resorts and historic royal estates featuring expansive poolside lawns and grand courtyard mandaps." },
      { title: "Pleasant Winter Wedding Weather", description: "Enjoy clear blue skies, crisp sunny winter afternoons, and cozy cool desert nights ideal for outdoor wedding functions and royal processions." },
      { title: "Authentic Rajasthani Hospitality", description: "Treat guests to warm Marwari hospitality, gourmet traditional royal buffets, live food counters, and vibrant Manganiyar cultural performances." },
      { title: "Convenient Flight & Rail Connectivity", description: "Easily accessible via Jaisalmer Airport (JSA) and Jodhpur Airport, with direct express trains from Delhi, Jaipur, and Mumbai." },
    ],
    side_image: "/img/jaisalmer-killa.png",
    is_active: true,
  },
  subDestinationsTabs: { title: "Discover Jaisalmer Wedding Locations", subtitle: "", tabs: [], is_active: false },
  howToReach: {
    title: "How to Reach Jaisalmer for Your Wedding",
    subtitle: "One of the biggest advantages of planning a destination wedding in Jaisalmer is its excellent connectivity. The city is easily accessible by air, rail, and road.",
    cards: [],
    side_image: "/img/jaisalmer-killa.png",
    is_active: true,
  },
  travelGuide: { title: "", subtitle: "", guide_title: "", guide_description: "", badge_image: "", badge_position: "right", is_active: false },
  venuesCarousel: { title: "Best Wedding Venues in Jaisalmer", venues: [], is_active: true },
  decorIdeas: { title: "Royal Wedding Décor Ideas in Jaisalmer", subtitle: "", themes: [], images: [], is_active: true },
  weather: { title: "Weather in Jaisalmer for Weddings", seasons: [], is_active: true },
  suggestedVenues: { title: "Suggested Venues", venues: [], is_active: true },
  shopping: { title: "Wedding Shopping in Jaisalmer", subtitle: "", items: [], is_active: true },
  typesOfWedding: { title: "Types Of Wedding We Plan in Jaisalmer", subtitle: "", wedding_types: [], is_active: true },
  placesToVisit: {
    title: "Places to Visit in Jaisalmer During Your Wedding",
    places: [
      { title: "Jaisalmer Fort", desc: "The magnificent living fort, a UNESCO World Heritage Site, housing ancient temples, palaces, and vibrant bazaars.", img: "/img/jaisalmer-killa.png" },
      { title: "Sam Sand Dunes", desc: "The iconic golden Thar Desert dunes offering camel safaris, sunset views, and vibrant cultural evenings.", img: "/img/fiestro-destination-3.png" },
      { title: "Patwon Ki Haveli", desc: "An exquisite cluster of five historic havelis showcasing intricate Rajasthani stone carvings and architecture.", img: "/img/fiestro-destination-4.png" },
    ],
    is_active: true,
  },
  whyChooseFiestro: { title: "Why Choose Fiestro for Your Jaisalmer Wedding?", subtitle: "", features: [], is_active: true },
  faqs: {
    title: "Frequently Asked Questions",
    faqs: [
      { question: "Why is Jaisalmer ideal for a destination wedding?", answer: "Jaisalmer's golden forts, luxury desert resorts, and magical Thar Desert sunsets create an unparalleled royal setting for unforgettable destination weddings." },
      { question: "What is the best time for a wedding in Jaisalmer?", answer: "October to February offers pleasant winter weather ideal for outdoor functions. Avoid May–July due to extreme heat." },
    ],
    is_active: true,
  },
  reviews: { title: "Reviews That Speak Our Work", reviews: [], is_active: false },
  seoFooter: {
    title: "About Fiestro Events Jaisalmer Destination Wedding Planning",
    content: "At Fiestro Events, we specialize in curating bespoke royal destination weddings in Jaisalmer. From golden fort pheras to starlit sand dune sangeet nights, our experienced planners manage every detail with passion.",
    is_active: true,
  },
};

export const DEFAULT_DESTINATION_UDAIPUR_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding Planner in Udaipur",
  slug: "destination-wedding-planner-in-udaipur",
  seo_title: "Destination Wedding Planner in Udaipur | Royal Lake Wedding | Fiestro Events",
  meta_description: "Plan your royal destination wedding in Udaipur with Fiestro Events. Lake Pichola palace venues, luxury heritage resorts, and bespoke lakeside mandap celebrations.",
  focus_keywords: ["udaipur", "destination wedding in udaipur", "wedding planner in udaipur", "royal lake wedding"],
  canonical_url: "https://fiestroevents.com/destination-wedding-planner-in-udaipur",
  hero: {
    title: "Destination Wedding Planner in Udaipur",
    colored_text: "Udaipur",
    subtitle: "Turn your fairytale royal wedding into reality amidst the romantic lakes, majestic Aravali hills, and opulent royal palaces of Udaipur with Fiestro Events.",
    cta_btn_text: "Plan My Wedding",
    cta_btn_link: "#",
    is_active: true,
  },
  whyChoose: {
    title: "Why Choose Udaipur for a Destination Wedding?",
    subtitle: "Known as the 'City of Lakes' and the 'Venice of the East', Udaipur provides an unparalleled romantic setting featuring historic island palaces, grand Mewari architecture, and glowing sunset lake panoramas.",
    features: [
      { title: "Romantic Lakefront Palaces & Island Venues", description: "Host iconic royal weddings at world-famous lake palaces, island resorts, and historic palace courtyards along Lake Pichola and Fateh Sagar Lake for a romantic fairytale setting." },
      { title: "Venice of the East Heritage Charm", description: "Experience grand boat mandap arrivals, glowing sunset lake panoramas, and intricate Mewari architecture that provide a royal backdrop for your multi-day celebrations." },
      { title: "World-Class 5-Star Heritage Luxury", description: "Choose from legendary luxury heritage hotels offering royal hospitality, sprawling lakeside lawns, grand ballroom banquets, and opulent royal suites." },
      { title: "Pleasant Winter & Autumn Climate", description: "Enjoy pleasant sunny afternoons and cool breezy lakefront evenings from October through March, ideal for open-air sangeet, cocktail nights, and wedding receptions." },
      { title: "Authentic Mewari Culture & Royal Dining", description: "Delight your wedding guests with gourmet royal Mewari thalis, live shehnai music, traditional royal ghoomar dancers, and bespoke dining experiences." },
      { title: "Seamless Flight & Rail Access", description: "Conveniently accessible via Maharana Pratap Airport (UDR) with daily direct flights from Delhi, Mumbai, Bengaluru, and Jaipur, as well as superfast train lines." },
    ],
    side_image: "/img/mussorie-img-anout-card.png",
    is_active: true,
  },
  subDestinationsTabs: { title: "Discover Udaipur Wedding Locations", subtitle: "", tabs: [], is_active: false },
  howToReach: {
    title: "How to Reach Udaipur for Your Wedding",
    subtitle: "One of the biggest advantages of planning a destination wedding in Udaipur is its excellent connectivity. The city is easily accessible by air, rail, and road, allowing guests from across India and abroad to travel comfortably.",
    cards: [
      { title: "By Air", description: "Maharana Pratap Airport (UDR) in Dabok is located 22 km from the city center, offering multiple daily direct flights connecting Mumbai, Delhi, Bengaluru, Hyderabad, and Jaipur." },
      { title: "By Train", description: "Udaipur City Railway Station (UDZ) is well-connected with daily superfast express trains operating from New Delhi, Jaipur, Ahmedabad, and Mumbai." },
      { title: "By Road", description: "Udaipur is connected by smooth 4-lane national highways (NH48). Regular luxury Volvo sleeper buses, private cabs, and self-drive cars operate daily from Ahmedabad, Jaipur, Jodhpur, and Vadodara." },
    ],
    side_image: "/img/mountains.png",
    is_active: true,
  },
  travelGuide: { title: "", subtitle: "", guide_title: "", guide_description: "", badge_image: "", badge_position: "right", is_active: false },
  venuesCarousel: { title: "Best Wedding Venues in Udaipur", venues: [], is_active: true },
  decorIdeas: { title: "Royal Wedding Décor Ideas in Udaipur", subtitle: "", themes: [], images: [], is_active: true },
  weather: { title: "Weather in Udaipur for Weddings", seasons: [], is_active: true },
  suggestedVenues: { title: "Suggested Venues", venues: [], is_active: true },
  shopping: { title: "Wedding Shopping in Udaipur", subtitle: "", items: [], is_active: true },
  typesOfWedding: { title: "Types Of Wedding We Plan in Udaipur", subtitle: "", wedding_types: [], is_active: true },
  placesToVisit: {
    title: "Places to Visit in Udaipur During Your Wedding",
    places: [
      { title: "City Palace", desc: "A magnificent complex of palaces along Lake Pichola showcasing rich Mewar history, peacocks courtyards, and mirror work.", img: "/img/wedding-gallery-1.png" },
      { title: "Lake Pichola & Jag Mandir", desc: "The iconic freshwater lake featuring boat cruises, glowing sunset reflections, and historic island palaces.", img: "/img/wedding-gallery-2.png" },
      { title: "Saheliyon Ki Bari", desc: "A serene royal garden adorned with marble fountains, lush greenery, lotus pools, and kiosks.", img: "/img/wedding-gallery-3.png" },
    ],
    is_active: true,
  },
  whyChooseFiestro: { title: "Why Choose Fiestro for Your Udaipur Wedding?", subtitle: "", features: [], is_active: true },
  faqs: {
    title: "Frequently Asked Questions",
    faqs: [
      { question: "Why is Udaipur ideal for a destination wedding?", answer: "Udaipur's majestic lake palaces, regal heritage architecture, and romantic natural ambiance offer an extraordinary fairytale royal setting for weddings." },
      { question: "What is the best season for a wedding in Udaipur?", answer: "October to March offers pleasant, cool weather perfect for outdoor lakeside pheras and evening cocktail parties." },
    ],
    is_active: true,
  },
  reviews: { title: "Reviews That Speak Our Work", reviews: [], is_active: false },
  seoFooter: {
    title: "About Fiestro Events Udaipur Destination Wedding Planning",
    content: "At Fiestro Events, we craft unforgettable royal destination weddings in Udaipur. From boat mandap arrivals to lakeside palace receptions, our team orchestrates every celebration with elegance and precision.",
    is_active: true,
  },
};

export const DEFAULT_DESTINATION_JODHPUR_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding Planner in Jodhpur",
  slug: "destination-wedding-planner-in-jodhpur",
  seo_title: "Destination Wedding Planner in Jodhpur | Royal Palace Wedding | Fiestro Events",
  meta_description: "Plan your dream royal destination wedding in Jodhpur with Fiestro Events. Umaid Bhawan Palace, Mehrangarh Fort backdrops, luxury heritage resorts, and bespoke celebrations.",
  focus_keywords: ["jodhpur", "destination wedding in jodhpur", "wedding planner in jodhpur", "royal wedding jodhpur", "umaid bhawan palace wedding"],
  canonical_url: "https://fiestroevents.com/destination-wedding-planner-in-jodhpur",
  og_title: "Destination Wedding Planner in Jodhpur | Royal Palace Wedding | Fiestro Events",
  og_description: "Plan your royal destination wedding in Jodhpur with Fiestro Events. Luxury heritage venues, bespoke decor, and regal celebrations in the Blue City.",
  hero: {
    title: "Destination Wedding Planner in Jodhpur",
    colored_text: "Jodhpur",
    subtitle: "Plan a royal destination wedding in Jodhpur with Fiestro Events. From heritage palaces and luxury resorts to complete wedding planning, décor, hospitality, and entertainment, we create unforgettable celebrations in the Blue City.",
    cta_btn_text: "Plan My Wedding",
    cta_btn_link: "#",
    is_active: true,
  },
  whyChoose: {
    title: "Why Choose Jodhpur for a Destination Wedding?",
    subtitle: "Known as the 'Blue City' and the 'Sun City', Jodhpur offers imperial grandeur, majestic fort vistas, 5-star palace venues, and authentic Marwari hospitality for an unforgettable royal destination wedding.",
    features: [
      {
        title: "Blue City & Desert Backdrops",
        description: "Surrounded by the majestic Mehrangarh Fort, blue-painted streets, and the golden landscapes of Rajasthan, Jodhpur provides breathtaking settings for wedding ceremonies, receptions, and unforgettable pre-wedding celebrations.",
        image: "/img/jodhpur-tab-1.png",
      },
      {
        title: "Imperial Palaces & Heritage Estates",
        description: "Host lavish nuptials at world-famous heritage palaces offering imperial grandeur, vast courtyard mandaps, royal ballrooms, and opulent suites for an unforgettable royal experience.",
        image: "/img/jaisalmer-killa.png",
      },
      {
        title: "Authentic Marwari Royalty & Culture",
        description: "Delight your wedding guests with royal Marwari feasts, gourmet traditional thalis, acoustic folk music, live Shehnai performances, and royal Ghoomar dancers.",
        image: "/img/mussorie-img-anout-card.png",
      },
      {
        title: "Regal Hospitality & Starlit Sangeet Evenings",
        description: "Experience grand traditional welcomes with live Manganiyar folk music, royal procession entries, and lavish sangeet celebrations under the starlit Mehrangarh night sky.",
        image: "/img/jodhpur-tab-1.png",
      },
    ],
    side_image: "/img/jodhpur-tab-1.png",
    is_active: true,
  },
  subDestinationsTabs: { title: "Discover Jodhpur Wedding Locations", subtitle: "", tabs: [], is_active: false },
  howToReach: {
    title: "How to Reach Jodhpur for Your Wedding",
    subtitle: "One of the biggest advantages of planning a destination wedding in Jodhpur is its excellent connectivity. The city is easily accessible by air, rail, and road, allowing guests from across India and abroad to travel comfortably.",
    cards: [
      {
        type: "air",
        title: "By Air",
        subtitle: "Direct Flights",
        description: "Jodhpur Airport (JDH) is located just 5 km from the city center, offering frequent daily direct flights connecting Mumbai, Delhi, Bengaluru, and Ahmedabad.",
        image: "/img/by-air.png",
      },
      {
        type: "train",
        title: "By Train",
        subtitle: "Superfast Express Trains",
        description: "Jodhpur Junction Railway Station (JU) is a major rail hub well-connected with daily superfast express trains operating from New Delhi, Jaipur, Mumbai, and Ahmedabad.",
        image: "/img/by-train.png",
      },
      {
        type: "bus",
        title: "By Bus",
        subtitle: "National Highways & Buses",
        description: "Jodhpur is connected by smooth 4-lane national highways (NH62 & NH25). Regular luxury Volvo sleeper buses, private cabs, and self-drive cars operate daily from Jaipur, Udaipur, and Ahmedabad.",
        image: "/img/by-bus.png",
      },
    ],
    side_image: "/img/by-air.png",
    is_active: true,
  },
  travelGuide: { title: "", subtitle: "", guide_title: "", guide_description: "", badge_image: "", badge_position: "right", is_active: false },
  venuesCarousel: {
    title: "Best Wedding Venues in Jodhpur",
    venues: [
      {
        image: "/img/fiestro-destination-5.png",
        title: "Umaid Bhawan Palace, Jodhpur",
        rating: 4.9,
        linkUrl: "/venues/umaid-bhawan-palace-jodhpur",
        rooms_count: "70+",
        capacity_text: "1500",
      },
      {
        image: "/img/delhi-gate.png",
        title: "Ajit Bhawan, Jodhpur",
        rating: 4.8,
        linkUrl: "/venues/ajit-bhawan-jodhpur",
        rooms_count: "65+",
        capacity_text: "1000",
      },
      {
        image: "/img/fiestro-destination-3.png",
        title: "Indana Palace, Jodhpur",
        rating: 4.7,
        linkUrl: "/venues/indana-palace-jodhpur",
        rooms_count: "88+",
        capacity_text: "2000",
      },
      {
        image: "/img/fiestro-destination-4.png",
        title: "Welcomhotel by ITC Hotels, Jodhpur",
        rating: 4.8,
        linkUrl: "/venues/welcomhotel-jodhpur",
        rooms_count: "98+",
        capacity_text: "1200",
      },
    ],
    is_active: true,
  },
  decorIdeas: {
    title: "Royal Wedding Décor Ideas in Jodhpur",
    subtitle: "Immerse your celebration in royal Rajasthani grandeur with majestic fort-inspired themes, rich Marwari textiles, and fairy-tale palace aesthetics.",
    themes: [
      { title: "Royal Rajputana Grandeur", description: "Grand chandeliers, velvet royal drapes, gold brass lamps, and opulent floral cascades mirroring the royal courts of Marwar." },
      { title: "Blue City Shimmer & Indigo Oasis", description: "Stunning blue and white palettes infused with handcrafted pottery, indigo florals, and twinkling fairy canopy lights." },
      { title: "Desert Sunset & Marigold Glow", description: "Warm sunset palettes of rust, marigold, and amber paired with vintage lantern walkways and fragrant floral mandaps." },
    ],
    images: [
      { image: "/img/wedding-gallery-1.png", title: "Royal Mandap Décor" },
      { image: "/img/wedding-gallery-2.png", title: "Palace Courtyard Sangeet" },
      { image: "/img/wedding-gallery-3.png", title: "Starlit Reception Setup" },
    ],
    is_active: true,
  },
  weather: {
    title: "Weather in Jodhpur for Weddings",
    seasons: [
      {
        seasonName: "Winter Season (October – March)",
        title: "October to March – Peak Wedding Season",
        description: "The most ideal time for weddings in Jodhpur with pleasant sunny days (20°C - 28°C) and crisp cool evenings (10°C - 15°C), perfect for outdoor lawns, terrace pheras, and starry sangeets.",
        tags: ["Best Season", "Outdoor Weddings", "Royal Mandap"],
        badges: ["Best Weather", "Peak Season"],
      },
      {
        seasonName: "Summer Season (April – June)",
        title: "April to June – Intimate & Palace Banquets",
        description: "Hot desert summers with temperatures ranging from 35°C to 42°C. Best suited for lavish indoor air-conditioned palace banquet celebrations and nighttime pool parties.",
        tags: ["Indoor Banquets", "AC Ballrooms", "Value Deals"],
        badges: ["Budget Friendly", "Indoor Banquets"],
      },
      {
        seasonName: "Monsoon Season (July – September)",
        title: "July to September – Refreshing Royal Vistas",
        description: "Moderate rainfall brings out lush greenery around lakes and heritage ramparts. Cooler breezy evenings create romantic settings with great off-season venue availability.",
        tags: ["Romantic Breezes", "Monsoon Magic", "Great Availability"],
        badges: ["Romantic Vistas", "Off-Peak Savings"],
      },
    ],
    is_active: true,
  },
  suggestedVenues: {
    title: "Suggested Venues in Jodhpur",
    venues: [
      { name: "Umaid Bhawan Palace", title: "Umaid Bhawan Palace", img: "/img/fiestro-destination-5.png", rating: 4.9, rooms: "70+", capacity: "1500" },
      { name: "Ajit Bhawan", title: "Ajit Bhawan", img: "/img/delhi-gate.png", rating: 4.8, rooms: "65+", capacity: "1000" },
      { name: "Indana Palace", title: "Indana Palace", img: "/img/fiestro-destination-3.png", rating: 4.7, rooms: "88+", capacity: "2000" },
    ],
    is_active: true,
  },
  shopping: {
    title: "Wedding Shopping in Jodhpur",
    subtitle: "Explore the historic markets of Jodhpur for authentic Bandhani, traditional Leheriya dupattas, handcrafted Jodhpuri Mojaris, and exquisite royal jewelry.",
    items: [
      { title: "Jodhpuri Mojari & Footwear", locationTag: "Clock Tower Market", location: "Clock Tower Market", img: "/img/wedding-gallery-1.png" },
      { title: "Bandhani & Leheriya Sarees", locationTag: "Kapraa Bazaar", location: "Kapraa Bazaar", img: "/img/wedding-gallery-2.png" },
      { title: "Royal Kundan & Polki Jewelry", locationTag: "Sarafa Bazaar", location: "Sarafa Bazaar", img: "/img/wedding-gallery-3.png" },
      { title: "Antiques & Handcrafted Gifts", locationTag: "Tripolia Bazaar", location: "Tripolia Bazaar", img: "/img/wedding-gallery-2.png" },
    ],
    is_active: true,
  },
  typesOfWedding: {
    title: "Types Of Wedding We Plan in Jodhpur",
    subtitle: "From grand royal palace celebrations and heritage fort ceremonies to intimate luxury gatherings and opulent desert banquets, we tailor every wedding to your dreams.",
    wedding_types: [
      { cursive: "Royal Palace", serif: "Wedding", img: "/img/fiestro-destination-5.png", type: "royal" },
      { cursive: "Heritage Fort", serif: "Wedding", img: "/img/jaisalmer-killa.png", type: "heritage" },
      { cursive: "Desert Luxury", serif: "Wedding", img: "/img/fiestro-destination-3.png", type: "desert" },
      { cursive: "Intimate Boutique", serif: "Wedding", img: "/img/wedding-gallery-2.png", type: "intimate" },
    ],
    is_active: true,
  },
  placesToVisit: {
    title: "Places to Visit in Jodhpur During Your Wedding",
    places: [
      {
        title: "Mehrangarh Fort",
        desc: "One of the largest and most magnificent forts in India, towering 400 feet above the city with sweeping views of the blue skyline.",
        img: "/img/wedding-gallery-1.png",
      },
      {
        title: "Jaswant Thada",
        desc: "An intricately carved milky-white marble cenotaph set beside a peaceful lake, built in memory of Maharaja Jaswant Singh II.",
        img: "/img/wedding-gallery-2.png",
      },
      {
        title: "Umaid Bhawan Palace & Museum",
        desc: "A breathtaking golden-yellow sandstone royal residence showcasing exquisite Art Deco architecture and royal heritage galleries.",
        img: "/img/wedding-gallery-3.png",
      },
    ],
    is_active: true,
  },
  whyChooseFiestro: {
    title: "Why Choose Fiestro for Your Jodhpur Wedding?",
    subtitle: "Fiestro Events brings years of expertise, trusted partnerships with top Jodhpur heritage venues, and complete end-to-end luxury management.",
    features: [
      {
        title: "Premier Palace Venue Access",
        description: "Priority bookings and exclusive pricing at Jodhpur's finest royal palaces, heritage forts, and luxury 5-star resorts.",
      },
      {
        title: "Bespoke Royal Décor & Themes",
        description: "Customized royal sets, ornate floral installations, architectural illumination, and regal mandap design.",
      },
      {
        title: "Hospitality & Guest Concierge",
        description: "Seamless guest airport transfers, traditional royal welcome garlands, luggage logistics, and dedicated room concierge.",
      },
      {
        title: "Catering & Marwari Gastronomy",
        description: "Curating authentic royal Rajasthani feasts, global gourmet cuisines, interactive live counters, and bespoke cocktail menus.",
      },
    ],
    is_active: true,
  },
  faqs: {
    title: "Frequently Asked Questions",
    faqs: [
      {
        question: "Why is Jodhpur a top choice for a destination wedding?",
        answer: "Jodhpur offers imperial royal palaces, majestic Mehrangarh Fort backdrops, warm Marwari hospitality, and world-class luxury resorts, making it one of the most prestigious wedding destinations in India.",
      },
      {
        question: "What is the best time of year to get married in Jodhpur?",
        answer: "The ideal months are October to March, when the weather is pleasantly sunny during the day and comfortably cool at night, perfect for outdoor palace pheras and cocktail evenings.",
      },
      {
        question: "Can Fiestro Events manage guest hospitality and airport transfers in Jodhpur?",
        answer: "Yes, we provide complete guest concierge services including airport pickups from Jodhpur Airport, luxury fleet coordination, hotel check-ins with royal traditional welcomes, and round-the-clock on-site guest support.",
      },
      {
        question: "How far in advance should we book venues in Jodhpur?",
        answer: "Due to high demand for iconic palaces like Umaid Bhawan and luxury heritage resorts, we recommend booking 6 to 12 months in advance to secure your preferred dates and venues.",
      },
    ],
    is_active: true,
  },
  reviews: {
    title: "Reviews That Speak Our Work",
    reviews: [
      {
        title: "An Unforgettable Royal Wedding in Jodhpur!",
        name: "Arjun & Priyanka",
        subtitle: "Destination Wedding • Jodhpur",
        rating: 5,
        text: "Fiestro Events transformed our wedding in Jodhpur into a true royal dream! The décor, the palace arrangements, and the warm hospitality for our guests were beyond perfection.",
        avatar: "/img/fiestro-destination-5.png",
      },
      {
        title: "Flawless Execution from Start to Finish",
        name: "Vikram & Neha",
        subtitle: "Destination Wedding • Jodhpur",
        rating: 5,
        text: "Planning a destination wedding from Mumbai felt daunting, but the Fiestro team made everything completely stress-free. Every single event was executed flawlessly!",
        avatar: "/img/fiestro-destination-3.png",
      },
    ],
    is_active: false,
  },
  seoFooter: {
    title: "About Fiestro Events Jodhpur Destination Wedding Planning",
    content: "At Fiestro Events, we craft unforgettable royal destination weddings in Jodhpur. From majestic palace pheras to starry-night fort sangeets, our passionate team orchestrates every celebration with elegance, royal charm, and flawless precision.",
    is_active: true,
  },
};

export const DEFAULT_DESTINATION_DELHI_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding Planner in Delhi",
  slug: "destination-wedding-planner-in-delhi",
  seo_title: "Destination Wedding Planner in Delhi NCR | Luxury Venues & Planning | Fiestro Events",
  meta_description:
    "Plan your dream luxury wedding in Delhi NCR with Fiestro Events. 5-star palace hotels, grand banquet halls, bespoke farmhouse venues, gourmet catering, and end-to-end wedding planning.",
  focus_keywords: ["destination wedding planner in delhi", "wedding planner delhi", "luxury wedding venues delhi ncr", "farmhouse wedding delhi"],
  canonical_url: "https://fiestroevents.com/destination-wedding-planner-in-delhi",
  hero: {
    title: "Destination Wedding Planner In",
    colored_text: "Delhi NCR",
    subtitle:
      "As India's vibrant capital, Delhi combines cosmopolitan luxury, historic Mughal architecture, world-class 5-star hotels, sprawling farmhouses, and unmatched global connectivity for a majestic wedding celebration.",
    cta_btn_text: "Plan Your Delhi Wedding",
    cta_btn_link: "/contact-us",
    is_active: true,
  },
  whyChoose: {
    title: "Why Choose Delhi for a Destination Wedding?",
    subtitle:
      "As India's capital city, Delhi NCR combines cosmopolitan luxury, historic Mughal architecture, world-class 5-star hotels, sprawling farmhouses, and unmatched global connectivity for a majestic wedding celebration.",
    features: [
      {
        title: "Iconic Hotels & Grand Banquets",
        description:
          "Delhi is home to world-renowned luxury hotels, premium banquets, and exclusive event venues that combine sophisticated interiors, exceptional hospitality, and world-class amenities for unforgettable wedding celebrations.",
      },
      {
        title: "Unmatched Global & Domestic Connectivity",
        description:
          "Indira Gandhi International Airport (DEL) offers direct nonstop flights from every major domestic city and global capital for effortless guest arrival.",
      },
      {
        title: "Gourmet Culinary Feasts & Artisan Talent",
        description:
          "Delight your wedding guests with world-class gourmet catering, authentic Mughlai & Punjabi royal feasts, and India's finest celebrity wedding designers.",
      },
      {
        title: "Bespoke Farmhouses & Heritage Estates",
        description:
          "Host grand celebrations at sprawling Chattarpur farmhouses, imperial heritage courtyards, and lush outdoor wedding lawns.",
      },
    ],
    side_image: "/img/delhi-gate.png",
    is_active: true,
  },
  subDestinationsTabs: { title: "", subtitle: "", tabs: [], is_active: false },
  howToReach: {
    title: "How to Reach Delhi for Your Wedding",
    subtitle:
      "Delhi is one of the world's most accessible wedding destinations, boasting India's premier international airport, major rail terminals, and multi-lane expressways.",
    cards: [
      {
        type: "air",
        title: "By Air",
        subtitle: "Direct Flights",
        description:
          "Indira Gandhi International Airport (DEL) is India's largest aviation hub, connecting Delhi with non-stop direct daily flights from all Indian metros and international destinations.",
        image: "/img/by-air.png",
      },
      {
        type: "train",
        title: "By Train",
        subtitle: "Superfast Express Trains",
        description:
          "New Delhi (NDLS), Hazrat Nizamuddin (NZM), and Delhi Cantt (DEC) stations connect the capital with high-speed Rajdhani, Vande Bharat, and Shatabdi express trains.",
        image: "/img/by-train.png",
      },
      {
        type: "road",
        title: "By Road",
        subtitle: "Expressways & Luxury Fleet",
        description:
          "Delhi is linked by world-class 8-lane expressways (NH48, Yamuna Expressway, KMP). Daily luxury Volvo sleeper buses, private cabs, and self-drive cars operate from all neighboring states.",
        image: "/img/by-bus.png",
      },
    ],
    side_image: "/img/by-air.png",
    is_active: true,
  },
  travelGuide: { title: "", subtitle: "", guide_title: "", guide_description: "", badge_image: "", badge_position: "right", is_active: false },
  venuesCarousel: {
    title: "Best Wedding Venues in Delhi NCR",
    venues: [
      {
        image: "/img/fiestro-destination-5.png",
        title: "The Leela Palace, New Delhi",
        rating: 4.9,
        linkUrl: "/venues/the-leela-palace-new-delhi",
        rooms_count: "250+",
        capacity_text: "1000",
      },
      {
        image: "/img/delhi-gate.png",
        title: "Taj Palace, New Delhi",
        rating: 4.9,
        linkUrl: "/venues/taj-palace-new-delhi",
        rooms_count: "400+",
        capacity_text: "2000",
      },
      {
        image: "/img/fiestro-destination-3.png",
        title: "ITC Maurya, New Delhi",
        rating: 4.8,
        linkUrl: "/venues/itc-maurya-new-delhi",
        rooms_count: "430+",
        capacity_text: "1500",
      },
      {
        image: "/img/fiestro-destination-4.png",
        title: "The Oberoi, New Delhi",
        rating: 4.9,
        linkUrl: "/venues/the-oberoi-new-delhi",
        rooms_count: "220+",
        capacity_text: "800",
      },
    ],
    is_active: true,
  },
  decorIdeas: {
    title: "Luxury Wedding Décor Ideas in Delhi",
    subtitle: "From opulent Mughal-inspired floral mandaps and glasshouse sangeet galas to modern minimalist black-tie cocktail setups.",
    themes: [
      { title: "Imperial Mughal Grandeur", description: "Carved jaali backdrops, velvet drapery, brass lanterns, and royal rose garlands reflecting the golden Mughal heritage." },
      { title: "Contemporary Glasshouse & Crystal", description: "Transparent glasshouse structures, cascading crystal chandeliers, and fragrant white tuberose floral ceilings." },
      { title: "Boho Chic Farmhouse Garden", description: "Pampas grass, warm fairy lights, macramé arches, and rustic wooden dining tables set amidst sprawling greenery." },
    ],
    images: [
      { image: "/img/wedding-gallery-1.png", title: "Royal Mandap Décor" },
      { image: "/img/wedding-gallery-2.png", title: "Glasshouse Sangeet" },
      { image: "/img/wedding-gallery-3.png", title: "Starlit Reception" },
    ],
    is_active: true,
  },
  weather: {
    title: "Weather in Delhi for Weddings",
    seasons: [
      {
        seasonName: "Winter Season (October – March)",
        title: "October to March – Peak Wedding Season",
        description: "Delhi's winter is legendary for weddings. Crisp cool afternoons and romantic chilly evenings (10°C - 22°C) make it ideal for sprawling farmhouse lawns, outdoor pheras, and bonfire cocktail galas.",
        tags: ["Best Season", "Outdoor Lawns", "Farmhouse Weddings"],
        badges: ["Best Weather", "Peak Season"],
      },
      {
        seasonName: "Spring Season (February – April)",
        title: "February to April – Pleasant & Blooming",
        description: "Pleasant sunshine and blooming gardens across Delhi NCR create radiant backdrops for day mehendi parties and evening sangeets with comfortable temperatures (18°C - 28°C).",
        tags: ["Garden Weddings", "Floral Mehendi", "Comfortable"],
        badges: ["Garden Weddings", "Pleasant Weather"],
      },
      {
        seasonName: "Summer & Monsoon (May – September)",
        title: "May to September – Grand Indoor Banquets",
        description: "Warm weather is best paired with Delhi's ultra-luxurious 5-star air-conditioned ballrooms, indoor convention centres, and opulent hotel banquets with exceptional off-season value.",
        tags: ["Indoor Banquets", "AC Ballrooms", "Value Deals"],
        badges: ["Budget Friendly", "Indoor Banquets"],
      },
    ],
    is_active: true,
  },
  suggestedVenues: {
    title: "Suggested Venues in Delhi NCR",
    venues: [
      { name: "The Leela Palace", title: "The Leela Palace", img: "/img/fiestro-destination-5.png", rating: 4.9, rooms: "250+", capacity: "1000" },
      { name: "Taj Palace", title: "Taj Palace", img: "/img/delhi-gate.png", rating: 4.9, rooms: "400+", capacity: "2000" },
      { name: "ITC Maurya", title: "ITC Maurya", img: "/img/fiestro-destination-3.png", rating: 4.8, rooms: "430+", capacity: "1500" },
    ],
    is_active: true,
  },
  shopping: {
    title: "Wedding Shopping in Delhi",
    subtitle: "Delhi is the bridal shopping capital of India, housing historic couture bazaars, celebrity designer flagships, and artisanal jewelry havens.",
    items: [
      { title: "Bridal Lehengas & Couture", locationTag: "Chandni Chowk", location: "Chandni Chowk", img: "/img/wedding-gallery-1.png" },
      { title: "Designer Pret & Trousseau", locationTag: "Shahpur Jat", location: "Shahpur Jat", img: "/img/wedding-gallery-2.png" },
      { title: "Luxury Designer Flagships", locationTag: "Mehrauli", location: "Mehrauli", img: "/img/wedding-gallery-3.png" },
      { title: "Polki & Kundan Fine Jewelry", locationTag: "Karol Bagh", location: "Karol Bagh", img: "/img/wedding-gallery-2.png" },
    ],
    is_active: true,
  },
  typesOfWedding: {
    title: "Types Of Wedding We Plan in Delhi",
    subtitle: "From lavish 5-star ballroom receptions and expansive farmhouse sangeet galas to intimate heritage ceremonies, we bring your vision to life.",
    wedding_types: [
      { cursive: "Luxury Farmhouse", serif: "Wedding", img: "/img/fiestro-destination-5.png", type: "farmhouse" },
      { cursive: "5-Star Hotel", serif: "Wedding", img: "/img/delhi-gate.png", type: "luxury-hotel" },
      { cursive: "Heritage Estate", serif: "Wedding", img: "/img/fiestro-destination-3.png", type: "heritage" },
      { cursive: "Intimate Boutique", serif: "Wedding", img: "/img/wedding-gallery-2.png", type: "intimate" },
    ],
    is_active: true,
  },
  placesToVisit: {
    title: "Places to Visit in Delhi for Wedding Guests",
    places: [
      {
        title: "India Gate & Kartavya Path",
        desc: "The iconic sandstone war memorial arch surrounded by lush manicured lawns and stunning evening illumination.",
        img: "/img/delhi-gate.png",
      },
      {
        title: "Qutub Minar & Mehrauli Heritage Complex",
        desc: "A UNESCO World Heritage soaring minaret surrounded by ancient architectural ruins and chic designer cafes.",
        img: "/img/wedding-gallery-1.png",
      },
      {
        title: "Humayun's Tomb",
        desc: "A breathtaking precursor to the Taj Mahal, set within magnificent Persian charbagh gardens in Central Delhi.",
        img: "/img/wedding-gallery-3.png",
      },
    ],
    is_active: true,
  },
  whyChooseFiestro: {
    title: "Why Choose Fiestro for Your Delhi Wedding?",
    subtitle: "With decades of combined event leadership, premium partnerships with Delhi NCR's top hotels and farmhouses, and flawless on-ground coordination.",
    features: [
      {
        title: "Elite Delhi Venue Partnerships",
        description: "Priority booking access and preferred rates across Delhi NCR's premier 5-star hotels, luxury farmhouses, and heritage lawns.",
      },
      {
        title: "Celebrity Décor & Set Production",
        description: "Custom stage architecture, imported floral installations, concert-grade acoustic engineering, and breathtaking lighting.",
      },
      {
        title: "VVIP Hospitality & Fleet Logistics",
        description: "Comprehensive airport transfers from DEL Terminal 3, luxury convoy escorts, luggage tags, and dedicated guest concierge desks.",
      },
      {
        title: "Master Culinary & Bar Management",
        description: "Collaborations with Michelin-starred chefs, authentic royal Mughlai master-cooks, and artisanal mixologists.",
      },
    ],
    is_active: true,
  },
  faqs: {
    title: "Frequently Asked Questions",
    faqs: [
      {
        question: "Why choose Delhi NCR for a destination wedding?",
        answer: "Delhi NCR offers India's best airport connectivity, an extraordinary selection of 5-star luxury hotels, sprawling farmhouses with no sound restrictions, the country's finest culinary talent, and world-class bridal shopping.",
      },
      {
        question: "What is the best season to get married in Delhi?",
        answer: "The winter months from October to March are the most coveted, offering crisp sunny afternoons and cool romantic nights ideal for outdoor farmhouse lawns and starlit pheras.",
      },
      {
        question: "Can Fiestro Events manage guest hospitality and airport transfers in Delhi?",
        answer: "Yes, we handle complete guest concierge services including 24/7 airport meet-and-greets at IGI Airport, luxury fleet transfers, seamless hotel check-in desks, and personalized welcome hampers.",
      },
      {
        question: "How far in advance should we book Delhi wedding venues?",
        answer: "Due to high demand during the auspicious winter season, we recommend reserving top 5-star hotels and luxury Chattarpur farmhouses 6 to 12 months in advance.",
      },
    ],
    is_active: true,
  },
  reviews: {
    title: "Reviews That Speak Our Work",
    reviews: [
      {
        title: "A Spectacular Farmhouse Wedding in Delhi!",
        name: "Rohan & Sneha",
        subtitle: "Destination Wedding • Chattarpur, Delhi",
        rating: 5,
        text: "Fiestro Events produced a breathtaking 3-day wedding celebration for our families. The décor was out of a fairytale, and their team handled our 800+ guests with absolute perfection.",
        avatar: "/img/fiestro-destination-5.png",
      },
      {
        title: "Stress-Free Luxury Experience",
        name: "Kabir & Ananya",
        subtitle: "Destination Wedding • New Delhi",
        rating: 5,
        text: "Living in London, we needed a team we could completely trust on the ground in Delhi. Fiestro exceeded every expectation with vendor management, logistics, and mind-blowing décor!",
        avatar: "/img/fiestro-destination-3.png",
      },
    ],
    is_active: false,
  },
  seoFooter: {
    title: "About Fiestro Events Delhi Destination Wedding Planning",
    content: "At Fiestro Events, we curate extraordinary destination weddings in Delhi NCR. From grand 5-star hotel banquets to sprawling farmhouse extravaganzas, our passionate wedding planners bring creative brilliance, precision hospitality, and seamless execution to every moment.",
    is_active: true,
  },
};

export const DEFAULT_DESTINATION_AGRA_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding Planner in Agra",
  slug: "destination-wedding-planner-in-agra",
  seo_title: "Destination Wedding Planner in Agra | Taj Mahal Luxury Weddings | Fiestro Events",
  meta_description:
    "Plan your dream destination wedding in Agra with Fiestro Events. Taj Mahal backdrop venues, 5-star heritage hotels, royal Mughlai dining, and complete wedding planning services.",
  focus_keywords: ["destination wedding planner in agra", "wedding planner agra", "taj mahal destination wedding", "wedding venues agra"],
  canonical_url: "https://fiestroevents.com/destination-wedding-planner-in-agra",
  hero: {
    title: "Destination Wedding Planner In",
    colored_text: "Agra",
    subtitle:
      "Celebrate eternal love in the city of the Taj Mahal. Agra offers majestic Mughal grandeur, world-class 5-star heritage resorts, and royal hospitality for an unforgettable destination wedding.",
    cta_btn_text: "Plan Your Agra Wedding",
    cta_btn_link: "/contact-us",
    is_active: true,
  },
  whyChoose: {
    title: "Why Choose Agra for a Destination Wedding?",
    subtitle:
      "Known as the city of the Taj Mahal, Agra offers timeless Mughal grandeur, magnificent marble architecture, luxury heritage resorts, and world-class hospitality for an unforgettable romantic destination wedding.",
    features: [
      {
        title: "Timeless Mughal Architecture",
        description:
          "From magnificent marble monuments to beautifully landscaped gardens, Agra provides breathtaking backdrops for every wedding function. Its blend of history, elegance, and romance creates a truly one-of-a-kind celebration.",
      },
      {
        title: "World-Class Heritage Luxury Resorts",
        description:
          "Experience imperial hospitality at 5-star heritage hotels offering Taj-facing lawns, opulent ballrooms, traditional royal dining, and world-class guest concierges.",
      },
      {
        title: "Seamless Delhi NCR Highway Connectivity",
        description:
          "Located just 2 hours from Delhi NCR via the 6-lane Yamuna Expressway, making travel effortless for domestic and international wedding guests.",
      },
      {
        title: "Bespoke Royal Feasts & Guest Hospitality",
        description:
          "Delight your wedding guests with royal Mughlai banquets, live Sitar & Shehnai recitals, luxury airport transfers, and dedicated 24/7 guest concierges.",
      },
    ],
    side_image: "/img/taj-mahal.png",
    is_active: true,
  },
  subDestinationsTabs: { title: "", subtitle: "", tabs: [], is_active: false },
  howToReach: {
    title: "How to Reach Agra for Your Wedding",
    subtitle:
      "Agra is one of the most accessible destination wedding locations in North India, located just 2 hours from Delhi NCR via high-speed expressways and fast rail networks.",
    cards: [
      {
        type: "air",
        title: "By Air",
        subtitle: "Domestic & Global Flights",
        description:
          "Agra Airport (AGR) serves domestic flights, while Indira Gandhi International Airport (DEL) in Delhi (2 hours away via Yamuna Expressway) offers direct global connectivity.",
        image: "/img/by-air.png",
      },
      {
        type: "train",
        title: "By Train",
        subtitle: "High-Speed Express Trains",
        description:
          "Agra Cantt (AGC) is a major junction on main north-south rail lines, connected by high-speed Vande Bharat, Gatimaan, and Shatabdi Express trains from Delhi, Jaipur, and Mumbai.",
        image: "/img/by-train.png",
      },
      {
        type: "road",
        title: "By Road",
        subtitle: "Yamuna Expressway",
        description:
          "Agra is seamlessly connected via the 6-lane Yamuna Expressway and Agra-Lucknow Expressway. Daily luxury Volvo sleeper buses and private fleets operate from Delhi NCR.",
        image: "/img/by-bus.png",
      },
    ],
    side_image: "/img/by-air.png",
    is_active: true,
  },
  travelGuide: { title: "", subtitle: "", guide_title: "", guide_description: "", badge_image: "", badge_position: "right", is_active: false },
  venuesCarousel: {
    title: "Best Wedding Venues in Agra",
    venues: [
      {
        image: "/img/taj-mahal.png",
        title: "The Oberoi Amarvilas, Agra",
        rating: 4.9,
        linkUrl: "/venues/the-oberoi-amarvilas-agra",
        rooms_count: "102",
        capacity_text: "500",
      },
      {
        image: "/img/fiestro-destination-5.png",
        title: "ITC Mughal, Agra",
        rating: 4.8,
        linkUrl: "/venues/itc-mughal-agra",
        rooms_count: "233",
        capacity_text: "1500",
      },
      {
        image: "/img/fiestro-destination-3.png",
        title: "Taj Hotel & Convention Centre, Agra",
        rating: 4.8,
        linkUrl: "/venues/taj-hotel-convention-centre-agra",
        rooms_count: "239",
        capacity_text: "2000",
      },
      {
        image: "/img/fiestro-destination-4.png",
        title: "Courtyard by Marriott, Agra",
        rating: 4.7,
        linkUrl: "/venues/courtyard-by-marriott-agra",
        rooms_count: "189",
        capacity_text: "800",
      },
    ],
    is_active: true,
  },
  decorIdeas: {
    title: "Royal Wedding Décor Ideas in Agra",
    subtitle:
      "From Taj Mahal-inspired white marble jaali mandaps and fragrant rosewater fountains to grand Mughal garden sangeet setups.",
    themes: [
      { title: "Mughal Marble & Jaali Elegance", description: "Intricate white jaali screens, marble fountains, glowing brass mashals, and scented tuberose & jasmine canopies." },
      { title: "Imperial Shahi Shamiana", description: "Rich crimson and gold velvet drapery, antique crystal chandeliers, low royal baithak seating, and Persian rugs." },
      { title: "Garden of Paradise (Charbagh)", description: "Lush botanical walkways, cascading rose garlands, candle-lit reflecting pools, and fairy-lit tree canopies." },
    ],
    images: [
      { image: "/img/wedding-gallery-1.png", title: "Taj-Facing Mandap" },
      { image: "/img/wedding-gallery-2.png", title: "Royal Mughal Sangeet" },
      { image: "/img/wedding-gallery-3.png", title: "Shahi Shamiana Reception" },
    ],
    is_active: true,
  },
  weather: {
    title: "Weather in Agra for Weddings",
    seasons: [
      {
        seasonName: "Winter Season (October – March)",
        title: "October to March – Peak Wedding Season",
        description:
          "Crisp pleasant sunny days and cool romantic evenings (10°C - 24°C) make winter the premier season for outdoor palace lawns and Taj-facing ceremonies.",
        tags: ["Best Season", "Outdoor Lawns", "Pleasant"],
        badges: ["Best Weather", "Peak Season"],
      },
      {
        seasonName: "Spring Season (February – April)",
        title: "February to April – Blooming & Warm",
        description:
          "Breezy afternoons and blooming royal gardens provide vibrant settings for sunlit haldi & mehendi celebrations.",
        tags: ["Garden Weddings", "Floral Mehendi"],
        badges: ["Blooming Season"],
      },
      {
        seasonName: "Summer & Monsoon (May – September)",
        title: "May to September – Grand AC Ballrooms",
        description:
          "Agra's luxury 5-star convention hotels provide opulent climate-controlled ballrooms and grand indoor banquets with great seasonal packages.",
        tags: ["Indoor Banquets", "AC Ballrooms", "Value Deals"],
        badges: ["Indoor Banquets"],
      },
    ],
    is_active: true,
  },
  suggestedVenues: {
    title: "Suggested Venues in Agra",
    venues: [
      { name: "The Oberoi Amarvilas", title: "The Oberoi Amarvilas", img: "/img/taj-mahal.png", rating: 4.9, rooms: "100+", capacity: "500" },
      { name: "ITC Mughal", title: "ITC Mughal", img: "/img/fiestro-destination-5.png", rating: 4.8, rooms: "230+", capacity: "1500" },
      { name: "Taj Hotel & Convention Centre", title: "Taj Hotel & Convention Centre", img: "/img/fiestro-destination-3.png", rating: 4.8, rooms: "230+", capacity: "2000" },
    ],
    is_active: true,
  },
  shopping: {
    title: "Wedding Shopping in Agra",
    subtitle:
      "Agra is famous for artisanal marble inlay handicrafts, traditional Zardozi embroidery, leather craftsmanship, and authentic royal Petha gifting.",
    items: [
      { title: "Zardozi & Embroidered Bridal Wear", locationTag: "Kinari Bazar", location: "Kinari Bazar", img: "/img/wedding-gallery-1.png" },
      { title: "Marble Inlay Favors & Gift Keepsakes", locationTag: "Fatehabad Road", location: "Fatehabad Road", img: "/img/wedding-gallery-2.png" },
      { title: "Heritage Gold & Polki Jewelry", locationTag: "Johri Bazar Agra", location: "Johri Bazar Agra", img: "/img/wedding-gallery-3.png" },
      { title: "Authentic Agra Petha Favors", locationTag: "Sadar Bazar", location: "Sadar Bazar", img: "/img/wedding-gallery-2.png" },
    ],
    is_active: true,
  },
  typesOfWedding: {
    title: "Types Of Wedding We Plan in Agra",
    subtitle:
      "From opulent 5-star palace hotel celebrations and intimate heritage fort ceremonies to lavish banquet receptions.",
    wedding_types: [
      { cursive: "Heritage Palace", serif: "Wedding", img: "/img/taj-mahal.png", type: "heritage" },
      { cursive: "5-Star Luxury", serif: "Wedding", img: "/img/fiestro-destination-5.png", type: "luxury-hotel" },
      { cursive: "Royal Garden", serif: "Wedding", img: "/img/fiestro-destination-3.png", type: "garden" },
      { cursive: "Intimate Fort", serif: "Wedding", img: "/img/wedding-gallery-2.png", type: "intimate" },
    ],
    is_active: true,
  },
  placesToVisit: {
    title: "Places to Visit in Agra for Wedding Guests",
    places: [
      {
        title: "The Taj Mahal",
        desc: "The world's most iconic symbol of eternal love, built of pure white marble on the banks of the Yamuna River.",
        img: "/img/taj-mahal.png",
      },
      {
        title: "Agra Fort",
        desc: "A colossal red sandstone UNESCO fortress that was the main royal residence of the Mughal emperors.",
        img: "/img/wedding-gallery-1.png",
      },
      {
        title: "Mehtab Bagh",
        desc: "A historic charbagh garden complex on the opposite bank of the Yamuna, offering breathtaking sunset views of the Taj Mahal.",
        img: "/img/wedding-gallery-3.png",
      },
    ],
    is_active: true,
  },
  whyChooseFiestro: {
    title: "Why Choose Fiestro for Your Agra Wedding?",
    subtitle:
      "With established partnerships across Agra's top 5-star hotels, expert local knowledge, and flawless on-ground coordination.",
    features: [
      {
        title: "Preferred Luxury Hotel Access",
        description:
          "Exclusive room block rates and priority lawn bookings at Oberoi Amarvilas, ITC Mughal, Taj Convention Centre, and Courtyard Marriott.",
      },
      {
        title: "Mughal Heritage Décor & Sets",
        description:
          "Bespoke marble-inspired setups, royal shamianas, custom floral mandaps, and concert-grade lighting production.",
      },
      {
        title: "Seamless Express Highway Logistics",
        description:
          "Coordinated luxury coach convoys and airport transfers from Delhi IGI Airport via Yamuna Expressway directly to guest hotels.",
      },
      {
        title: "Royal Hospitality & Guest Care",
        description:
          "24/7 dedicated guest concierge, traditional Shehnai welcomes, personalized room hampers, and guided city tours.",
      },
    ],
    is_active: true,
  },
  faqs: {
    title: "Frequently Asked Questions",
    faqs: [
      {
        question: "Can we have a wedding ceremony inside the Taj Mahal complex?",
        answer:
          "Commercial wedding ceremonies are not permitted inside government monuments, but Agra boasts several premier 5-star hotels and luxury resorts featuring stunning unobstructed views of the Taj Mahal from their wedding lawns and terraces.",
      },
      {
        question: "How far is Agra from Delhi Airport for international guests?",
        answer:
          "Agra is located approximately 200 km from Indira Gandhi International Airport (DEL) in Delhi, reachable in just 2.5 to 3 hours via the smooth 6-lane Yamuna Expressway. We arrange luxury fleet transfers directly from the airport.",
      },
      {
        question: "What is the best time of year for an Agra destination wedding?",
        answer:
          "The ideal months are October through March when the weather is pleasantly sunny during the day (18°C - 24°C) and cool at night, perfect for outdoor lawns and pheras.",
      },
      {
        question: "How far in advance should we plan our Agra destination wedding?",
        answer:
          "We recommend booking Agra venues 6 to 10 months in advance, especially for popular winter auspicious wedding dates (Saaya).",
      },
    ],
    is_active: true,
  },
  reviews: {
    title: "Reviews That Speak Our Work",
    reviews: [
      {
        title: "A Fairytale Taj Mahal Wedding!",
        name: "Aman & Divya",
        subtitle: "Destination Wedding • Agra",
        rating: 5,
        text: "Having our wedding in Agra with the Taj backdrop was a childhood dream. Fiestro Events executed everything flawlessly, from hospitality to the breathtaking Mughal décor!",
        avatar: "/img/fiestro-destination-5.png",
      },
      {
        title: "Exceptional Service & Logistics",
        name: "Siddharth & Priya",
        subtitle: "Destination Wedding • Agra",
        rating: 5,
        text: "Our guests arrived from London and Mumbai via Delhi. Fiestro handled all highway transfers and hotel coordination effortlessly. Highly recommended!",
        avatar: "/img/fiestro-destination-3.png",
      },
    ],
    is_active: false,
  },
  seoFooter: {
    title: "About Fiestro Events Agra Destination Wedding Planning",
    content:
      "Fiestro Events is India's leading destination wedding planner, curating bespoke royal celebrations across Agra. From Taj-view heritage resorts and grand Mughal garden sangeets to seamless guest logistics, our team transforms your dream wedding into an unforgettable reality.",
    is_active: true,
  },
};

export const DEFAULT_DESTINATION_RANTHAMBORE_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding Planner in Ranthambore",
  slug: "destination-wedding-planner-in-ranthambore",
  seo_title: "Destination Wedding Planner in Ranthambore | Luxury Jungle & Palace Weddings | Fiestro Events",
  meta_description:
    "Plan an extraordinary destination wedding in Ranthambore with Fiestro Events. Luxury 5-star wildlife resorts, heritage palace venues, tiger safari experiences, and bespoke royal hospitality.",
  focus_keywords: ["destination wedding planner in ranthambore", "wedding planner ranthambore", "ranthambore destination wedding", "luxury jungle wedding ranthambore", "wedding venues ranthambore"],
  canonical_url: "https://fiestroevents.com/destination-wedding-planner-in-ranthambore",
  hero: {
    title: "Destination Wedding Planner In",
    colored_text: "Ranthambore",
    subtitle:
      "Celebrate your love amidst royal wilderness and majestic Aravali landscapes. Ranthambore offers 5-star luxury jungle resorts, royal heritage tents, historic fortress backdrops, and unforgettable tiger safari hospitality.",
    cta_btn_text: "Plan Your Ranthambore Wedding",
    cta_btn_link: "/contact-us",
    is_active: true,
  },
  whyChoose: {
    title: "Why Choose Ranthambore for a Destination Wedding?",
    subtitle:
      "Combining raw wilderness charm, 5-star luxury heritage resorts, historic fortress backdrops, and authentic Rajasthani hospitality, Ranthambore offers an extraordinary safari-inspired wedding experience.",
    features: [
      {
        title: "Royal Wildlife & Forest Sanctuaries",
        description:
          "Exchange vows surrounded by pristine tiger reserves, lush Aravalli hills, ancient banyan trees, and majestic heritage fortress ruins.",
      },
      {
        title: "5-Star Luxury Jungle Resorts & Camps",
        description:
          "Host imperial nuptials at world-class 5-star wilderness resorts, royal tented camps, open amphitheaters, and private poolside lawns.",
      },
      {
        title: "Authentic Rajasthani Hospitality & Feasts",
        description:
          "Delight your wedding guests with royal Marwari culinary delicacies, live acoustic folk recitals, bonfire cocktail nights, and jungle safari excursions.",
      },
      {
        title: "Pleasant Autumn & Winter Wedding Climate",
        description:
          "Enjoy crisp sunny winter afternoons and starlit open-air jungle evenings from October through March, ideal for sangeet celebrations and gala mandaps.",
      },
      {
        title: "Unique Exotic Pre-Wedding Backdrops",
        description:
          "Capture unforgettable pre-wedding memories against historic Ranthambore Fort walls, serene lakes, and scenic wilderness landscapes.",
      },
      {
        title: "Easy Airport & Express Rail Access",
        description:
          "Conveniently accessible via Jaipur International Airport (JAI) and Sawai Madhopur Junction (WM) with superfast rail links from Delhi and Mumbai.",
      },
    ],
    side_image: "/img/beach-img.png",
    is_active: true,
  },
  subDestinationsTabs: {
    title: "Fiestro Experiences in Ranthambore",
    subtitle:
      "From royal jungle tent setups to bespoke safari itineraries for wedding guests, we plan luxury wilderness celebrations in Ranthambore.",
    tabs: [],
    is_active: false,
  },
  howToReach: {
    title: "How to Reach Ranthambore for Your Wedding",
    subtitle:
      "Ranthambore is well-connected through major aviation, superfast rail, and expressway networks from Delhi, Mumbai, and Jaipur.",
    cards: [
      {
        type: "air",
        title: "By Air",
        subtitle: "Domestic & Global Flights",
        description:
          "Jaipur International Airport (JAI) is the nearest major airport, located approx 160 km from Ranthambore, offering daily direct flights from Delhi, Mumbai, Bengaluru, and Hyderabad.",
        image: "/img/by-air.png",
      },
      {
        type: "train",
        title: "By Train",
        subtitle: "Superfast Express Trains",
        description:
          "Sawai Madhopur Junction (WM) is located just 10 km from Ranthambore, serving as a primary rail hub on the Delhi-Mumbai line with superfast Rajdhani, Vande Bharat, and Shatabdi trains.",
        image: "/img/by-train.png",
      },
      {
        type: "road",
        title: "By Road",
        subtitle: "Expressway & Highway Convoys",
        description:
          "Ranthambore is connected by smooth state and national highways (NH552 & Delhi-Mumbai Expressway). Luxury private cabs, Volvo buses, and self-drive cars operate daily from Jaipur and Delhi NCR.",
        image: "/img/by-bus.png",
      },
    ],
    side_image: "/img/ranthambore-landscape.png",
    is_active: true,
  },
  travelGuide: { title: "", subtitle: "", guide_title: "", guide_description: "", badge_image: "", badge_position: "right", is_active: false },
  venuesCarousel: {
    title: "Best Wedding Venues in Ranthambore",
    venues: [
      {
        image: "/img/fiestro-destination-5.png",
        title: "The Oberoi Vanyavilas Wildlife Resort",
        rating: 4.9,
        linkUrl: "/venues/the-oberoi-vanyavilas-ranthambore",
        rooms_count: "25+",
        capacity_text: "300",
      },
      {
        image: "/img/delhi-gate.png",
        title: "Aman-i-Khas Ranthambore",
        rating: 4.9,
        linkUrl: "/venues/aman-i-khas-ranthambore",
        rooms_count: "10+",
        capacity_text: "150",
      },
      {
        image: "/img/fiestro-destination-3.png",
        title: "Nahargarh Ranthambore",
        rating: 4.8,
        linkUrl: "/venues/nahargarh-ranthambore",
        rooms_count: "68+",
        capacity_text: "800",
      },
      {
        image: "/img/fiestro-destination-4.png",
        title: "Sawai Vilas Ranthambore",
        rating: 4.8,
        linkUrl: "/venues/sawai-vilas-ranthambore",
        rooms_count: "60+",
        capacity_text: "600",
      },
    ],
    is_active: true,
  },
  decorIdeas: {
    title: "Luxury Wedding Décor Ideas in Ranthambore",
    subtitle:
      "From royal jungle safari tent setups and candlelit wilderness amphitheaters to grand Rajasthani palace courtyard pheras.",
    themes: [
      { title: "Safari Chic & Bohemian Jungle", description: "Rustic wooden pergolas, pampas grass, warm incandescent bulb canopies, and bespoke animal-print accents." },
      { title: "Royal Rajasthani Heritage Shahi Shamiana", description: "Hand-block printed tents, brass lanterns, marigold floral cascades, and traditional floor seating with bolsters." },
      { title: "Candlelit Wilderness Amphitheater", description: "Step-well styled stone amphitheater mandaps adorned with hundreds of glowing earthen diyas and hanging white mogra tassels." },
    ],
    images: [
      { image: "/img/wedding-gallery-1.png", title: "Safari Lawn Mandap" },
      { image: "/img/wedding-gallery-2.png", title: "Starlit Jungle Sangeet" },
      { image: "/img/wedding-gallery-3.png", title: "Royal Fort Reception" },
    ],
    is_active: true,
  },
  weather: {
    title: "Weather in Ranthambore for Weddings",
    seasons: [
      {
        seasonName: "Winter Season (October – March)",
        title: "October to March – Peak Wedding Season",
        description:
          "Crisp sunny afternoons and cool romantic evenings (10°C - 25°C) make winter the premier season for outdoor jungle lawns, starlit sangeets, and bonfires.",
        tags: ["Best Season", "Outdoor Lawns", "Pleasant"],
        badges: ["Best Weather", "Peak Season"],
      },
      {
        seasonName: "Spring Season (February – April)",
        title: "February to April – Warm & Breezy",
        description:
          "Warm afternoons and pleasant evenings create glowing backdrops for pool parties, daytime haldi functions, and sundowner cocktails.",
        tags: ["Pool Parties", "Warm Evenings"],
        badges: ["Pleasant Season"],
      },
      {
        seasonName: "Summer & Monsoon (May – September)",
        title: "May to September – National Park Closed / Value Season",
        description:
          "The core national park closes during monsoon (July-Sept). Luxury resorts offer great value packages for grand indoor ballroom and banquet weddings.",
        tags: ["Value Deals", "Indoor Banquets"],
        badges: ["Value Season"],
      },
    ],
    is_active: true,
  },
  suggestedVenues: {
    title: "Suggested Venues in Ranthambore",
    venues: [
      { name: "The Oberoi Vanyavilas", title: "The Oberoi Vanyavilas", img: "/img/fiestro-destination-5.png", rating: 4.9, rooms: "25+", capacity: "300" },
      { name: "Nahargarh Ranthambore", title: "Nahargarh Ranthambore", img: "/img/fiestro-destination-3.png", rating: 4.8, rooms: "68+", capacity: "800" },
      { name: "Sawai Vilas Ranthambore", title: "Sawai Vilas Ranthambore", img: "/img/fiestro-destination-4.png", rating: 4.8, rooms: "60+", capacity: "600" },
    ],
    is_active: true,
  },
  shopping: {
    title: "Wedding Shopping & Souvenirs in Ranthambore",
    subtitle:
      "Discover famous local handicrafts, authentic tiger craft souvenirs, Dastkar Ranthambhore textiles, and traditional Rajasthani bandhej trousseau.",
    items: [
      { title: "Dastkar Handblock & Embroidered Textiles", locationTag: "Dastkar Ranthambhore", location: "Dastkar Ranthambhore", img: "/img/wedding-gallery-1.png" },
      { title: "Local Handicrafts & Wooden Carvings", locationTag: "Sawai Madhopur Village", location: "Sawai Madhopur Village", img: "/img/wedding-gallery-2.png" },
      { title: "Authentic Rajasthani Spices & Sweets", locationTag: "Bazaria Main Market", location: "Bazaria Main Market", img: "/img/wedding-gallery-3.png" },
      { title: "Handmade Pottery & Miniature Paintings", locationTag: "Craft Centers", location: "Craft Centers", img: "/img/wedding-gallery-2.png" },
    ],
    is_active: true,
  },
  typesOfWedding: {
    title: "Types Of Wedding We Plan in Ranthambore",
    subtitle:
      "From royal luxury tented encampments and palace-fort heritage celebrations to intimate wildlife nature retreats.",
    wedding_types: [
      { cursive: "Luxury Tented", serif: "Wedding", img: "/img/fiestro-destination-5.png", type: "tented" },
      { cursive: "Fort & Palace", serif: "Wedding", img: "/img/delhi-gate.png", type: "palace" },
      { cursive: "Wilderness Resort", serif: "Wedding", img: "/img/fiestro-destination-3.png", type: "resort" },
      { cursive: "Intimate Eco-Luxury", serif: "Wedding", img: "/img/wedding-gallery-2.png", type: "intimate" },
    ],
    is_active: true,
  },
  placesToVisit: {
    title: "Places to Visit in Ranthambore for Wedding Guests",
    places: [
      {
        title: "Ranthambore National Park Safari",
        desc: "World-famous royal tiger reserve offering morning and afternoon open-top gypsy wildlife safaris.",
        img: "/img/fiestro-destination-5.png",
      },
      {
        title: "Historic Ranthambore Fort",
        desc: "A UNESCO World Heritage 10th-century fortress situated atop a 700-ft high hill with commanding views of the wilderness.",
        img: "/img/delhi-gate.png",
      },
      {
        title: "Trinetra Ganesha Temple",
        desc: "One of Rajasthan's oldest sacred shrines situated inside Ranthambore Fort, traditionally where the first wedding invitation is sent.",
        img: "/img/wedding-gallery-1.png",
      },
      {
        title: "Padam Talao & Jogi Mahal",
        desc: "Scenic water reservoir covered with water lilies, surrounded by ancient hunting lodges and giant banyan trees.",
        img: "/img/wedding-gallery-3.png",
      },
    ],
    is_active: true,
  },
  whyChooseFiestro: {
    title: "Why Choose Fiestro for Your Ranthambore Wedding?",
    subtitle:
      "End-to-end luxury wedding planning, priority venue bookings, safari coordination, and authentic Rajasthani hospitality.",
    features: [
      {
        title: "Premier Resort Partnerships",
        description:
          "Preferred booking rates and exclusive lawn availability across Oberoi Vanyavilas, Nahargarh, Sawai Vilas, and Anuraga Palace.",
      },
      {
        title: "Bespoke Safari & Guest Concierge",
        description:
          "Complete safari zone bookings, airport convoy transfers from Jaipur, and personalized welcome hampers for guests.",
      },
      {
        title: "Royal Wilderness Set Production",
        description:
          "Eco-sensitive luxury sets, acoustic stage engineering, custom lighting, and royal shahi shamianas.",
      },
      {
        title: "Gourmet Marwari & Global Catering",
        description:
          "Authentic Rajasthani royal banquets, live barbecue bonfire stations, and bespoke international wedding buffets.",
      },
    ],
    is_active: true,
  },
  faqs: {
    title: "Frequently Asked Questions",
    faqs: [
      {
        question: "Can wedding guests go on tiger safaris during the wedding?",
        answer:
          "Yes! We coordinate advance morning and afternoon gypsy or canter safari bookings across designated zones for wedding guests without disrupting ceremonies.",
      },
      {
        question: "How do wedding guests reach Ranthambore from Delhi or Mumbai?",
        answer:
          "Guests can fly into Jaipur International Airport (2.5 - 3 hours by luxury fleet) or take superfast Rajdhani/Shatabdi express trains directly to Sawai Madhopur Junction (15 mins from hotels).",
      },
      {
        question: "Are there noise restrictions in Ranthambore due to the national park?",
        answer:
          "Most luxury resorts are situated in the buffer eco-tourism zones where outdoor music is permitted until 10:00 PM, after which celebrations smoothly transition into indoor soundproof ballrooms.",
      },
      {
        question: "What is the best season to get married in Ranthambore?",
        answer:
          "October to March is ideal, offering crisp sunny daytime temperatures and cool, romantic starlit evenings perfect for outdoor bonfires and lawns.",
      },
    ],
    is_active: true,
  },
  reviews: {
    title: "Reviews That Speak Our Work",
    reviews: [
      {
        title: "An Unforgettable Jungle Palace Wedding!",
        name: "Kunal & Shreya",
        subtitle: "Destination Wedding • Ranthambore",
        rating: 5,
        text: "Having our wedding at Nahargarh Ranthambore with Fiestro was pure magic! The safari arrangements for guests and the candlelit amphitheater mandap were breathtaking.",
        avatar: "/img/fiestro-destination-5.png",
      },
      {
        title: "Flawless Planning & Hospitality",
        name: "Varun & Meera",
        subtitle: "Destination Wedding • Ranthambore",
        rating: 5,
        text: "Our guests traveled from the US and Delhi. Fiestro handled all expressway transport, hotel check-ins, and stunning decor flawlessly.",
        avatar: "/img/fiestro-destination-3.png",
      },
    ],
    is_active: false,
  },
  seoFooter: {
    title: "About Fiestro Events Ranthambore Destination Wedding Planning",
    content:
      "At Fiestro Events, we design and execute extraordinary destination weddings across Ranthambore. Combining royal heritage elegance with pristine jungle wilderness, our dedicated planners handle every detail—from luxury resort bookings and eco-sensitive décor to private safaris and seamless logistics.",
    is_active: true,
  },
};

export const DEFAULT_DESTINATION_RISHIKESH_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding Planner in Rishikesh",
  slug: "destination-wedding-planner-in-rishikesh",
  seo_title: "Destination Wedding Planner in Rishikesh | Luxury Riverside Weddings | Fiestro Events",
  meta_description:
    "Plan your serene riverside destination wedding in Rishikesh with Fiestro Events. Luxury Ganga view resorts, spiritual Ganga Aarti mandap, and bespoke planning.",
  focus_keywords: [
    "destination wedding planner in rishikesh",
    "rishikesh destination wedding",
    "riverside wedding rishikesh",
    "wedding venues in rishikesh",
    "taj rishikesh wedding",
  ],
  canonical_url: "https://fiestroevents.com/destination-wedding-planner-in-rishikesh",
  hero: {
    title: "Destination Wedding Planner In",
    colored_text: "Rishikesh",
    subtitle:
      "Host your dream destination wedding in the spiritual capital of the Himalayas. Experience serene Ganges views, sacred riverside pheras, luxury Himalayan resorts, and unforgettable memories crafted to perfection by Fiestro Events.",
    cta_btn_text: "Plan Your Rishikesh Wedding",
    cta_btn_link: "/contact-us",
    is_active: true,
  },
  whyChoose: {
    title: "Why Choose Rishikesh for a Destination Wedding?",
    subtitle:
      "Nestled along the holy Ganges amidst the Himalayan foothills, Rishikesh blends divine spirituality with world-class luxury resorts, breathtaking river vistas, and tranquil mountain vibes for an extraordinary wedding celebration.",
    side_image: "/img/mussorie-img-anout-card.png",
    is_active: true,
    features: [
      {
        title: "Sacred Ganges Riverside Mandaps",
        description:
          "Exchange eternal vows against the tranquil turquoise waters of the holy Ganga with sacred Vedic chants and divine sunset Aarti reflections.",
        image: "/img/delhi-gate.png",
      },
      {
        title: "5-Star Himalayan Luxury Resorts",
        description:
          "Celebrate in opulence across premier luxury resorts like Taj Rishikesh, Aloha on the Ganges, and riverside retreat lawns offering world-class hospitality.",
        image: "/img/jaisalmer-killa.png",
      },
      {
        title: "Holistic Wellness & Spiritual Aura",
        description:
          "Treat your wedding guests to rejuvenating Ayurvedic spa therapies, morning Ganga-side yoga sessions, and authentic traditional satvik banquet feasts.",
        image: "/img/wedding-gallery-2.png",
      },
      {
        title: "Effortless Airport & Rail Connectivity",
        description:
          "Located just 20 km from Dehradun's Jolly Grant Airport (DED) and connected by Vande Bharat express trains and smooth 4-lane expressways from Delhi NCR.",
        image: "/img/fiestro-destination-5.png",
      },
    ],
  },
  subDestinationsTabs: {
    title: "Discover Wedding Venues in Rishikesh",
    subtitle: "From riverside terraces to mountain retreats, explore sublime celebration settings.",
    is_active: false,
    tabs: [],
  },
  howToReach: {
    title: "How to Reach Rishikesh for Your Wedding",
    subtitle:
      "Convenient flight, rail, and expressway connectivity ensures effortless travel for your wedding guests.",
    cards: [
      {
        type: "road",
        title: "By Bus",
        subtitle: "Delhi-Meerut & NH334 Expressway",
        description:
          "Rishikesh is linked by smooth 4-lane expressways (NH334 & Delhi-Meerut Expressway). Daily luxury Volvo sleeper buses and private fleets operate directly from New Delhi.",
        image: "/img/by-bus.png",
      },
      {
        type: "train",
        title: "By Train",
        subtitle: "Yog Nagari Rishikesh & Haridwar Jn",
        description:
          "Yog Nagari Rishikesh (YNRK) and Haridwar Junction (HW - 25 km away) connect the region with high-speed Vande Bharat and Shatabdi Express trains operating daily from Delhi NCR.",
        image: "/img/by-train.png",
      },
      {
        type: "air",
        title: "By Air",
        subtitle: "Jolly Grant Airport Dehradun (20 km)",
        description:
          "Jolly Grant Airport in Dehradun (DED) is just 20 km (30 mins drive) from Rishikesh, offering daily direct nonstop flights connecting Delhi, Mumbai, Bengaluru, and major Indian cities.",
        image: "/img/by-air.png",
      },
    ],
    side_image: "/img/udaipur-forest-img.png",
    is_active: true,
  },
  travelGuide: {
    title: "Rishikesh Travel Guide",
    subtitle: "Everything you need to know about traveling to Rishikesh.",
    guide_title: "",
    guide_description: "",
    badge_image: "",
    badge_position: "right",
    is_active: false,
  },
  venuesCarousel: {
    title: "Best Wedding Venues in Rishikesh",
    venues: [
      {
        image: "/img/fiestro-destination-5.png",
        title: "Taj Rishikesh Resort & Spa",
        rating: 4.9,
        linkUrl: "/venues/taj-rishikesh",
        rooms_count: "79+",
        capacity_text: "600+",
      },
      {
        image: "/img/fiestro-destination-4.png",
        title: "The Roseate Ganges",
        rating: 4.8,
        linkUrl: "/venues/the-roseate-ganges",
        rooms_count: "35+",
        capacity_text: "300+",
      },
      {
        image: "/img/fiestro-destination-3.png",
        title: "Aloha On The Ganges",
        rating: 4.7,
        linkUrl: "/venues/aloha-on-the-ganges",
        rooms_count: "120+",
        capacity_text: "800+",
      },
      {
        image: "/img/fiestro-destination-2.png",
        title: "Ananda in the Himalayas",
        rating: 4.9,
        linkUrl: "/venues/ananda-in-the-himalayas",
        rooms_count: "78+",
        capacity_text: "400+",
      },
    ],
    is_active: true,
  },
  decorIdeas: {
    title: "Royal & Sacred Wedding Décor Ideas in Rishikesh",
    subtitle:
      "From glowing floating diyas on the Ganga to rustic Himalayan floral canopies and sacred mandaps.",
    themes: [
      {
        title: "Sacred Ganges Mandap",
        description:
          "Open-air floral mandaps elevated over pristine riverside decks with brass bells and marigold accents.",
      },
      {
        title: "Ganga Aarti Inspired Sangeet",
        description:
          "Acoustic flute melodies, thousand glowing temple diyas, and authentic riverfront candlelit ambiance.",
      },
      {
        title: "Pine Foothills Boho Haldi",
        description:
          "Lush botanical florals, cane furniture, fairy lights, and cheerful yellow marigold curtains.",
      },
    ],
    images: [
      { image: "/img/wedding-gallery-1.png", title: "Riverside Mandap" },
      { image: "/img/wedding-gallery-2.png", title: "Sunset Aarti Sangeet" },
      { image: "/img/wedding-gallery-3.png", title: "Mountain Boho Haldi" },
      { image: "/img/wedding-gallery-4.png", title: "Starlit Reception" },
    ],
    is_active: true,
  },
  weather: {
    title: "Weather in Rishikesh for Weddings",
    seasons: [
      {
        seasonName: "Winter Season (October – March)",
        title: "October to March – Peak Wedding Season",
        description:
          "Pleasant sunshine in afternoons and crisp cool evenings (10°C - 26°C), ideal for open riverside mandaps and starlit cocktail receptions.",
        tags: ["Best Season", "Riverside Mandaps", "Pleasant"],
        badges: ["Best Weather", "Peak Season"],
      },
      {
        seasonName: "Summer Season (April – June)",
        title: "April to June – Warm & Breezy",
        description:
          "Warm mountain mornings and breezy riverfront evenings, perfect for sunset pheras and indoor banquet festivities.",
        tags: ["Sunset Pheras", "Warm Evenings"],
        badges: ["Popular Season"],
      },
      {
        seasonName: "Monsoon Season (July – September)",
        title: "July to September – Lush Hills & Off-Season Deals",
        description:
          "Lush green Himalayan hills and mist-covered river valleys with discounted luxury indoor resort celebrations.",
        tags: ["Value Deals", "Indoor Banquets"],
        badges: ["Value Season"],
      },
    ],
    is_active: true,
  },
  suggestedVenues: {
    title: "Suggested Venues in Rishikesh",
    venues: [
      {
        name: "Taj Rishikesh Resort & Spa",
        title: "Taj Rishikesh Resort & Spa",
        img: "/img/fiestro-destination-5.png",
        rating: 4.9,
        rooms: "79",
        capacity: "600",
      },
      {
        name: "Aloha On The Ganges",
        title: "Aloha On The Ganges",
        img: "/img/fiestro-destination-3.png",
        rating: 4.8,
        rooms: "120",
        capacity: "800",
      },
    ],
    is_active: true,
  },
  shopping: {
    title: "Wedding Shopping in Rishikesh & Dehradun",
    subtitle:
      "From traditional bridal silks and Pahadi jewelry to handcrafted spiritual wedding favors.",
    items: [
      {
        title: "Laxman Jhula & Tapovan Spiritual Favors",
        locationTag: "Laxman Jhula",
        location: "Laxman Jhula",
        img: "/img/wedding-gallery-1.png",
      },
      {
        title: "Traditional Bridal Silk & Pahadi Jewelry",
        locationTag: "Paltan Bazaar Dehradun",
        location: "Paltan Bazaar Dehradun",
        img: "/img/wedding-gallery-2.png",
      },
      {
        title: "Designer Bridal Wear & Sherwanis",
        locationTag: "Rajpur Road Dehradun",
        location: "Rajpur Road Dehradun",
        img: "/img/wedding-gallery-3.png",
      },
    ],
    is_active: true,
  },
  typesOfWedding: {
    title: "Types Of Wedding We Plan in Rishikesh",
    subtitle:
      "From Vedic riverside pheras and luxury 5-star mountain resorts to intimate wellness retreats.",
    wedding_types: [
      {
        cursive: "Vedic Riverside",
        serif: "Wedding",
        img: "/img/types-wedding-1.png",
        type: "vedic",
      },
      {
        cursive: "Luxury Resort",
        serif: "Wedding",
        img: "/img/types-wedding-2.png",
        type: "resort",
      },
      {
        cursive: "Intimate Foothill",
        serif: "Wedding",
        img: "/img/types-wedding-3.png",
        type: "intimate",
      },
      {
        cursive: "Spiritual Wellness",
        serif: "Wedding",
        img: "/img/types-wedding-4.png",
        type: "wellness",
      },
    ],
    is_active: true,
  },
  placesToVisit: {
    title: "Places to Visit in Rishikesh During Your Wedding",
    places: [
      {
        title: "Triveni Ghat Evening Aarti",
        desc: "A magnificent spiritual spectacle of glowing butter lamps, Vedic chants, and sacred bells on the Ganges riverfront.",
        img: "/img/wedding-gallery-1.png",
      },
      {
        title: "Beatles Ashram (Chaurasi Kutia)",
        desc: "Iconic historic meditation ashram adorned with vibrant graffiti murals and serene forested walking trails.",
        img: "/img/wedding-gallery-2.png",
      },
      {
        title: "Neer Garh Waterfall",
        desc: "Picturesque cascading freshwater waterfall in the mountains, popular for pre-wedding couple photography.",
        img: "/img/wedding-gallery-3.png",
      },
      {
        title: "Ram Jhula & Suspension Bridges",
        desc: "Legendary historic suspension bridges offering panoramic 360-degree vistas of the emerald Ganga and ashrams.",
        img: "/img/wedding-gallery-4.png",
      },
    ],
    is_active: true,
  },
  whyChooseFiestro: {
    title: "Why Choose Fiestro for Your Rishikesh Wedding Planning?",
    subtitle:
      "With local destination expertise, premium resort tie-ups, and meticulous logistics, we create unforgettable celebrations.",
    features: [
      {
        title: "Exclusive Riverfront & Luxury Resort Access",
        description:
          "Special negotiated room rates, prime banquet lawn allocations, and permits for sacred riverside mandaps.",
      },
      {
        title: "End-to-End Hospitality & Dehradun Transfers",
        description:
          "Dedicated logistics team managing airport pickups from Jolly Grant (DED), luxury shuttles, and guest check-ins.",
      },
      {
        title: "Authentic Vedic Priests & Sacred Aarti Setups",
        description:
          "Direct coordination with revered Vedic scholars and local ashram priests for meaningful spiritual ceremonies.",
      },
      {
        title: "Bespoke Décor & Weather-Proof Planning",
        description:
          "Creative floral installations, eco-conscious décor, sound regulations compliance, and backup all-weather venues.",
      },
    ],
    is_active: true,
  },
  faqs: {
    title: "Frequently Asked Questions About Rishikesh Weddings",
    is_active: true,
    faqs: [
      {
        question: "What is the average cost of a destination wedding in Rishikesh?",
        answer:
          "A destination wedding in Rishikesh typically ranges from ₹25 Lakhs to ₹75 Lakhs for 100-150 guests depending on hotel category (4-star vs 5-star luxury resorts like Taj or Aloha), décor intricacy, and event duration.",
      },
      {
        question: "Which is the best time of year to get married in Rishikesh?",
        answer:
          "October to March offers ideal cool, pleasant weather with crisp blue skies. April and May are also popular for scenic evening riverside ceremonies.",
      },
      {
        question: "How far is Rishikesh from the nearest airport?",
        answer:
          "Dehradun's Jolly Grant Airport (DED) is only 20 km (about 30 minutes drive) from Rishikesh, with multiple daily nonstop flights from Delhi, Mumbai, Bengaluru, and Hyderabad.",
      },
      {
        question: "Can we have an open-air mandap right on the Ganges riverbank?",
        answer:
          "Yes! Several luxury riverside properties have private riverfront decks and lawns where gorgeous open-air mandaps can be set up overlooking the holy Ganga.",
      },
    ],
  },
  reviews: {
    title: "Reviews That Speak Our Work",
    reviews: [
      {
        title: "Magical Riverside Wedding on the Ganges",
        name: "Aman & Priyansha",
        subtitle: "Destination Wedding • Rishikesh",
        rating: 5,
        text: "Getting married with the holy Ganges flowing beside our mandap was a spiritual and majestic dream come true. Fiestro took care of everything from airport pickups to Vedic priests.",
        avatar: "/img/fiestro-destination-5.png",
      },
      {
        title: "Flawless Planning at Taj Rishikesh",
        name: "Rohan & Devika",
        subtitle: "Destination Wedding • Rishikesh",
        rating: 5,
        text: "The décor, the evening Aarti sangeet setup, and guest management were immaculate. Fiestro Events made our Rishikesh wedding an unforgettable experience for 150 guests.",
        avatar: "/img/fiestro-destination-3.png",
      },
    ],
    is_active: false,
  },
  seoFooter: {
    title: "About Fiestro Events Rishikesh Destination Wedding Planning",
    content:
      "Fiestro Events is India's leading destination wedding planning company. In Rishikesh, we combine divine spiritual traditions with high-end luxury resort management to craft once-in-a-lifetime celebrations along the sacred Ganges foothills.",
    is_active: true,
  },
};

export const DEFAULT_DESTINATION_NAINITAL_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding Planner in Nainital",
  slug: "destination-wedding-planner-in-nainital",
  seo_title: "Destination Wedding Planner in Nainital | Fiestro Events",
  meta_description:
    "Plan your dream destination wedding in Nainital with Fiestro Events. Luxury lakeside resorts, Naini Lake view mandap ceremonies, and bespoke wedding planning in Uttarakhand.",
  focus_keywords: ["Destination Wedding Planner in Nainital", "Wedding Venues in Nainital", "Lakeside Wedding Nainital", "Fiestro Events"],
  hero: {
    title: "Creating Unforgettable Events in Nainital",
    colored_text: "Nainital",
    subtitle:
      "Experience romantic lakeside nuptials and misty Himalayan grandeur in the City of Lakes. Fiestro Events crafts bespoke luxury destination weddings across Nainital's most exclusive hill resorts.",
    cta_btn_text: "Plan My Event",
    cta_btn_link: "#inquiry-form",
    is_active: true,
  },
  whyChoose: {
    title: "Why Choose Nainital for a Destination Wedding?",
    subtitle:
      "Nestled amidst the Kumaon Himalayas around the emerald waters of Naini Lake, Nainital provides a magical European-style hill station setting. Colonial heritage charm, crisp mountain breeze, luxury forest estates, and pleasant weather make it one of India's most sought-after mountain wedding destinations.",
    side_image: "/img/delhi-gate.png",
    layout_style: "badges_with_cutout",
    features: [
      {
        title: "Emerald Lakefront Ceremonies",
        description:
          "Breathtaking mandaps overlooking Naini Lake, Bhimtal, or Naukuchiatal with picturesque boat processions and sunset water reflections.",
        image: "/img/wedding-gallery-1.png",
      },
      {
        title: "Colonial Heritage & Luxury Estates",
        description:
          "Host grand celebrations at iconic heritage palaces, colonial retreats, and luxury mountain estates dating back to the British era.",
        image: "/img/jaisalmer-killa.png",
      },
      {
        title: "Pleasant Summer & Crisp Autumn Weather",
        description:
          "Escape scorching city plains with refreshing 15°C to 25°C temperatures from March to June, and romantic golden autumns in October-November.",
        image: "/img/wedding-gallery-2.png",
      },
      {
        title: "Convenient Connectivity via Delhi & Kathgodam",
        description:
          "Easily accessible from Delhi NCR via smooth 6-hour highway drives or direct daily superfast Shatabdi trains to Kathgodam railhead (34 km away).",
        image: "/img/fiestro-destination-5.png",
      },
    ],
    is_active: true,
  },
  subDestinationsTabs: {
    title: "Discover Nearby Wedding Destinations in Kumaon",
    subtitle: "Explore scenic hill retreats and tranquil lakes surrounding Nainital.",
    tabs: [],
    is_active: false,
  },
  howToReach: {
    title: "How to Reach Nainital for Your Wedding",
    subtitle:
      "Nainital is one of North India's most scenic hill station wedding destinations, easily accessible via Kathgodam railhead and direct Delhi highway routes.",
    side_image: "/img/jaisalmer-killa.png",
    layout_style: "card_slider_with_cutout",
    cards: [
      {
        title: "By Air - Pantnagar & Delhi Airport",
        subtitle: "Connecting Flights",
        description:
          "Pantnagar Airport (PGH) is located 60 km (1.5 hours drive) from Nainital with direct flights from Delhi. Delhi IGI Airport (300 km) is the primary international hub.",
        icon: "bi-airplane",
        image: "/img/by-air.png",
      },
      {
        title: "By Train - Kathgodam Railway Station",
        subtitle: "Superfast Express Trains",
        description:
          "Kathgodam Railway Station (KGM) is just 34 km away, connecting Nainital directly with New Delhi via daily superfast Shatabdi and Ranikhet Express trains.",
        icon: "bi-train-front",
        image: "/img/by-train.png",
      },
      {
        title: "By Road - Scenic Mountain Highways",
        subtitle: "NH109 Highway",
        description:
          "Nainital is well-connected via well-maintained mountain highways (NH109). Regular luxury Volvo sleeper buses and private fleets operate daily from Delhi NCR.",
        icon: "bi-bus-front",
        image: "/img/by-bus.png",
      },
    ],
    is_active: true,
  },
  travelGuide: {
    title: "Nainital Wedding Destination Guide",
    subtitle: "Essential travel insights for wedding couples and guests.",
    guide_title: "Travelling to the Lake District of India",
    guide_description:
      "Nainital offers a refreshing blend of natural beauty and historic colonial charm. Located in Uttarakhand's Kumaon foothills at an altitude of 2,084 meters, it provides breathtaking mountain views and serene lakeside ambiances.",
    is_active: false,
  },
  venuesCarousel: {
    title: "Best Wedding Venues in Nainital",
    is_active: true,
    venues: [
      {
        title: "The Naini Retreat by Leisure Hotels",
        image: "/img/fiestro-destination-5.png",
        linkUrl: "/venues/the-naini-retreat-nainital",
        rating: 4.8,
        rooms_count: "52 Rooms",
        capacity_text: "400 Guests",
      },
      {
        title: "The Manu Maharani",
        image: "/img/fiestro-destination-3.png",
        linkUrl: "/venues/the-manu-maharani-nainital",
        rating: 4.8,
        rooms_count: "67 Rooms",
        capacity_text: "500 Guests",
      },
      {
        title: "Shervani Hilltop Nainital",
        image: "/img/fiestro-destination-4.png",
        linkUrl: "/venues/shervani-hilltop-nainital",
        rating: 4.7,
        rooms_count: "47 Rooms",
        capacity_text: "350 Guests",
      },
      {
        title: "Vikram Vintage Inn",
        image: "/img/fiestro-destination-5.png",
        linkUrl: "/venues/vikram-vintage-inn-nainital",
        rating: 4.6,
        rooms_count: "42 Rooms",
        capacity_text: "300 Guests",
      },
      {
        title: "The Pavilion Nainital",
        image: "/img/fiestro-destination-3.png",
        linkUrl: "/venues/the-pavilion-nainital",
        rating: 4.6,
        rooms_count: "35 Rooms",
        capacity_text: "250 Guests",
      },
      {
        title: "Country Inn Bhimtal",
        image: "/img/fiestro-destination-4.png",
        linkUrl: "/venues/country-inn-bhimtal",
        rating: 4.7,
        rooms_count: "60 Rooms",
        capacity_text: "450 Guests",
      },
    ],
  },
  decorIdeas: {
    title: "Royal Wedding Décor Ideas in Nainital",
    subtitle: "From rustic mountain floral canopies to heated lakeview glasshouses.",
    themes: [
      {
        title: "Pinecone & Forest Greenery Mandap",
        description: "Rustic wooden mandaps enveloped in pine needles, fragrant eucalyptus, mountain orchids, and glowing warm fairy lights.",
      },
      {
        title: "Lakeview Glasshouse Sangeet Gala",
        description: "Transparent heated glasshouse setups offering 360-degree night sky views of twinkling hillside lights and mist.",
      },
      {
        title: "Colonial Vintage Candlelit Banquets",
        description: "Victorian brass candelabras, antique silverware, pastel florals, and lace table runners echoing Nainital's heritage.",
      },
    ],
    images: [
      { image: "/img/wedding-gallery-1.png", title: "Forest Mandap" },
      { image: "/img/wedding-gallery-2.png", title: "Glasshouse Sangeet" },
      { image: "/img/wedding-gallery-3.png", title: "Colonial Banquet" },
      { image: "/img/wedding-gallery-4.png", title: "Hilltop Lounge" },
    ],
    is_active: true,
  },
  weather: {
    title: "Weather in Nainital for Weddings",
    seasons: [
      {
        seasonName: "Spring & Summer (March – June)",
        title: "March to June – Pleasant Peak Season",
        description: "Ideal wedding season with pleasant daytime temperatures (15°C - 25°C), blooming rhododendrons, and clear sunny skies.",
        tags: ["Best Weather", "Outdoor Lawns"],
        badges: ["Peak Season"],
      },
      {
        seasonName: "Monsoon Season (July – September)",
        title: "July to September – Misty Mountain Greens",
        description: "Lush misty green mountains with romantic rain clouds. Best suited for cozy indoor heritage ballroom celebrations.",
        tags: ["Value Deals", "Indoor Banquets"],
        badges: ["Off-Season Deals"],
      },
      {
        seasonName: "Autumn & Winter (October – February)",
        title: "October to February – Crisp Sunshine & Snow",
        description: "Crisp blue skies and golden sunshine in autumn (10°C - 18°C), followed by enchanting snowy winter wonderlands in December-January.",
        tags: ["Crisp Autumn", "Bonfire Nights"],
        badges: ["Scenic Season"],
      },
    ],
    is_active: true,
  },
  suggestedVenues: {
    title: "Suggested Venues in Nainital",
    venues: [
      {
        name: "The Naini Retreat",
        type: "Heritage Lakeview Resort",
        capacity: "400 Guests",
        img: "/img/fiestro-destination-5.png",
      },
      {
        name: "The Manu Maharani",
        type: "5-Star Luxury Mountain Resort",
        capacity: "500 Guests",
        img: "/img/fiestro-destination-3.png",
      },
      {
        name: "Shervani Hilltop",
        type: "Boutique Forest Estate",
        capacity: "350 Guests",
        img: "/img/fiestro-destination-4.png",
      },
      {
        name: "Country Inn Bhimtal",
        type: "Lakeside Resort & Lawns",
        capacity: "450 Guests",
        img: "/img/fiestro-destination-5.png",
      },
    ],
    is_active: true,
  },
  shopping: {
    title: "Wedding Shopping in Nainital",
    subtitle:
      "From exquisite handcrafted designer wax candles to authentic Kumaoni pichora shawls and brass wedding favors.",
    items: [
      {
        title: "The Mall Road Boutiques",
        locationTag: "Mall Road",
        location: "Mall Road, Nainital",
        img: "/img/wedding-gallery-1.png",
      },
      {
        title: "Bara Bazaar Kumaoni Gold & Shawls",
        locationTag: "Bara Bazaar",
        location: "Bara Bazaar, Nainital",
        img: "/img/wedding-gallery-2.png",
      },
      {
        title: "Tibetan Market Mallital",
        locationTag: "Mallital",
        location: "Mallital, Nainital",
        img: "/img/wedding-gallery-3.png",
      },
      {
        title: "Artisanal Candle Studios",
        locationTag: "Ayarpata",
        location: "Ayarpata, Nainital",
        img: "/img/wedding-gallery-4.png",
      },
    ],
    is_active: true,
  },
  typesOfWedding: {
    title: "Types Of Wedding We Plan in Nainital",
    subtitle:
      "Whether you dream of a romantic lakeside ceremony, an opulent heritage colonial gala, or a cozy forest gathering, Fiestro Events designs bespoke celebrations.",
    wedding_types: [
      {
        title: "Lakeside Mandap Celebrations",
        description: "Picturesque open-air wedding mandaps overlooking Naini Lake or Bhimtal with floral boat processions.",
      },
      {
        title: "Colonial Heritage Weddings",
        description: "Imperial ballroom receptions and vintage garden sangeets in restored British-era mountain estates.",
      },
      {
        title: "Luxury Hilltop Lawn Weddings",
        description: "Sprawling panoramic mountain lawns framed by pine forests and starlit Himalayan peaks.",
      },
      {
        title: "Intimate Himalayan Elopements",
        description: "Cozy boutique celebrations featuring bonfire acoustic nights, organic farm-to-table dining, and close family warmth.",
      },
    ],
    is_active: true,
  },
  placesToVisit: {
    title: "Places to Visit in Nainital During Your Wedding",
    places: [
      {
        title: "Naini Lake Boating & Naina Devi Temple",
        desc: "The sacred heart of Nainital offering tranquil boat rides and blessings at the revered historic lakeside temple.",
        img: "/img/wedding-gallery-1.png",
      },
      {
        title: "Snow View Point & Aerial Ropeway",
        desc: "Panoramic mountain peak vantage point offering sweeping vistas of the snow-capped Great Himalayan peaks.",
        img: "/img/wedding-gallery-2.png",
      },
      {
        title: "Tiffin Top (Dorothy's Seat)",
        desc: "Scenic hilltop perch offering 360-degree views of the entire Nainital town and surrounding green valleys.",
        img: "/img/wedding-gallery-3.png",
      },
      {
        title: "Eco Cave Gardens",
        desc: "Interconnected natural animal-shaped rocky caves and musical water fountains surrounded by hanging gardens.",
        img: "/img/wedding-gallery-4.png",
      },
    ],
    is_active: true,
  },
  whyChooseFiestro: {
    title: "Why Choose Fiestro for Your Nainital Wedding Planning?",
    subtitle:
      "With local hill-station logistical mastery, premier resort partnerships, and weather-proof execution, we create stress-free mountain celebrations.",
    features: [
      {
        title: "Exclusive Hilltop & Heritage Resort Access",
        description:
          "Special negotiated room rates, prime banquet lawn allocations, and private permits for iconic lakeside properties.",
      },
      {
        title: "Dedicated Delhi & Kathgodam Fleet Transfers",
        description:
          "Professional logistics team managing Kathgodam railway transfers, luxury mountain shuttles, and seamless guest luggage handling.",
      },
      {
        title: "Mountain Weather Contingency & Heated Setups",
        description:
          "All-weather covered structures, heated outdoor banquet lounges, and comprehensive backup plans for mountain climates.",
      },
      {
        title: "Bespoke Décor & Authentic Kumaoni Hospitality",
        description:
          "Custom floral architecture, local Kumaoni culinary counters, traditional Chholiya dancers, and warm guest welcomes.",
      },
    ],
    is_active: true,
  },
  faqs: {
    title: "Frequently Asked Questions About Nainital Weddings",
    is_active: true,
    faqs: [
      {
        question: "What is the average cost of a destination wedding in Nainital?",
        answer:
          "A destination wedding in Nainital typically ranges from ₹20 Lakhs to ₹60 Lakhs for 100-150 guests depending on hotel category (The Naini Retreat, Manu Maharani, Shervani Hilltop), décor customization, and number of days.",
      },
      {
        question: "Which is the best season to plan a wedding in Nainital?",
        answer:
          "March to June offers pleasant weather (15°C to 25°C) ideal for escaping city heat. September to November offers crisp blue skies and golden mountain autumns.",
      },
      {
        question: "How far is Nainital from Kathgodam Railway Station?",
        answer:
          "Kathgodam Railway Station is just 34 km (approximately 1 hour scenic mountain drive) from Nainital, with direct Shatabdi and Ranikhet Express trains daily from Delhi.",
      },
      {
        question: "Can wedding guests enjoy lakeside ceremonies?",
        answer:
          "Yes! Nainital and nearby Bhimtal and Naukuchiatal offer private luxury lakefront resorts with sprawling lawns where open-air ceremonies can be hosted overlooking the water.",
      },
    ],
  },
  reviews: {
    title: "Reviews That Speak Our Work",
    reviews: [
      {
        title: "Dream Mountain Wedding in Nainital",
        name: "Abhinav & Tanya",
        subtitle: "Destination Wedding • Nainital",
        rating: 5,
        text: "The misty lake views and colonial charm made our wedding feel straight out of a European fairytale. Fiestro Events handled everything from Kathgodam guest pickups to heated sangeet setups seamlessly.",
        avatar: "/img/fiestro-destination-5.png",
      },
    ],
    is_active: false,
  },
  seoFooter: {
    title: "About Fiestro Events Nainital Destination Wedding Planning",
    content:
      "Fiestro Events is India's leading destination wedding planning company. In Nainital, we orchestrate unforgettable celebrations across iconic lakefront resorts, historic colonial estates, and pine-clad hills of Kumaon.",
    is_active: true,
  },
};

export const DEFAULT_DESTINATION_CHANDIGARH_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding Planner in Chandigarh",
  slug: "destination-wedding-planner-in-chandigarh",
  seo_title: "Destination Wedding Planner in Chandigarh | Fiestro Events",
  meta_description:
    "Plan your dream luxury destination wedding in Chandigarh with Fiestro Events. 5-star luxury resorts, royal Punjabi farmhouses, and bespoke wedding management in the City Beautiful.",
  focus_keywords: ["Destination Wedding Planner in Chandigarh", "Wedding Venues in Chandigarh", "Luxury Weddings Chandigarh", "Fiestro Events"],
  hero: {
    title: "Creating Unforgettable Events in Chandigarh",
    colored_text: "Chandigarh",
    subtitle:
      "Celebrate your big day in India's City Beautiful. From opulent 5-star palace hotels to sprawling private luxury farmhouses, Fiestro Events crafts bespoke destination wedding celebrations in Chandigarh.",
    cta_btn_text: "Plan My Event",
    cta_btn_link: "#inquiry-form",
    is_active: true,
  },
  whyChoose: {
    title: "Why Choose Chandigarh for a Destination Wedding?",
    subtitle:
      "Known as 'The City Beautiful', Chandigarh combines modern urban elegance, lush green landscaping, world-class 5-star hotels, opulent farmhouses, and rich Punjabi hospitality for an unforgettable luxury wedding celebration.",
    side_image: "/img/delhi-gate.png",
    layout_style: "badges_with_cutout",
    features: [
      {
        title: "Opulent Farmhouses & Sprawling Lawns",
        description:
          "Host grand multi-day nuptials across sprawling luxury farmhouses, imperial banquet courtyards, and lush landscaped outdoor lawns.",
        image: "/img/wedding-gallery-1.png",
      },
      {
        title: "World-Class 5-Star Luxury Hotels",
        description:
          "Choose from iconic luxury properties including The Oberoi Sukhvilas, JW Marriott, Hyatt Regency, and Taj offering opulent hospitality.",
        image: "/img/jaisalmer-killa.png",
      },
      {
        title: "Vibrant Punjabi Culture & Gourmet Feasts",
        description:
          "Delight your guests with authentic royal Punjabi catering, live Dhol and Bhangra troupes, celebrity artist performances, and grand baraats.",
        image: "/img/wedding-gallery-2.png",
      },
      {
        title: "Exceptional Global & Domestic Connectivity",
        description:
          "Conveniently accessible via Chandigarh International Airport (IXC), high-speed Vande Bharat trains, and the 8-lane expressway from Delhi NCR.",
        image: "/img/fiestro-destination-5.png",
      },
    ],
    is_active: true,
  },
  subDestinationsTabs: {
    title: "Discover Nearby Wedding Destinations in Punjab & Haryana",
    subtitle: "Explore scenic resorts and royal heritage venues around Chandigarh.",
    tabs: [],
    is_active: false,
  },
  howToReach: {
    title: "How to Reach Chandigarh for Your Wedding",
    subtitle:
      "Chandigarh is one of North India's most well-connected metropolitan hubs, offering effortless domestic and international accessibility for wedding guests.",
    side_image: "/img/jaisalmer-killa.png",
    layout_style: "card_slider_with_cutout",
    cards: [
      {
        title: "By Air - Chandigarh International Airport (IXC)",
        subtitle: "Direct & Connecting Flights",
        description:
          "Shaheed Bhagat Singh International Airport connects Chandigarh with daily nonstop flights from Delhi, Mumbai, Bengaluru, Hyderabad, and international destinations.",
        icon: "bi-airplane",
        image: "/img/by-air.png",
      },
      {
        title: "By Train - Chandigarh Junction (CDG)",
        subtitle: "Superfast Express Trains",
        description:
          "Chandigarh Junction is a premier railway station served by high-speed Vande Bharat Express, Kalka Shatabdi, and superfast express trains from New Delhi.",
        icon: "bi-train-front",
        image: "/img/by-train.png",
      },
      {
        title: "By Road - Himalayan Expressway & NH44",
        subtitle: "Smooth Expressways",
        description:
          "Chandigarh is directly linked via the 6-to-8 lane NH44 and Himalayan Expressway, providing an effortless 3.5-hour drive from Delhi NCR with luxury coach availability.",
        icon: "bi-bus-front",
        image: "/img/by-bus.png",
      },
    ],
    is_active: true,
  },
  travelGuide: {
    title: "Chandigarh Wedding Destination Guide",
    subtitle: "Essential travel insights for wedding couples and traveling guests.",
    guide_title: "Travelling to the City Beautiful",
    guide_description:
      "Designed by legendary Swiss-French architect Le Corbusier, Chandigarh offers immaculate wide avenues, beautiful gardens, and world-class urban infrastructure, making it a peaceful, luxurious destination for weddings.",
    is_active: false,
  },
  venuesCarousel: {
    title: "Best Wedding Venues in Chandigarh",
    is_active: true,
    venues: [
      {
        title: "The Oberoi Sukhvilas Spa Resort",
        image: "/img/fiestro-destination-5.png",
        linkUrl: "/venues/the-oberoi-sukhvilas-chandigarh",
        rating: 4.9,
        rooms_count: "60 Rooms",
        capacity_text: "500 Guests",
      },
      {
        title: "JW Marriott Hotel Chandigarh",
        image: "/img/fiestro-destination-3.png",
        linkUrl: "/venues/jw-marriott-chandigarh",
        rating: 4.8,
        rooms_count: "164 Rooms",
        capacity_text: "900 Guests",
      },
      {
        title: "Hyatt Regency Chandigarh",
        image: "/img/fiestro-destination-4.png",
        linkUrl: "/venues/hyatt-regency-chandigarh",
        rating: 4.8,
        rooms_count: "211 Rooms",
        capacity_text: "1200 Guests",
      },
      {
        title: "Taj Chandigarh",
        image: "/img/fiestro-destination-5.png",
        linkUrl: "/venues/taj-chandigarh",
        rating: 4.7,
        rooms_count: "149 Rooms",
        capacity_text: "700 Guests",
      },
      {
        title: "The Lalit Chandigarh",
        image: "/img/fiestro-destination-3.png",
        linkUrl: "/venues/the-lalit-chandigarh",
        rating: 4.7,
        rooms_count: "179 Rooms",
        capacity_text: "800 Guests",
      },
      {
        title: "Radisson RED Chandigarh Mohali",
        image: "/img/fiestro-destination-4.png",
        linkUrl: "/venues/radisson-red-chandigarh",
        rating: 4.6,
        rooms_count: "154 Rooms",
        capacity_text: "650 Guests",
      },
    ],
  },
  decorIdeas: {
    title: "Royal Wedding Décor Ideas in Chandigarh",
    subtitle: "From glamorous Punjabi sangeet galas to imperial candlelit banquets.",
    themes: [
      {
        title: "Grand Punjabi Royal Sangeet",
        description: "Vibrant neon lighting, crystal mirror chandeliers, majestic gold stage architecture, and LED dancefloors.",
      },
      {
        title: "Lush Garden Glasshouse Mandap",
        description: "Open-air translucent glasshouse mandaps nestled in verdant manicured lawns with cascading pastel wisteria.",
      },
      {
        title: "Imperial Velvet & Candlelit Banquet",
        description: "Regal burgundy and gold velvet drapery, tall candelabras, antique brass props, and opulent tablescapes.",
      },
    ],
    images: [
      { image: "/img/wedding-gallery-1.png", title: "Glasshouse Mandap" },
      { image: "/img/wedding-gallery-2.png", title: "Glam Sangeet Stage" },
      { image: "/img/wedding-gallery-3.png", title: "Floral Lawn Reception" },
      { image: "/img/wedding-gallery-4.png", title: "Haldi Yellow Canopy" },
    ],
    is_active: true,
  },
  weather: {
    title: "Weather in Chandigarh for Weddings",
    seasons: [
      {
        seasonName: "Winter Season (October – March)",
        title: "October to March – Peak Wedding Season",
        description: "Pleasant sunny afternoons and crisp, cool evenings (10°C - 24°C), ideal for grand outdoor lawns and daytime pheras.",
        tags: ["Best Season", "Outdoor Lawns"],
        badges: ["Peak Season"],
      },
      {
        seasonName: "Spring Season (February – April)",
        title: "February to April – Blooming Roses & Pleasant Air",
        description: "Lush blooming gardens and perfect mild temperatures, making it a splendid period for romantic wedding photography.",
        tags: ["Pleasant", "Lush Gardens"],
        badges: ["Popular Season"],
      },
      {
        seasonName: "Summer & Monsoon (May – September)",
        title: "May to September – Grand Indoor Celebrations",
        description: "Warm summer sunshine and refreshing monsoon showers, best suited for 5-star air-conditioned banquet galas.",
        tags: ["Indoor Banquets", "Value Deals"],
        badges: ["Value Season"],
      },
    ],
    is_active: true,
  },
  suggestedVenues: {
    title: "Suggested Venues in Chandigarh",
    venues: [
      {
        name: "The Oberoi Sukhvilas",
        type: "Luxury Forest Resort",
        capacity: "500 Guests",
        img: "/img/fiestro-destination-5.png",
      },
      {
        name: "JW Marriott Chandigarh",
        type: "5-Star Luxury Hotel",
        capacity: "900 Guests",
        img: "/img/fiestro-destination-3.png",
      },
      {
        name: "Hyatt Regency Chandigarh",
        type: "Grand Luxury Ballrooms",
        capacity: "1200 Guests",
        img: "/img/fiestro-destination-4.png",
      },
      {
        name: "The Lalit Chandigarh",
        type: "Contemporary 5-Star Hotel",
        capacity: "800 Guests",
        img: "/img/fiestro-destination-5.png",
      },
    ],
    is_active: true,
  },
  shopping: {
    title: "Wedding Shopping in Chandigarh",
    subtitle:
      "From authentic Punjabi Phulkari dupattas and bridal juttis to high-fashion designer couture in Sector 17 & 8.",
    items: [
      {
        title: "Sector 17 Plaza & Boutiques",
        locationTag: "Sector 17",
        location: "Sector 17, Chandigarh",
        img: "/img/wedding-gallery-1.png",
      },
      {
        title: "Sector 22 Bridal Jewelry & Phulkaris",
        locationTag: "Sector 22",
        location: "Shastri Market, Sector 22",
        img: "/img/wedding-gallery-2.png",
      },
      {
        title: "Elante Mall Designer Lounges",
        locationTag: "Industrial Area",
        location: "Elante Mall, Chandigarh",
        img: "/img/wedding-gallery-3.png",
      },
      {
        title: "Sector 8 Inner Market Couturiers",
        locationTag: "Sector 8",
        location: "Sector 8, Chandigarh",
        img: "/img/wedding-gallery-4.png",
      },
    ],
    is_active: true,
  },
  typesOfWedding: {
    title: "Types Of Wedding We Plan in Chandigarh",
    subtitle:
      "From grand Big Fat Punjabi Weddings to intimate farmhouse gatherings and luxury 5-star galas, we orchestrate perfection.",
    wedding_types: [
      {
        title: "Big Fat Punjabi Weddings",
        description: "Extravagant sangeet nights, live celebrity performances, royal dhol baraats, and decadent multi-cuisine banquets.",
      },
      {
        title: "Luxury Farmhouse Celebrations",
        description: "Private sprawling farmhouse estates with custom floral stages, infinity pools, and starlit open-air pheras.",
      },
      {
        title: "5-Star Hotel Ballroom Weddings",
        description: "Opulent indoor grand ballrooms with crystal chandeliers, gourmet catering, and luxury suite hospitality for guests.",
      },
      {
        title: "Intimate Forest Retreat Weddings",
        description: "Serene celebrations nestled in the foothills of the Shivalik range surrounded by tranquil forest canopies.",
      },
    ],
    is_active: true,
  },
  placesToVisit: {
    title: "Places to Visit in Chandigarh During Your Wedding",
    places: [
      {
        title: "Sukhna Lake & Promenades",
        desc: "A picturesque 3 sq km artificial lake nestled at the foothills of the Shivaliks, famous for sunset walks and boating.",
        img: "/img/wedding-gallery-1.png",
      },
      {
        title: "Rock Garden of Chandigarh",
        desc: "Legendary sculpture garden created entirely from industrial and urban waste by Nek Chand, a world-famous wonder.",
        img: "/img/wedding-gallery-2.png",
      },
      {
        title: "Zakir Hussain Rose Garden",
        desc: "Asia's largest rose garden sprawling over 30 acres featuring 1,600 different species of fragrant blooming roses.",
        img: "/img/wedding-gallery-3.png",
      },
      {
        title: "Pinjore Gardens (Yadavindra Gardens)",
        desc: "Historic 17th-century Mughal garden terraced across seven levels with water fountains and royal pavilions.",
        img: "/img/wedding-gallery-4.png",
      },
    ],
    is_active: true,
  },
  whyChooseFiestro: {
    title: "Why Choose Fiestro for Your Chandigarh Wedding Planning?",
    subtitle:
      "With local Northern India vendor mastery, luxury farmhouse tie-ups, and flawless execution, Fiestro Events creates unforgettable celebrations.",
    features: [
      {
        title: "Exclusive Farmhouse & 5-Star Hotel Tie-ups",
        description:
          "Privileged access and special negotiated rates at premier Chandigarh farmhouses, ballrooms, and luxury resort lawns.",
      },
      {
        title: "Celebrity Artist & Top Entertainment Booking",
        description:
          "Direct artist management for renowned Punjabi folk singers, celebrity Bollywood singers, DJs, and international acts.",
      },
      {
        title: "Gourmet Catering & Authentic Punjabi Buffets",
        description:
          "Curated culinary teams crafting bespoke royal Punjabi feasts, live chaat counters, and international gourmet dining.",
      },
      {
        title: "Seamless Airport & Luxury Fleet Logistics",
        description:
          "End-to-end guest logistics including airport transfers from IXC, luxury VIP cars for the couple, and 24/7 guest concierges.",
      },
    ],
    is_active: true,
  },
  faqs: {
    title: "Frequently Asked Questions About Chandigarh Weddings",
    is_active: true,
    faqs: [
      {
        question: "What is the average cost of a destination wedding in Chandigarh?",
        answer:
          "A destination wedding in Chandigarh typically ranges from ₹25 Lakhs to ₹80 Lakhs for 150-250 guests depending on venue choice (5-star hotels like JW Marriott vs luxury farmhouses), décor grandeur, and entertainment artists.",
      },
      {
        question: "Which are the most popular wedding months in Chandigarh?",
        answer:
          "October through March is the peak wedding season in Chandigarh, offering pleasant sunny days and cool, crisp evenings perfect for outdoor lawns and day weddings.",
      },
      {
        question: "Can Fiestro Events manage private farmhouse weddings around Chandigarh?",
        answer:
          "Yes! We specialize in private farmhouse transformations across Mohali, Zirakpur, Siswan, and Panchkula, handling customized soundproofing, stage architecture, power backups, and guest transport.",
      },
      {
        question: "How accessible is Chandigarh for international guests?",
        answer:
          "Chandigarh's Shaheed Bhagat Singh International Airport (IXC) has direct flights from Dubai and connections through Delhi and Mumbai, allowing seamless arrival for global guests.",
      },
    ],
  },
  reviews: {
    title: "Reviews That Speak Our Work",
    reviews: [
      {
        title: "Grand Farmhouse Wedding in Chandigarh",
        name: "Harpreet & Simran",
        subtitle: "Destination Wedding • Chandigarh",
        rating: 5,
        text: "Fiestro Events turned our farmhouse into a royal fairytale palace! From the celebrity singer booking to the midnight food counters, everything was executed to absolute perfection.",
        avatar: "/img/fiestro-destination-5.png",
      },
    ],
    is_active: false,
  },
  seoFooter: {
    title: "About Fiestro Events Chandigarh Destination Wedding Planning",
    content:
      "Fiestro Events is India's leading destination wedding planning company. In Chandigarh, we orchestrate magnificent celebrations, blending contemporary luxury hotel elegance, grand Punjabi farmhouse traditions, and flawless hospitality.",
    is_active: true,
  },
};

export const DEFAULT_DESTINATION_THAILAND_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding in Thailand",
  slug: "destination-wedding-in-thailand",
  seo_title: "Destination Wedding in Thailand | Fiestro Events",
  meta_description: "Plan your dream destination wedding in Thailand with Fiestro Events. Beachfront resorts in Phuket, Koh Samui, cliffside villas, and bespoke Indian wedding planning in Thailand.",
  focus_keywords: ["Destination Wedding in Thailand", "Wedding Venues in Thailand", "Phuket Wedding", "Fiestro Events"],
  hero: { title: "Creating Unforgettable Events in Thailand", colored_text: "Thailand", subtitle: "From pristine Phuket beachfronts to lush Koh Samui island resorts, Fiestro Events crafts bespoke destination wedding celebrations in the Land of Smiles.", cta_btn_text: "Plan My Event", cta_btn_link: "#inquiry-form", is_active: true },
  whyChoose: {
    title: "Why Choose Thailand for a Destination Wedding?",
    subtitle: "Thailand is one of Asia's most iconic wedding destinations, offering pristine tropical beaches, world-class luxury resorts, seamless international connectivity, and warm hospitality for an unforgettable celebration.",
    features: [
      { title: "Pristine Tropical Beachfront Resorts", description: "World-class 5-star oceanfront resorts in Phuket, Koh Samui, and Hua Hin, perfect for sunset mandaps and white-sand beach wedding ceremonies.", image: "/img/fiestro-destination-5.png" },
      { title: "Authentic Indian Culinary Excellence", description: "Expert Indian culinary teams and luxury catering partners specializing in lavish multi-day Indian wedding feasts and international gourmet spreads.", image: "/img/wedding-gallery-2.png" },
      { title: "Exotic Island & Jungle Villa Venues", description: "Breathtaking private cliffside villas, lush tropical rainforest retreats, and luxury beachfront sanctuaries for intimate and grand celebrations.", image: "/img/fiestro-destination-3.png" },
      { title: "Direct Flight Connectivity & Easy Visa", description: "Convenient direct flights to Bangkok (BKK) and Phuket (HKT) with visa-on-arrival and e-visa facilities for international wedding guests.", image: "/img/fiestro-destination-4.png" },
    ],
    side_image: "/img/fiestro-destination-5.png",
    layout_style: "badges_with_cutout",
    is_active: true,
  },
  howToReach: {
    title: "How to Reach Thailand for Your Wedding",
    subtitle: "Thailand offers excellent international aviation connectivity with multiple entry airports and smooth visa-on-arrival facilities for Indian guests.",
    cards: [
      { title: "By Air – Bangkok & Phuket Airports", subtitle: "Direct Flights", description: "Suvarnabhumi Airport (BKK) and Phuket International Airport (HKT) connect Thailand with non-stop daily flights from Delhi, Mumbai, Bengaluru, and major international hubs.", icon: "bi-airplane", image: "/img/by-air.png" },
      { title: "Private Speedboat & Luxury Transfers", subtitle: "Island Transfers", description: "Enjoy private luxury yachts, island ferries, and VIP air-conditioned coach transfers directly from the airport to your luxury resort.", icon: "bi-water", image: "/img/by-train.png" },
      { title: "Visa-On-Arrival & Express Clearance", subtitle: "Easy Entry", description: "Thailand offers convenient visa-on-arrival and fast-track e-visa clearance, ensuring smooth airport arrival for all your wedding attendees.", icon: "bi-passport", image: "/img/by-bus.png" },
    ],
    side_image: "/img/fiestro-destination-5.png",
    layout_style: "card_slider_with_cutout",
    is_active: true,
  },
  venuesCarousel: { title: "Best Wedding Venues in Thailand", is_active: true, venues: [{ title: "Amanpuri Phuket", image: "/img/fiestro-destination-5.png", linkUrl: "/venues/amanpuri-phuket", rating: 4.9, rooms_count: "40 Pavilions", capacity_text: "200 Guests" }, { title: "Samui Buri Beach Resort", image: "/img/fiestro-destination-3.png", linkUrl: "/venues/samui-buri", rating: 4.8, rooms_count: "200 Rooms", capacity_text: "500 Guests" }, { title: "Trisara Phuket", image: "/img/fiestro-destination-4.png", linkUrl: "/venues/trisara-phuket", rating: 4.9, rooms_count: "39 Villas", capacity_text: "150 Guests" }, { title: "Rosewood Phuket", image: "/img/fiestro-destination-5.png", linkUrl: "/venues/rosewood-phuket", rating: 4.8, rooms_count: "71 Suites", capacity_text: "300 Guests" }] },
  decorIdeas: { title: "Royal Wedding Décor Ideas in Thailand", subtitle: "From tropical beach mandaps to lush jungle ceremonies.", themes: [{ title: "Tropical Beachfront Mandap", description: "White-sand beach mandap adorned with tropical flowers, sea shells, and ocean-blue drapery under sunset skies." }, { title: "Jungle Villa Floral Extravaganza", description: "Lush tropical botanicals, hanging orchids, and cascading greenery in a rainforest luxury villa setting." }, { title: "Island Luxury Glam Reception", description: "Sophisticated gold and white reception with crystal chandeliers in an oceanfront beachfront ballroom." }], images: [{ image: "/img/wedding-gallery-1.png", title: "Beach Mandap" }, { image: "/img/wedding-gallery-2.png", title: "Jungle Villa" }, { image: "/img/wedding-gallery-3.png", title: "Island Gala" }, { image: "/img/wedding-gallery-4.png", title: "Tropical Sangeet" }], is_active: true },
  weather: { title: "Weather in Thailand for Weddings", seasons: [{ seasonName: "Winter (Nov – Feb)", title: "November to February – Peak Wedding Season", description: "Cool, dry weather (25°C–32°C) with low humidity. Perfect for outdoor beach mandaps and evening sangeet galas.", tags: ["Best Season", "Beach Ceremonies"], badges: ["Peak Season"] }, { seasonName: "Spring (Mar – May)", title: "March to May – Warm Festive Season", description: "Warm temperatures with clear skies, ideal for island resort celebrations and pool party pre-weddings.", tags: ["Pleasant", "Sunny"], badges: ["Popular Season"] }, { seasonName: "Monsoon (Jun – Oct)", title: "June to October – Indoor Luxury Season", description: "Monsoon rains, ideal for 5-star indoor ballroom galas with excellent off-season value rates.", tags: ["Indoor Ballrooms", "Value Deals"], badges: ["Value Season"] }], is_active: true },
  suggestedVenues: { title: "Suggested Venues in Thailand", is_active: true, venues: [{ name: "Amanpuri Phuket", type: "Ultra-Luxury Resort", capacity: "200 Guests", img: "/img/fiestro-destination-5.png" }, { name: "Trisara Phuket", type: "Private Villa Resort", capacity: "150 Guests", img: "/img/fiestro-destination-3.png" }] },
  shopping: { title: "Wedding Shopping in Thailand", subtitle: "From traditional Thai silk to luxury jewelry and custom wedding attire.", items: [{ title: "Thai Silk & Bridal Sarees", location: "Jim Thompson Silk", img: "/img/wedding-gallery-1.png" }, { title: "Gold & Gemstone Jewelry", location: "Chatuchak Market", img: "/img/wedding-gallery-2.png" }, { title: "Custom Wedding Décor", location: "Phuket Town", img: "/img/wedding-gallery-3.png" }, { title: "Luxury Souvenirs & Gifts", location: "Central Festival Mall", img: "/img/wedding-gallery-4.png" }], is_active: true },
  typesOfWedding: { title: "Types of Wedding We Plan in Thailand", subtitle: "From intimate beach ceremonies to grand island resort galas.", wedding_types: [], is_active: true },
  placesToVisit: { title: "Places to Visit in Thailand During Your Wedding", is_active: true, places: [{ title: "Phi Phi Islands", desc: "Emerald-green waters, dramatic limestone cliffs, and turquoise lagoons—perfect for a post-wedding boat excursion.", img: "/img/wedding-gallery-1.png" }, { title: "Grand Palace Bangkok", desc: "Thailand's most iconic royal complex featuring glittering spires, temple halls, and the revered Emerald Buddha.", img: "/img/wedding-gallery-2.png" }, { title: "Chiang Mai Night Bazaar", desc: "Vibrant evening markets brimming with handicrafts, Thai street food, and traditional arts for guests to explore.", img: "/img/wedding-gallery-3.png" }] },
  whyChooseFiestro: { title: "Why Choose Fiestro for Your Thailand Wedding?", subtitle: "With direct Thailand vendor partnerships, luxury resort tie-ups, and flawless execution, Fiestro Events creates extraordinary island celebrations.", features: [{ title: "Exclusive Beach Resort Tie-ups", description: "Special negotiated rates at premier Phuket and Koh Samui beachfront resorts and private villa complexes." }, { title: "Indian Chef & Catering Teams", description: "Master Indian chefs and full catering logistics for authentic multi-day Indian wedding feasts on the island." }, { title: "Celebrity Entertainment Booking", description: "Direct artist management for renowned Bollywood performers, DJs, and live band coordination." }, { title: "Seamless Guest Logistics", description: "End-to-end guest management including airport transfers, hotel check-ins, island excursions, and 24/7 concierge." }], is_active: true },
  faqs: { title: "FAQs About Destination Weddings in Thailand", is_active: true, faqs: [{ question: "What is the best time for a wedding in Thailand?", answer: "November to February is ideal with cool, dry weather perfect for beach mandaps and outdoor celebrations." }, { question: "Do Indian guests need a visa for Thailand?", answer: "Indian passport holders can get a visa-on-arrival or e-visa for Thailand, making travel smooth for all guests." }, { question: "How much does a Thailand destination wedding cost?", answer: "A Thailand destination wedding typically ranges from ₹30L–₹1.2Cr depending on resort choice, guest count, and décor grandeur." }, { question: "Can Fiestro Events handle Indian catering in Thailand?", answer: "Yes, we bring dedicated Indian culinary teams and work with local premium vendors to create authentic Indian wedding feasts." }] },
  reviews: { title: "Reviews That Speak Our Work", is_active: false, reviews: [{ title: "Magical Phuket Beach Wedding", name: "Arjun & Priya", subtitle: "Destination Wedding • Thailand", rating: 5, text: "Fiestro Events made our Thailand dream wedding absolutely magical. Every detail from the beach mandap to the sunset reception was flawless.", avatar: "/img/fiestro-destination-5.png" }] },
  seoFooter: { title: "About Fiestro Events Thailand Destination Wedding Planning", content: "Fiestro Events is India's leading destination wedding planning company. In Thailand, we orchestrate magnificent celebrations across iconic beachfront resorts, private island villas, and luxury tropical sanctuaries.", is_active: true },
};

export const DEFAULT_DESTINATION_MALDIVES_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding in Maldives",
  slug: "destination-wedding-in-maldives",
  seo_title: "Destination Wedding in Maldives | Fiestro Events",
  meta_description: "Plan your luxury destination wedding in the Maldives with Fiestro Events. Overwater villa ceremonies, private island takeovers, and bespoke Indian wedding planning.",
  focus_keywords: ["Destination Wedding in Maldives", "Maldives Wedding Planner", "Overwater Villa Wedding", "Fiestro Events"],
  hero: { title: "Creating Unforgettable Events in the Maldives", colored_text: "Maldives", subtitle: "Celebrate your love story above turquoise lagoons. From overwater villa ceremonies to private island galas, Fiestro Events crafts extraordinary Maldives destination weddings.", cta_btn_text: "Plan My Event", cta_btn_link: "#inquiry-form", is_active: true },
  whyChoose: {
    title: "Why Choose the Maldives for a Destination Wedding?",
    subtitle: "The Maldives is the world's most romantic destination wedding location, with overwater bungalows, crystal-clear lagoons, and exclusive private island resorts for a truly unforgettable celebration.",
    features: [
      { title: "Overwater Villas & Private Atolls", description: "Exchange vows over turquoise lagoon mandaps and private island luxury resorts offering unmatchable romantic backdrops.", image: "/img/fiestro-destination-5.png" },
      { title: "Exclusive Island Takeovers", description: "Reserve entire private islands exclusively for your wedding guests with 7-star personal butler service and total privacy.", image: "/img/wedding-gallery-2.png" },
      { title: "World-Class Underwater Dining", description: "Unforgettable pre-wedding celebrations and rehearsal dinners inside glass underwater restaurants surrounded by marine life.", image: "/img/fiestro-destination-3.png" },
      { title: "Direct Flights & Seaplane Transfers", description: "Seamless travel via Velana International Airport (MLE) followed by scenic seaplane or speedboat transfers to your private resort.", image: "/img/fiestro-destination-4.png" },
    ],
    side_image: "/img/fiestro-destination-5.png",
    layout_style: "badges_with_cutout",
    is_active: true,
  },
  howToReach: {
    title: "How to Reach the Maldives for Your Wedding",
    subtitle: "The Maldives is easily accessible via Male International Airport with direct flights and spectacular seaplane island transfers.",
    cards: [
      { title: "By Air – Velana International Airport (MLE)", subtitle: "Direct Flights", description: "Male International Airport connects the Maldives with non-stop daily flights from Delhi, Mumbai, Bengaluru, Dubai, and major global hubs.", icon: "bi-airplane", image: "/img/by-air.png" },
      { title: "Seaplane & Speedboat Resort Transfers", subtitle: "Island Transfers", description: "Experience breathtaking aerial seaplane flights or luxury speedboat rides directly from Male Airport to your island resort.", icon: "bi-water", image: "/img/by-train.png" },
      { title: "Free Tourist Visa-On-Arrival", subtitle: "Easy Entry", description: "The Maldives provides hassle-free 30-day tourist visas on arrival for all international wedding guests.", icon: "bi-passport", image: "/img/by-bus.png" },
    ],
    side_image: "/img/fiestro-destination-5.png",
    layout_style: "card_slider_with_cutout",
    is_active: true,
  },
  venuesCarousel: { title: "Best Wedding Venues in the Maldives", is_active: true, venues: [{ title: "Soneva Jani Maldives", image: "/img/fiestro-destination-5.png", linkUrl: "/venues/soneva-jani", rating: 4.9, rooms_count: "51 Villas", capacity_text: "100 Guests" }, { title: "Gili Lankanfushi", image: "/img/fiestro-destination-3.png", linkUrl: "/venues/gili-lankanfushi", rating: 4.9, rooms_count: "45 Villas", capacity_text: "120 Guests" }, { title: "One & Only Reethi Rah", image: "/img/fiestro-destination-4.png", linkUrl: "/venues/one-and-only-reethi-rah", rating: 4.8, rooms_count: "130 Villas", capacity_text: "300 Guests" }, { title: "Six Senses Laamu", image: "/img/fiestro-destination-5.png", linkUrl: "/venues/six-senses-laamu", rating: 4.9, rooms_count: "97 Villas", capacity_text: "200 Guests" }] },
  decorIdeas: { title: "Wedding Décor Ideas in the Maldives", subtitle: "From overwater mandaps to beach bonfire galas.", themes: [{ title: "Overwater Sunset Mandap", description: "Floating mandap above crystal-clear lagoon waters, adorned with tropical orchids and gauze drapery at sunset." }, { title: "Sandbank Beach Bonfire Gala", description: "Intimate sandbank reception with lanterns, bonfire, string lights, and tropical florals under a starlit sky." }, { title: "Glass-Floor Restaurant Gala", description: "Romantic rehearsal dinner inside an underwater glass-floor restaurant with marine life all around." }], images: [{ image: "/img/wedding-gallery-1.png", title: "Overwater Mandap" }, { image: "/img/wedding-gallery-2.png", title: "Sandbank Ceremony" }, { image: "/img/wedding-gallery-3.png", title: "Underwater Dining" }, { image: "/img/wedding-gallery-4.png", title: "Lagoon Reception" }], is_active: true },
  weather: { title: "Weather in the Maldives for Weddings", seasons: [{ seasonName: "Dry Season (Nov – Apr)", title: "November to April – Peak Wedding Season", description: "Warm, sunny days (28°C–32°C) with low rainfall and clear visibility. Perfect for overwater mandaps and beach ceremonies.", tags: ["Best Season", "Overwater Weddings"], badges: ["Peak Season"] }, { seasonName: "Wet Season (May – Oct)", title: "May to October – Value Wedding Season", description: "Short tropical showers with warm weather, excellent value rates, and lush green island landscapes.", tags: ["Indoor Receptions", "Value Deals"], badges: ["Value Season"] }], is_active: true },
  suggestedVenues: { title: "Suggested Venues in the Maldives", is_active: true, venues: [{ name: "Soneva Jani", type: "Luxury Overwater Villa", capacity: "100 Guests", img: "/img/fiestro-destination-5.png" }, { name: "One & Only Reethi Rah", type: "Private Island Resort", capacity: "300 Guests", img: "/img/fiestro-destination-3.png" }] },
  shopping: { title: "Wedding Shopping in the Maldives", subtitle: "From local craft markets to luxury boutiques in Male.", items: [{ title: "Local Lacquerware & Crafts", location: "Male Local Market", img: "/img/wedding-gallery-1.png" }, { title: "Luxury Bridal Accessories", location: "Resort Boutiques", img: "/img/wedding-gallery-2.png" }, { title: "Tropical Floral Arrangements", location: "Island Florists", img: "/img/wedding-gallery-3.png" }, { title: "Fine Jewelry & Gems", location: "Male Jewelry Shops", img: "/img/wedding-gallery-4.png" }], is_active: true },
  typesOfWedding: { title: "Types of Wedding We Plan in the Maldives", subtitle: "From intimate overwater ceremonies to grand private island galas.", wedding_types: [], is_active: true },
  placesToVisit: { title: "Places to Visit in the Maldives During Your Wedding", is_active: true, places: [{ title: "Banana Reef", desc: "One of the world's most famous dive sites, offering spectacular coral formations and colorful marine biodiversity.", img: "/img/wedding-gallery-1.png" }, { title: "Male City & Grand Friday Mosque", desc: "Explore the vibrant capital island with its colorful buildings, fish market, and ornate gold-domed mosque.", img: "/img/wedding-gallery-2.png" }, { title: "Sandbank Excursion", desc: "Private sandbank picnics on uninhabited white-sand islets surrounded by turquoise crystal waters.", img: "/img/wedding-gallery-3.png" }] },
  whyChooseFiestro: { title: "Why Choose Fiestro for Your Maldives Wedding?", subtitle: "With exclusive island resort partnerships and full luxury event management, Fiestro creates extraordinary Maldives celebrations.", features: [{ title: "Exclusive Island Resort Partnerships", description: "Privileged access and specially negotiated rates at premier Maldives overwater villa resorts." }, { title: "Indian Chef & Catering Teams", description: "Dedicated Indian culinary teams for authentic multi-day Indian wedding feasts on the island." }, { title: "Complete Seaplane Logistics", description: "End-to-end seaplane transfers, resort check-ins, and 24/7 guest concierge on the island." }, { title: "Bespoke Overwater Mandap Design", description: "Custom luxury floating mandap construction and tropical floral décor design." }], is_active: true },
  faqs: { title: "FAQs About Destination Weddings in the Maldives", is_active: true, faqs: [{ question: "What is the ideal time for a Maldives wedding?", answer: "November to April is the peak dry season—perfect for overwater mandaps, beach ceremonies, and outdoor galas." }, { question: "How do guests reach individual islands?", answer: "From Male Airport guests travel by seaplane (scenic 30-min flight) or luxury speedboat to their resort." }, { question: "Can Indian guests get a visa for the Maldives?", answer: "Yes, Indian passport holders get a free 30-day tourist visa on arrival at Male Airport." }, { question: "How much does a Maldives destination wedding cost?", answer: "A Maldives destination wedding typically ranges from ₹50L–₹2Cr+ depending on island resort, villa category, and guest count." }] },
  reviews: { title: "Reviews That Speak Our Work", is_active: false, reviews: [{ title: "Overwater Dream Wedding", name: "Karan & Nisha", subtitle: "Destination Wedding • Maldives", rating: 5, text: "Our Maldives wedding was beyond every dream. Fiestro Events coordinated every detail from seaplane transfers to the overwater mandap perfectly.", avatar: "/img/fiestro-destination-5.png" }] },
  travelGuide: {
    title: "Getting to the Maldives for Your Wedding",
    subtitle: "The Maldives is easily accessible via Velana International Airport (MLE) in Male, with direct and connecting flights from all major Indian cities and global hubs.",
    guide_title: "Travel Guide to the Maldives",
    guide_description: "The Maldives is the world's most iconic destination wedding location, celebrated for its overwater bungalows, crystal-clear turquoise lagoons, pristine white-sand beaches, and exclusive private island resorts. Whether you envision a romantic overwater villa ceremony, a sunset beach wedding, or a private island gala, the Maldives offers breathtaking venues for every dream wedding. With warm Maldivian hospitality, world-class cuisine, seamless seaplane transfers, and luxury 7-star resorts, Fiestro Events ensures an extraordinary and unforgettable celebration.",
    badge_image: "/img/travel-guide-uae.png",
    badge_position: "right",
    is_active: true,
  },
  seoFooter: { title: "About Fiestro Events Maldives Destination Wedding Planning", content: "Fiestro Events is India's leading destination wedding planning company. In the Maldives, we orchestrate breathtaking celebrations above turquoise lagoons, across exclusive private island resorts and luxury overwater villa sanctuaries.", is_active: true },
};

export const DEFAULT_DESTINATION_BRAZIL_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding in Brazil",
  slug: "destination-wedding-in-brazil",
  seo_title: "Destination Wedding in Brazil | Fiestro Events",
  meta_description: "Plan your exotic destination wedding in Brazil with Fiestro Events. From Rio's beaches to São Paulo luxury estates and Bahia's tropical resorts.",
  focus_keywords: ["Destination Wedding in Brazil", "Brazil Wedding Planner", "Rio Wedding", "Fiestro Events"],
  hero: { title: "Creating Unforgettable Events in Brazil", colored_text: "Brazil", subtitle: "From the iconic beaches of Rio de Janeiro to lush tropical havens in Bahia, Fiestro Events crafts extraordinary destination weddings in South America's most vibrant nation.", cta_btn_text: "Plan My Event", cta_btn_link: "#inquiry-form", is_active: true },
  whyChoose: {
    title: "Why Choose Brazil for a Destination Wedding?",
    subtitle: "Brazil offers a breathtaking mix of tropical beaches, colonial heritage, lush rainforests, and world-class luxury resorts for a truly one-of-a-kind destination wedding celebration.",
    features: [
      { title: "Exotic Beachfront & Island Venues", description: "Celebrate your wedding along the iconic beaches of Rio de Janeiro, Trancoso, and Búzios surrounded by lush coastal mountains.", image: "/img/fiestro-destination-5.png" },
      { title: "Vibrant Pre-Wedding Festivities", description: "Experience samba music nights, carnival-themed cocktail galas, and energetic pool parties with tropical Brazilian hospitality.", image: "/img/wedding-gallery-2.png" },
      { title: "Colonial Charm & Luxury Estates", description: "Historical haciendas, luxury jungle lodges in Paraty, and 5-star oceanfront resorts for grand multi-day celebrations.", image: "/img/fiestro-destination-3.png" },
      { title: "Global Aviation & Transit Access", description: "Connected via Rio de Janeiro (GIG) and São Paulo (GRU) international airports with flight access from worldwide capitals.", image: "/img/fiestro-destination-4.png" },
    ],
    side_image: "/img/fiestro-destination-5.png",
    layout_style: "badges_with_cutout",
    is_active: true,
  },
  howToReach: {
    title: "How to Reach Brazil for Your Wedding",
    subtitle: "Brazil is accessible via major international airports in Rio de Janeiro and São Paulo with worldwide connectivity.",
    cards: [
      { title: "By Air – Rio de Janeiro & São Paulo Airports", subtitle: "International Flights", description: "Galeão International Airport (GIG) and Guarulhos (GRU) connect Brazil with flights from major global destinations.", icon: "bi-airplane", image: "/img/by-air.png" },
      { title: "Private Chauffeur & Helicopter Transfers", subtitle: "Luxury Transfers", description: "Luxury private transfers and scenic coastal helicopter charters directly to your resort or beachfront villa.", icon: "bi-helicopter", image: "/img/by-train.png" },
      { title: "E-Visa & International Guest Guidance", subtitle: "Visa Assistance", description: "Simplified electronic visa applications and 24/7 guest concierge services for a seamless travel experience.", icon: "bi-passport", image: "/img/by-bus.png" },
    ],
    side_image: "/img/fiestro-destination-5.png",
    layout_style: "card_slider_with_cutout",
    is_active: true,
  },
  venuesCarousel: { title: "Best Wedding Venues in Brazil", is_active: true, venues: [{ title: "Belmond Copacabana Palace", image: "/img/fiestro-destination-5.png", linkUrl: "/venues/belmond-copacabana-palace", rating: 4.9, rooms_count: "239 Rooms", capacity_text: "500 Guests" }, { title: "Txai Resort Itacaré", image: "/img/fiestro-destination-3.png", linkUrl: "/venues/txai-resort-itacare", rating: 4.8, rooms_count: "40 Villas", capacity_text: "200 Guests" }, { title: "UXUA Casa Hotel Trancoso", image: "/img/fiestro-destination-4.png", linkUrl: "/venues/uxua-casa", rating: 4.9, rooms_count: "10 Casas", capacity_text: "100 Guests" }] },
  decorIdeas: { title: "Wedding Décor Ideas in Brazil", subtitle: "From Rio carnival glamour to lush tropical garden ceremonies.", themes: [{ title: "Carnival Glam Reception", description: "Vibrant Rio carnival-inspired décor with feathers, sequins, samba rhythms, and elaborate floral installations." }, { title: "Beachfront Colonial Mandap", description: "White colonial-style mandap on pristine Brazilian white-sand beach with tropical palms and golden sunsets." }, { title: "Jungle Lodge Garden Gala", description: "Lush tropical greenery, orchid installations, and glowing fairy lights in a luxury Bahia jungle estate." }], images: [{ image: "/img/wedding-gallery-1.png", title: "Carnival Glamour" }, { image: "/img/wedding-gallery-2.png", title: "Beach Ceremony" }, { image: "/img/wedding-gallery-3.png", title: "Jungle Lodge Gala" }, { image: "/img/wedding-gallery-4.png", title: "Rooftop Rio Sangeet" }], is_active: true },
  weather: { title: "Weather in Brazil for Weddings", seasons: [{ seasonName: "Brazilian Winter (Jun – Sep)", title: "June to September – Ideal Wedding Season", description: "Cool, dry weather in southern Brazil (18°C–26°C). Perfect for outdoor garden ceremonies and luxury resort galas.", tags: ["Best Season", "Outdoor Ceremonies"], badges: ["Peak Season"] }, { seasonName: "Spring (Sep – Nov)", title: "September to November – Flowering Season", description: "Warm weather with blooming nature, ideal for beachfront and garden venue celebrations.", tags: ["Pleasant", "Garden Events"], badges: ["Popular Season"] }, { seasonName: "Summer (Dec – Mar)", title: "December to March – Tropical Carnival Season", description: "Hot and festive season with carnival energy, best for indoor 5-star ballroom and resort galas.", tags: ["Indoor Ballrooms", "Carnival Vibes"], badges: ["Festive Season"] }], is_active: true },
  suggestedVenues: { title: "Suggested Venues in Brazil", is_active: true, venues: [{ name: "Belmond Copacabana Palace", type: "Iconic Luxury Hotel", capacity: "500 Guests", img: "/img/fiestro-destination-5.png" }, { name: "UXUA Casa Trancoso", type: "Boutique Beach Estate", capacity: "100 Guests", img: "/img/fiestro-destination-3.png" }] },
  shopping: { title: "Wedding Shopping in Brazil", subtitle: "From Rio's luxury boutiques to Bahia's artisan markets.", items: [{ title: "Bridal Fashion & Designer", location: "BFGF Rio de Janeiro", img: "/img/wedding-gallery-1.png" }, { title: "Fine Jewelry & Gemstones", location: "H.Stern Jewelers", img: "/img/wedding-gallery-2.png" }, { title: "Tropical Handicrafts", location: "Feira de São Cristóvão", img: "/img/wedding-gallery-3.png" }, { title: "Premium Cachaca & Souvenirs", location: "Ipanema Boutiques", img: "/img/wedding-gallery-4.png" }], is_active: true },
  typesOfWedding: { title: "Types of Wedding We Plan in Brazil", subtitle: "From intimate beach ceremonies to grand carnival-themed galas.", wedding_types: [], is_active: true },
  placesToVisit: { title: "Places to Visit in Brazil During Your Wedding", is_active: true, places: [{ title: "Christ the Redeemer & Sugarloaf", desc: "Iconic Rio landmarks offering breathtaking panoramic views of the city, beaches, and Guanabara Bay.", img: "/img/wedding-gallery-1.png" }, { title: "Iguazú Falls", desc: "One of the world's greatest natural wonders—spectacular waterfalls on the Argentina-Brazil border.", img: "/img/wedding-gallery-2.png" }, { title: "Copacabana & Ipanema Beaches", desc: "World-famous urban beaches with vibrant atmosphere, golden sands, and spectacular mountain backdrops.", img: "/img/wedding-gallery-3.png" }] },
  whyChooseFiestro: { title: "Why Choose Fiestro for Your Brazil Wedding?", subtitle: "With local Brazil vendor partnerships and full luxury event management, Fiestro creates extraordinary South American celebrations.", features: [{ title: "Exclusive Beach & Hacienda Tie-ups", description: "Privileged access and special rates at premier Brazilian beachfront resorts and colonial haciendas." }, { title: "Indian Chef & Catering Teams", description: "Master Indian chefs and full catering logistics for authentic Indian wedding feasts in Brazil." }, { title: "Celebrity Entertainment", description: "Samba bands, celebrity Bollywood artists, and live DJ coordination for vibrant celebrations." }, { title: "Complete Guest Logistics", description: "Airport transfers, hotel management, visa assistance, and 24/7 guest concierge services." }], is_active: true },
  faqs: { title: "FAQs About Destination Weddings in Brazil", is_active: true, faqs: [{ question: "When is the best time for a wedding in Brazil?", answer: "June to September (Brazilian winter) is ideal with cool, dry weather perfect for outdoor ceremonies and beach galas." }, { question: "Do Indian guests need a visa for Brazil?", answer: "Indian citizens require an e-visa for Brazil. Fiestro Events provides full visa assistance for all guests." }, { question: "Which are the best venues in Brazil for Indian weddings?", answer: "Belmond Copacabana Palace in Rio, UXUA Casa in Trancoso, and Txai Resort in Bahia are top choices." }, { question: "How much does a Brazil destination wedding cost?", answer: "A Brazil destination wedding ranges from ₹40L–₹1.5Cr depending on venue, guest count, and décor requirements." }] },
  reviews: { title: "Reviews That Speak Our Work", is_active: false, reviews: [{ title: "Unforgettable Rio Beach Wedding", name: "Rohit & Ananya", subtitle: "Destination Wedding • Brazil", rating: 5, text: "Fiestro Events made our Brazil wedding a magical carnival of love. From the Copacabana venue to the samba sangeet—everything was extraordinary!", avatar: "/img/fiestro-destination-5.png" }] },
  seoFooter: { title: "About Fiestro Events Brazil Destination Wedding Planning", content: "Fiestro Events is India's leading destination wedding planning company. In Brazil, we orchestrate spectacular celebrations across iconic Rio beaches, colonial heritage estates, and tropical luxury resorts.", is_active: true },
};

export const DEFAULT_DESTINATION_INDONESIA_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding in Indonesia (Bali)",
  slug: "destination-wedding-in-indonesia",
  seo_title: "Destination Wedding in Indonesia (Bali) | Fiestro Events",
  meta_description: "Plan your dream destination wedding in Indonesia with Fiestro Events. Bali's cliffside villas, Ubud jungle ceremonies, and Nusa Dua luxury beach resort weddings.",
  focus_keywords: ["Destination Wedding in Indonesia", "Bali Wedding Planner", "Indonesia Wedding", "Fiestro Events"],
  hero: { title: "Creating Unforgettable Events in Indonesia", colored_text: "Indonesia", subtitle: "From Bali's iconic cliffside Uluwatu temples to Ubud's lush jungle sanctuaries and Nusa Dua's luxury beachfront resorts, Fiestro Events crafts extraordinary Indonesia destination weddings.", cta_btn_text: "Plan My Event", cta_btn_link: "#inquiry-form", is_active: true },
  whyChoose: {
    title: "Why Choose Indonesia (Bali) for a Destination Wedding?",
    subtitle: "Bali, Indonesia is Asia's most sought-after wedding destination, offering dramatic cliffside temples, lush jungle villas, pristine beaches, and warm Balinese hospitality for an unforgettable celebration.",
    features: [
      { title: "Cliffside & Tropical Beachfront Venues", description: "Exchange vows overlooking the Indian Ocean from Uluwatu cliffside chapels, Nusa Dua luxury beach resorts, and Ubud jungle sanctuaries.", image: "/img/fiestro-destination-5.png" },
      { title: "Traditional Balinese & Indian Culinary Fusion", description: "Lavish multi-day Indian wedding feasts prepared by master chefs, organic farm-to-table dining, and exotic beachside cocktail galas.", image: "/img/wedding-gallery-2.png" },
      { title: "Private Villa Takeovers & Luxury Resorts", description: "Exclusive private cliffside villas, 5-star beachfront resorts, and rainforest retreats for intimate family gatherings and grand celebrations.", image: "/img/fiestro-destination-3.png" },
      { title: "Direct Flights & Easy Visa-on-Arrival", description: "Ngurah Rai International Airport (DPS) in Bali connects Indonesia directly with major hubs, offering easy e-visa and visa-on-arrival facilities.", image: "/img/fiestro-destination-4.png" },
    ],
    side_image: "/img/fiestro-destination-5.png",
    layout_style: "badges_with_cutout",
    is_active: true,
  },
  howToReach: {
    title: "How to Reach Bali, Indonesia for Your Wedding",
    subtitle: "Bali is easily accessible via Ngurah Rai International Airport with direct connections from India and major global hubs.",
    cards: [
      { title: "By Air – Ngurah Rai International Airport (DPS)", subtitle: "Direct Flights", description: "Bali International Airport (DPS) and Jakarta (CGK) connect Indonesia with direct flights from Delhi, Mumbai, Singapore, and global hubs.", icon: "bi-airplane", image: "/img/by-air.png" },
      { title: "Private Chauffeur & Island Escorts", subtitle: "Luxury Transfers", description: "VIP private luxury cars, air-conditioned guest coaches, and speedboat transfers directly from the airport to your luxury resort.", icon: "bi-car-front", image: "/img/by-train.png" },
      { title: "Easy E-Visa & Express Airport Clearance", subtitle: "Visa on Arrival", description: "Convenient e-visa processing and fast-track airport concierge services for all international wedding attendees.", icon: "bi-passport", image: "/img/by-bus.png" },
    ],
    side_image: "/img/fiestro-destination-5.png",
    layout_style: "card_slider_with_cutout",
    is_active: true,
  },
  venuesCarousel: { title: "Best Wedding Venues in Bali", is_active: true, venues: [{ title: "Ayana Resort & Spa Bali", image: "/img/fiestro-destination-5.png", linkUrl: "/venues/ayana-resort-bali", rating: 4.9, rooms_count: "290 Rooms", capacity_text: "800 Guests" }, { title: "The Mulia Resort Nusa Dua", image: "/img/fiestro-destination-3.png", linkUrl: "/venues/the-mulia-bali", rating: 4.8, rooms_count: "526 Rooms", capacity_text: "1000 Guests" }, { title: "Four Seasons Bali Jimbaran", image: "/img/fiestro-destination-4.png", linkUrl: "/venues/four-seasons-bali", rating: 4.9, rooms_count: "147 Villas", capacity_text: "300 Guests" }, { title: "Bulgari Resort Bali", image: "/img/fiestro-destination-5.png", linkUrl: "/venues/bulgari-resort-bali", rating: 4.9, rooms_count: "59 Villas", capacity_text: "150 Guests" }] },
  decorIdeas: { title: "Wedding Décor Ideas in Bali", subtitle: "From clifftop temple ceremonies to jungle glamour and beachfront galas.", themes: [{ title: "Uluwatu Clifftop Temple Ceremony", description: "Sacred cliffside ceremony space overlooking the Indian Ocean with Balinese ceremonial gates and tropical florals." }, { title: "Ubud Jungle Bohemian Mandap", description: "Lush rainforest greenery, hanging botanical installations, and bamboo structures for an enchanting jungle wedding." }, { title: "Nusa Dua Beachfront Glam Reception", description: "Luxurious white-sand beach reception with crystal chandeliers, tropical blooms, and ocean panorama at sunset." }], images: [{ image: "/img/wedding-gallery-1.png", title: "Clifftop Ceremony" }, { image: "/img/wedding-gallery-2.png", title: "Jungle Mandap" }, { image: "/img/wedding-gallery-3.png", title: "Beach Reception" }, { image: "/img/wedding-gallery-4.png", title: "Villa Sangeet" }], is_active: true },
  weather: { title: "Weather in Bali for Weddings", seasons: [{ seasonName: "Dry Season (Apr – Oct)", title: "April to October – Ideal Wedding Season", description: "Warm, sunny days with minimal rainfall (26°C–32°C). Perfect for cliffside ceremonies and beachfront receptions.", tags: ["Best Season", "Outdoor Weddings"], badges: ["Peak Season"] }, { seasonName: "Wet Season (Nov – Mar)", title: "November to March – Value Wedding Season", description: "Short tropical showers with lush green landscapes. Excellent value rates for indoor villa galas.", tags: ["Indoor Villas", "Value Deals"], badges: ["Value Season"] }], is_active: true },
  suggestedVenues: { title: "Suggested Venues in Bali", is_active: true, venues: [{ name: "Ayana Resort & Spa", type: "Clifftop Luxury Resort", capacity: "800 Guests", img: "/img/fiestro-destination-5.png" }, { name: "The Mulia Nusa Dua", type: "Beachfront 5-Star Resort", capacity: "1000 Guests", img: "/img/fiestro-destination-3.png" }] },
  shopping: { title: "Wedding Shopping in Bali", subtitle: "From Seminyak boutiques to artisan silver and batik markets.", items: [{ title: "Balinese Silver Jewelry", location: "Celuk Village", img: "/img/wedding-gallery-1.png" }, { title: "Batik & Designer Fashion", location: "Seminyak Boutiques", img: "/img/wedding-gallery-2.png" }, { title: "Tropical Floral Décor", location: "Ubud Flower Market", img: "/img/wedding-gallery-3.png" }, { title: "Artisan Crafts & Gifts", location: "Sukawati Art Market", img: "/img/wedding-gallery-4.png" }], is_active: true },
  typesOfWedding: { title: "Types of Wedding We Plan in Bali", subtitle: "From intimate cliff-top ceremonies to grand beachfront resort galas.", wedding_types: [], is_active: true },
  placesToVisit: { title: "Places to Visit in Bali During Your Wedding", is_active: true, places: [{ title: "Tanah Lot Temple", desc: "Bali's most iconic sea temple perched on a rocky outcrop in the ocean, perfect for sunset photography.", img: "/img/wedding-gallery-1.png" }, { title: "Tegalalang Rice Terraces", desc: "Breathtaking UNESCO-listed emerald rice terraces in Ubud, offering stunning natural landscape photography.", img: "/img/wedding-gallery-2.png" }, { title: "Seminyak Beach & Ku De Ta", desc: "Bali's most fashionable beach strip with luxury beach clubs, sunset cocktail bars, and world-class dining.", img: "/img/wedding-gallery-3.png" }] },
  whyChooseFiestro: { title: "Why Choose Fiestro for Your Bali Wedding?", subtitle: "With exclusive Bali resort partnerships and complete Indian wedding expertise, Fiestro creates extraordinary island celebrations.", features: [{ title: "Exclusive Bali Resort Tie-ups", description: "Special negotiated rates at premier Bali clifftop villas, Nusa Dua beach resorts, and Ubud jungle retreats." }, { title: "Indian Chef & Catering Teams", description: "Dedicated Indian culinary teams for authentic multi-day Indian wedding feasts across Bali." }, { title: "Cliffside Venue Expertise", description: "Specialized knowledge of Bali's unique cliffside, jungle, and beachfront venue requirements and permits." }, { title: "Complete Guest Management", description: "Airport transfers, hotel check-ins, island tours, and 24/7 dedicated guest concierge service." }], is_active: true },
  faqs: { title: "FAQs About Destination Weddings in Bali", is_active: true, faqs: [{ question: "What is the best season for a wedding in Bali?", answer: "April to October is ideal with sunny skies and minimal rainfall, perfect for outdoor cliffside and beachfront weddings." }, { question: "Do Indian guests need a visa for Bali?", answer: "Indian citizens can get a Visa-on-Arrival (VoA) at Bali Airport, valid for 30 days with a possible 30-day extension." }, { question: "Which is the most iconic wedding venue in Bali?", answer: "Ayana Rock Bar, The Bulgari Resort cliffside chapel, and Four Seasons Jimbaran are among Bali's most iconic venues." }, { question: "How much does a Bali destination wedding cost?", answer: "A Bali destination wedding ranges from ₹25L–₹1Cr+ depending on villa, resort choice, guest count, and décor requirements." }] },
  reviews: { title: "Reviews That Speak Our Work", is_active: false, reviews: [{ title: "Magical Bali Cliffside Wedding", name: "Aditya & Meera", subtitle: "Destination Wedding • Bali", rating: 5, text: "Our Uluwatu cliffside ceremony was a dream. Fiestro Events managed every detail perfectly—from the Balinese dancers to the Indian catering.", avatar: "/img/fiestro-destination-5.png" }] },
  seoFooter: { title: "About Fiestro Events Indonesia (Bali) Destination Wedding Planning", content: "Fiestro Events is India's leading destination wedding planning company. In Bali, we orchestrate extraordinary celebrations across iconic clifftop temples, jungle retreats, and luxury beachfront resorts.", is_active: true },
};

export const DEFAULT_DESTINATION_VIETNAM_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding in Vietnam",
  slug: "destination-wedding-in-vietnam",
  seo_title: "Destination Wedding in Vietnam | Fiestro Events",
  meta_description: "Plan your dream destination wedding in Vietnam with Fiestro Events. Danang beachfront resorts, Ha Long Bay cruises, Hoi An lantern ceremonies, and luxury Indian wedding planning.",
  focus_keywords: ["Destination Wedding in Vietnam", "Vietnam Wedding Planner", "Danang Wedding", "Fiestro Events"],
  hero: { title: "Creating Unforgettable Events in Vietnam", colored_text: "Vietnam", subtitle: "From Ha Long Bay's iconic limestone karsts to Danang's pristine beaches and Hoi An's ancient lantern-lit streets, Fiestro Events crafts extraordinary destination weddings in Vietnam.", cta_btn_text: "Plan My Event", cta_btn_link: "#inquiry-form", is_active: true },
  whyChoose: {
    title: "Why Choose Vietnam for a Destination Wedding?",
    subtitle: "Vietnam offers a stunning mix of pristine beaches, ancient heritage towns, dramatic natural landscapes, and world-class luxury resorts for an unforgettable and unique destination wedding experience.",
    features: [
      { title: "Breathtaking Coastal & Island Resorts", description: "Exchange vows along Danang's pristine beaches, Phu Quoc's emerald islands, and Nha Trang's luxury beachfront 5-star sanctuaries.", image: "/img/fiestro-destination-5.png" },
      { title: "Exquisite Indian & Vietnamese Gourmet Feasts", description: "Master Indian chefs preparing authentic royal multi-day wedding banquets, fresh seafood spreads, and international fine dining.", image: "/img/wedding-gallery-2.png" },
      { title: "French Colonial Elegance & World-Class Venues", description: "Stunning colonial architecture, private cliffside villas, and luxury beachfront ballrooms for grand and intimate celebrations.", image: "/img/fiestro-destination-3.png" },
      { title: "Direct Flights & Fast E-Visa Clearance", description: "Hanoi (HAN), Ho Chi Minh City (SGN), and Danang (DAD) airports offer direct international flights with fast e-visa clearance.", image: "/img/fiestro-destination-4.png" },
    ],
    side_image: "/img/fiestro-destination-5.png",
    layout_style: "badges_with_cutout",
    is_active: true,
  },
  howToReach: {
    title: "How to Reach Vietnam for Your Wedding",
    subtitle: "Vietnam is easily accessible via Danang, Hanoi, and Ho Chi Minh City international airports with fast e-visa processing.",
    cards: [
      { title: "By Air – Direct Flights to Danang, Hanoi & SGN", subtitle: "International Flights", description: "Danang (DAD), Hanoi (HAN), and Ho Chi Minh (SGN) connect Vietnam with non-stop flights from Delhi, Mumbai, Singapore, and major hubs.", icon: "bi-airplane", image: "/img/by-air.png" },
      { title: "Luxury Chauffeur & Yacht Transfers", subtitle: "Luxury Transfers", description: "VIP private luxury cars, air-conditioned guest coaches, and private yacht transfers directly to your resort.", icon: "bi-car-front", image: "/img/by-train.png" },
      { title: "Hassle-Free E-Visa Processing", subtitle: "E-Visa Entry", description: "Simplified 30-day e-visa applications for international guests with dedicated travel assistance from Fiestro Events.", icon: "bi-passport", image: "/img/by-bus.png" },
    ],
    side_image: "/img/fiestro-destination-5.png",
    layout_style: "card_slider_with_cutout",
    is_active: true,
  },
  venuesCarousel: { title: "Best Wedding Venues in Vietnam", is_active: true, venues: [{ title: "InterContinental Danang Sun Peninsula", image: "/img/fiestro-destination-5.png", linkUrl: "/venues/intercontinental-danang", rating: 4.9, rooms_count: "201 Rooms", capacity_text: "400 Guests" }, { title: "Amanoi Resort Ninh Thuan", image: "/img/fiestro-destination-3.png", linkUrl: "/venues/amanoi-resort", rating: 4.9, rooms_count: "36 Pavilions", capacity_text: "150 Guests" }, { title: "The Nam Hai Hoi An", image: "/img/fiestro-destination-4.png", linkUrl: "/venues/the-nam-hai", rating: 4.8, rooms_count: "100 Villas", capacity_text: "300 Guests" }] },
  decorIdeas: { title: "Wedding Décor Ideas in Vietnam", subtitle: "From Hoi An lantern ceremonies to Ha Long Bay cruise galas.", themes: [{ title: "Hoi An Lantern Ceremony Night", description: "Romantic paper lantern lit ceremony in ancient Hoi An with silk lanterns, candles, and historic colonial backdrop." }, { title: "Beachfront Danang Mandap", description: "White-sand beachfront mandap adorned with tropical florals, ocean blue drapery, and spectacular mountain views." }, { title: "Ha Long Bay Cruise Sangeet", description: "Exclusive luxury cruise sangeet aboard a traditional wooden junk boat amid dramatic limestone karst scenery." }], images: [{ image: "/img/wedding-gallery-1.png", title: "Lantern Ceremony" }, { image: "/img/wedding-gallery-2.png", title: "Beach Mandap" }, { image: "/img/wedding-gallery-3.png", title: "Bay Cruise Gala" }, { image: "/img/wedding-gallery-4.png", title: "Colonial Villa Reception" }], is_active: true },
  weather: { title: "Weather in Vietnam for Weddings", seasons: [{ seasonName: "Dry Season Danang (Feb – Aug)", title: "February to August – Ideal for Danang Weddings", description: "Warm, sunny weather (28°C–35°C) with clear skies. Perfect for beachfront ceremonies and outdoor galas in Central Vietnam.", tags: ["Best Season", "Beach Weddings"], badges: ["Peak Season"] }, { seasonName: "Ha Long Bay (Oct – Apr)", title: "October to April – Ha Long Bay Season", description: "Cool, misty mornings and calm bay waters, ideal for luxury cruise galas and photography in Ha Long Bay.", tags: ["Bay Cruises", "Photography"], badges: ["Popular Season"] }, { seasonName: "South Vietnam (Dec – Apr)", title: "December to April – Ho Chi Minh City Season", description: "Dry, warm weather in Ho Chi Minh City and Phu Quoc island, perfect for beach and villa galas.", tags: ["Beach Villas", "Island Galas"], badges: ["Value Season"] }], is_active: true },
  suggestedVenues: { title: "Suggested Venues in Vietnam", is_active: true, venues: [{ name: "InterContinental Danang", type: "Clifftop Luxury Resort", capacity: "400 Guests", img: "/img/fiestro-destination-5.png" }, { name: "The Nam Hai Hoi An", type: "Beachfront Villa Resort", capacity: "300 Guests", img: "/img/fiestro-destination-3.png" }] },
  shopping: { title: "Wedding Shopping in Vietnam", subtitle: "From Hoi An's legendary tailor shops to Hanoi's silk bazaars.", items: [{ title: "Custom Bridal Tailoring", location: "Hoi An Tailor Street", img: "/img/wedding-gallery-1.png" }, { title: "Silk & Vietnamese Ao Dai", location: "Hanoi Silk Street", img: "/img/wedding-gallery-2.png" }, { title: "Lacquerware & Art", location: "Ben Thanh Market", img: "/img/wedding-gallery-3.png" }, { title: "Jewelry & Gemstones", location: "Hanoi Old Quarter", img: "/img/wedding-gallery-4.png" }], is_active: true },
  typesOfWedding: { title: "Types of Wedding We Plan in Vietnam", subtitle: "From Ha Long Bay cruise sangeets to Danang beachfront mandaps.", wedding_types: [], is_active: true },
  placesToVisit: { title: "Places to Visit in Vietnam During Your Wedding", is_active: true, places: [{ title: "Ha Long Bay", desc: "UNESCO World Heritage Site with thousands of dramatic limestone karst islands rising from the emerald Gulf of Tonkin.", img: "/img/wedding-gallery-1.png" }, { title: "Hoi An Ancient Town", desc: "Beautifully preserved UNESCO trading port town with lantern-lit streets, tailors, temples, and riverside cafes.", img: "/img/wedding-gallery-2.png" }, { title: "Marble Mountains Danang", desc: "Five marble limestone hills with Buddhist sanctuaries, viewpoints, and spiritual caves near Danang beaches.", img: "/img/wedding-gallery-3.png" }] },
  whyChooseFiestro: { title: "Why Choose Fiestro for Your Vietnam Wedding?", subtitle: "With direct Vietnam resort partnerships and full Indian wedding expertise, Fiestro creates extraordinary Southeast Asian celebrations.", features: [{ title: "Exclusive Vietnam Resort Tie-ups", description: "Special negotiated rates at premier Danang, Hoi An, and Phu Quoc beachfront luxury resorts." }, { title: "Indian Chef & Catering Teams", description: "Dedicated Indian culinary teams for authentic multi-day Indian wedding feasts across Vietnam." }, { title: "Ha Long Bay Cruise Management", description: "Full management of exclusive luxury cruise boats for sangeet galas and special wedding functions." }, { title: "Complete Guest Logistics", description: "Airport transfers, hotel check-ins, city tours, and 24/7 dedicated guest concierge services across Vietnam." }], is_active: true },
  faqs: { title: "FAQs About Destination Weddings in Vietnam", is_active: true, faqs: [{ question: "What is the best time for a wedding in Vietnam?", answer: "February to August is ideal for Danang beach weddings, while October to April is best for Ha Long Bay cruises." }, { question: "Do Indian guests need a visa for Vietnam?", answer: "Indian citizens can apply for an e-visa for Vietnam online, valid for 90 days with multiple entry." }, { question: "Which are the best wedding venues in Vietnam?", answer: "InterContinental Danang Sun Peninsula, Amanoi Resort, and The Nam Hai Hoi An are among Vietnam's finest venues." }, { question: "How much does a Vietnam destination wedding cost?", answer: "A Vietnam destination wedding typically ranges from ₹20L–₹80L depending on resort choice, guest count, and décor." }] },
  reviews: { title: "Reviews That Speak Our Work", is_active: false, reviews: [{ title: "Dream Danang Beach Wedding", name: "Vikram & Shreya", subtitle: "Destination Wedding • Vietnam", rating: 5, text: "Our Danang wedding at InterContinental was breathtaking. Fiestro Events made every detail perfect from Indian catering to the beachfront mandap.", avatar: "/img/fiestro-destination-5.png" }] },
  travelGuide: {
    title: "Getting to Vietnam for Your Wedding",
    subtitle: "Vietnam is easily accessible via Danang, Hanoi, and Ho Chi Minh City international airports with direct and connecting flights from major Indian cities.",
    guide_title: "Travel Guide to Vietnam",
    guide_description: "Vietnam is one of Southeast Asia's most captivating destination wedding locations, celebrated for its stunning Ha Long Bay seascapes, Hoi An lantern-lit ancient town charm, dramatic Da Nang coastal cliffs, and world-class luxury beach resorts. Whether you envision a romantic beachfront ceremony, a heritage-town celebration in Hoi An, or a glamorous clifftop resort wedding, Vietnam offers breathtaking settings for every couple. With warm Vietnamese hospitality, rich culinary traditions, and seamless connectivity, Fiestro Events crafts an unforgettable destination wedding experience.",
    badge_image: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/583/d13cec55-eb5c-4fff-8a6e-2a6113a35572-Getting to (6).webp",
    badge_position: "right",
    is_active: true,
  },
  seoFooter: { title: "About Fiestro Events Vietnam Destination Wedding Planning", content: "Fiestro Events is India's leading destination wedding planning company. In Vietnam, we orchestrate magical celebrations from Danang's pristine beaches and Hoi An's lantern-lit streets to Ha Long Bay's dramatic landscapes.", is_active: true },
};

export const DEFAULT_DESTINATION_ALGERIA_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding Planner in Algeria",
  slug: "destination-wedding-planner-in-algeria",
  seo_title: "Destination Wedding Planner in Algeria | Fiestro Events",
  meta_description: "Plan your luxury destination wedding in Algeria with Fiestro Events. Mediterranean coastline venues, Saharan desert galas, and Moorish palace celebrations in Algeria.",
  focus_keywords: ["Destination Wedding Planner in Algeria", "Algeria Wedding Planner", "Algiers Wedding", "Fiestro Events"],
  hero: { title: "Creating Unforgettable Events in Algeria", colored_text: "Algeria", subtitle: "From Algeria's stunning Mediterranean coastline and Moorish palaces to the vast golden Saharan desert, Fiestro Events crafts extraordinary destination weddings across North Africa's largest country.", cta_btn_text: "Plan My Event", cta_btn_link: "#inquiry-form", is_active: true },
  whyChoose: {
    title: "Why Choose Algeria for a Destination Wedding?",
    subtitle: "Algeria offers a unique blend of Mediterranean elegance, ancient Berber heritage, and Saharan mystique—creating truly one-of-a-kind settings for unforgettable destination wedding celebrations.",
    features: [
      { title: "Mediterranean & Saharan Heritage Venues", description: "Exchange vows along Algiers' Mediterranean coastline, historic Ottoman palaces, and Saharan desert dune luxury oases.", image: "/img/fiestro-destination-5.png" },
      { title: "Exquisite North African & Indian Catering", description: "Master culinary teams crafting authentic multi-day Indian wedding feasts, royal Maghrebi banquets, and gourmet international menus.", image: "/img/wedding-gallery-2.png" },
      { title: "Moorish Architecture & 5-Star Luxury Resorts", description: "Breathtaking Moorish palaces, cliffside coastal resorts, and luxury 5-star hotels in Algiers and Oran for grand celebrations.", image: "/img/fiestro-destination-3.png" },
      { title: "Direct Flights & VIP Airport Concierge", description: "Houari Boumediene Airport (ALG) connects Algeria with direct international flights, featuring fast-track customs and VIP escorts.", image: "/img/fiestro-destination-4.png" },
    ],
    side_image: "/img/fiestro-destination-5.png",
    layout_style: "badges_with_cutout",
    is_active: true,
  },
  howToReach: {
    title: "How to Reach Algeria for Your Wedding",
    subtitle: "Algeria is well-connected via Houari Boumediene International Airport in Algiers with flights from Europe, Middle East, and beyond.",
    cards: [
      { title: "By Air – Houari Boumediene Airport (ALG)", subtitle: "International Flights", description: "Algiers International Airport connects Algeria with non-stop daily flights from major European, Middle Eastern, and international cities.", icon: "bi-airplane", image: "/img/by-air.png" },
      { title: "Luxury Chauffeur & Coastal Transfers", subtitle: "Luxury Transfers", description: "VIP private luxury cars, air-conditioned coach fleets, and private airport escorts directly to your wedding resort.", icon: "bi-car-front", image: "/img/by-train.png" },
      { title: "Visa Assistance & Concierge Services", subtitle: "Visa Support", description: "Full travel guidance, express visa processing support, and 24/7 guest relation assistance provided by Fiestro Events.", icon: "bi-passport", image: "/img/by-bus.png" },
    ],
    side_image: "/img/fiestro-destination-5.png",
    layout_style: "card_slider_with_cutout",
    is_active: true,
  },
  venuesCarousel: { title: "Best Wedding Venues in Algeria", is_active: true, venues: [{ title: "Sofitel Algiers Hamma Garden", image: "/img/fiestro-destination-5.png", linkUrl: "/venues/sofitel-algiers", rating: 4.7, rooms_count: "268 Rooms", capacity_text: "600 Guests" }, { title: "Sheraton Club des Pins Algiers", image: "/img/fiestro-destination-3.png", linkUrl: "/venues/sheraton-club-des-pins", rating: 4.6, rooms_count: "255 Rooms", capacity_text: "800 Guests" }, { title: "El Aurassi Hotel Algiers", image: "/img/fiestro-destination-4.png", linkUrl: "/venues/el-aurassi-algiers", rating: 4.5, rooms_count: "450 Rooms", capacity_text: "1000 Guests" }] },
  decorIdeas: { title: "Wedding Décor Ideas in Algeria", subtitle: "From Moorish palace mandaps to Saharan starlit desert galas.", themes: [{ title: "Moorish Palace Ceremony", description: "Ornate Moorish arches, intricate tile mosaics, carved cedarwood details, and cascading rose garlands in a historic Ottoman palace." }, { title: "Mediterranean Cliffside Mandap", description: "Elegant white and gold mandap on a sea-facing terrace overlooking the crystal-blue Mediterranean at sunset." }, { title: "Saharan Desert Starlit Gala", description: "Magical desert sangeet under a billion stars with traditional Berber tents, gold lanterns, and Saharan drumbeats." }], images: [{ image: "/img/wedding-gallery-1.png", title: "Moorish Palace" }, { image: "/img/wedding-gallery-2.png", title: "Mediterranean Terrace" }, { image: "/img/wedding-gallery-3.png", title: "Saharan Desert Gala" }, { image: "/img/wedding-gallery-4.png", title: "Coastal Reception" }], is_active: true },
  weather: { title: "Weather in Algeria for Weddings", seasons: [{ seasonName: "Spring (Mar – May)", title: "March to May – Ideal Coastal Wedding Season", description: "Warm, pleasant temperatures (18°C–25°C) with blooming Mediterranean flora, perfect for outdoor coastal ceremonies.", tags: ["Best Season", "Coastal Ceremonies"], badges: ["Peak Season"] }, { seasonName: "Autumn (Sep – Nov)", title: "September to November – Second Wedding Peak", description: "Warm days and cool evenings after summer heat, ideal for palace ballroom and coastal resort galas.", tags: ["Palace Events", "Sunset Galas"], badges: ["Popular Season"] }, { seasonName: "Desert Season (Oct – Feb)", title: "October to February – Saharan Desert Season", description: "Cool Saharan nights with clear starlit skies, perfect for memorable desert tent sangeet celebrations.", tags: ["Desert Galas", "Starlit Evenings"], badges: ["Unique Season"] }], is_active: true },
  suggestedVenues: { title: "Suggested Venues in Algeria", is_active: true, venues: [{ name: "Sofitel Algiers Hamma Garden", type: "5-Star Luxury Hotel", capacity: "600 Guests", img: "/img/fiestro-destination-5.png" }, { name: "Sheraton Club des Pins", type: "Beachfront Resort Hotel", capacity: "800 Guests", img: "/img/fiestro-destination-3.png" }] },
  shopping: { title: "Wedding Shopping in Algeria", subtitle: "From Algiers' traditional bazaars to luxury boutiques and artisan crafts.", items: [{ title: "Traditional Kabylie Jewelry", location: "Grande Mosquée Market", img: "/img/wedding-gallery-1.png" }, { title: "Berber Carpets & Textiles", location: "Souk El Djemaa", img: "/img/wedding-gallery-2.png" }, { title: "Chebka & Embroidered Fabrics", location: "M'Chedallah Markets", img: "/img/wedding-gallery-3.png" }, { title: "Luxury International Brands", location: "Riad El Feth Mall", img: "/img/wedding-gallery-4.png" }], is_active: true },
  typesOfWedding: { title: "Types of Wedding We Plan in Algeria", subtitle: "From Mediterranean coastal ceremonies to Saharan desert starlit galas.", wedding_types: [], is_active: true },
  placesToVisit: { title: "Places to Visit in Algeria During Your Wedding", is_active: true, places: [{ title: "Casbah of Algiers", desc: "UNESCO World Heritage Site—a labyrinthine Ottoman-era citadel with mosques, palaces, and ancient narrow alleyways.", img: "/img/wedding-gallery-1.png" }, { title: "Timgad Roman Ruins", desc: "Spectacular UNESCO-listed Roman city founded in 100 AD with amphitheater, forum, and ancient stone streets.", img: "/img/wedding-gallery-2.png" }, { title: "Sahara Desert Tamanrasset", desc: "Dramatic Saharan dune landscapes, Hoggar Mountain ranges, and magical starlit desert skies for unforgettable excursions.", img: "/img/wedding-gallery-3.png" }] },
  whyChooseFiestro: { title: "Why Choose Fiestro for Your Algeria Wedding?", subtitle: "With local Algeria vendor expertise and full Indian wedding management, Fiestro creates extraordinary North African celebrations.", features: [{ title: "Exclusive Algerian Resort Tie-ups", description: "Privileged access and rates at premier Algiers Mediterranean resorts and historic palace venues." }, { title: "Indian Chef & Catering Teams", description: "Master Indian chefs and full catering logistics for authentic multi-day Indian wedding feasts in Algeria." }, { title: "Desert Gala Specialists", description: "Full management of Saharan desert tent sangeet galas with Berber entertainment and authentic ambiance." }, { title: "Complete Guest Visa & Logistics", description: "Visa processing, airport transfers, hotel management, and 24/7 guest concierge services." }], is_active: true },
  faqs: { title: "FAQs About Destination Weddings in Algeria", is_active: true, faqs: [{ question: "Is Algeria a good destination for Indian weddings?", answer: "Yes, Algeria offers unique Mediterranean and Saharan settings, Moorish architecture, and 5-star hotel venues for unique destination weddings." }, { question: "Do Indian guests need a visa for Algeria?", answer: "Yes, Indian passport holders require a visa for Algeria. Fiestro Events provides complete visa processing assistance for all guests." }, { question: "What are the best wedding venues in Algeria?", answer: "Sofitel Algiers Hamma Garden, Sheraton Club des Pins, and El Aurassi Hotel are among the finest wedding venues in Algeria." }, { question: "What makes Algeria unique for destination weddings?", answer: "Algeria's unique combination of Mediterranean coastline, Moorish palace architecture, and Saharan desert creates truly one-of-a-kind wedding settings." }] },
  reviews: { title: "Reviews That Speak Our Work", is_active: false, reviews: [{ title: "Breathtaking Algiers Wedding", name: "Omar & Fatima", subtitle: "Destination Wedding • Algeria", rating: 5, text: "Fiestro Events made our Algeria wedding extraordinary—the Moorish palace décor and Saharan desert sangeet were beyond imagination.", avatar: "/img/fiestro-destination-5.png" }] },
  seoFooter: { title: "About Fiestro Events Algeria Destination Wedding Planning", content: "Fiestro Events is India's leading destination wedding planning company. In Algeria, we orchestrate magnificent celebrations across Mediterranean coastlines, historic Moorish palaces, and mystical Saharan desert settings.", is_active: true },
};

export const DEFAULT_DESTINATION_AFGHANISTAN_PAGE_DATA: DestinationWeddingPageData = {
  title: "Destination Wedding Planner in Afghanistan",
  slug: "destination-wedding-planner-in-afghanistan",
  seo_title: "Destination Wedding Planner in Afghanistan | Fiestro Events",
  meta_description: "Plan your destination wedding in Afghanistan with Fiestro Events. Kabul luxury banquet halls, mountain backdrop venues, and authentic Afghan wedding planning.",
  focus_keywords: ["Destination Wedding Planner in Afghanistan", "Afghanistan Wedding Planner", "Kabul Wedding", "Fiestro Events"],
  hero: { title: "Creating Unforgettable Events in Afghanistan", colored_text: "Afghanistan", subtitle: "From Kabul's grand luxury banquet halls and historic palace gardens to dramatic mountain backdrops, Fiestro Events crafts bespoke destination wedding celebrations in Afghanistan.", cta_btn_text: "Plan My Event", cta_btn_link: "#inquiry-form", is_active: true },
  whyChoose: {
    title: "Why Choose Afghanistan for a Destination Wedding?",
    subtitle: "Afghanistan offers a rich tapestry of culture, heritage, and natural beauty—grand banquet halls, historic palaces, authentic Afghan hospitality, and the dramatic Hindu Kush mountain backdrop for memorable wedding celebrations.",
    features: [
      { title: "Majestic Mountain & Historic Palaces", description: "Experience regal wedding celebrations in Kabul's historic gardens, grand banquet halls, and mountain backdrop venues.", image: "/img/fiestro-destination-5.png" },
      { title: "Authentic Afghan & International Banquets", description: "Master culinary teams serving rich Afghan Kabuli Palaw, royal Indian wedding feasts, and gourmet international buffets.", image: "/img/wedding-gallery-2.png" },
      { title: "Traditional Hospitality & Grand Venues", description: "Spacious 5-star wedding halls, luxury hotel ballrooms, and private garden estates decorated for unforgettable celebrations.", image: "/img/fiestro-destination-3.png" },
      { title: "Rich Cultural Pre-Wedding Traditions", description: "Vibrant Attan dance performances, traditional Henna night galas, and lavish pre-wedding family receptions.", image: "/img/fiestro-destination-4.png" },
    ],
    side_image: "/img/fiestro-destination-5.png",
    layout_style: "badges_with_cutout",
    is_active: true,
  },
  howToReach: {
    title: "How to Reach Afghanistan for Your Wedding",
    subtitle: "Afghanistan is accessible via Kabul International Airport with connections through Dubai, Istanbul, and regional aviation hubs.",
    cards: [
      { title: "By Air – Kabul International Airport (KBL)", subtitle: "International Flights", description: "Kabul International Airport connects with direct and connecting flights from Dubai, Istanbul, and regional aviation hubs.", icon: "bi-airplane", image: "/img/by-air.png" },
      { title: "Private Luxury Escort & Transfers", subtitle: "VIP Transfers", description: "VIP private luxury vehicles, air-conditioned guest fleets, and secure transfers directly to your hotel or venue.", icon: "bi-car-front", image: "/img/by-train.png" },
      { title: "Visa Assistance & Concierge", subtitle: "Visa Support", description: "Complete travel guidance, visa processing assistance, and dedicated guest relation managers provided by Fiestro Events.", icon: "bi-passport", image: "/img/by-bus.png" },
    ],
    side_image: "/img/fiestro-destination-5.png",
    layout_style: "card_slider_with_cutout",
    is_active: true,
  },
  venuesCarousel: { title: "Best Wedding Venues in Afghanistan", is_active: true, venues: [{ title: "Serena Hotel Kabul", image: "/img/fiestro-destination-5.png", linkUrl: "/venues/serena-hotel-kabul", rating: 4.6, rooms_count: "177 Rooms", capacity_text: "500 Guests" }, { title: "Grand Wedding Hall Kabul", image: "/img/fiestro-destination-3.png", linkUrl: "/venues/grand-wedding-hall-kabul", rating: 4.5, rooms_count: "Grand Banquet", capacity_text: "800 Guests" }, { title: "Bagh-e-Babur Garden Kabul", image: "/img/fiestro-destination-4.png", linkUrl: "/venues/bagh-e-babur-kabul", rating: 4.7, rooms_count: "Historic Garden", capacity_text: "300 Guests" }] },
  decorIdeas: { title: "Wedding Décor Ideas in Afghanistan", subtitle: "From ornate palace ballrooms to mountain-view garden ceremonies.", themes: [{ title: "Grand Palace Ballroom Ceremony", description: "Ornate crystal chandeliers, gold drapery, Persian carpet aisles, and elaborate floral centrepieces in a grand Afghan ballroom." }, { title: "Garden Ceremony with Mountain View", description: "Traditional Afghan wedding under open skies with Kuchi embroidered fabric canopies and the Hindu Kush as backdrop." }, { title: "Traditional Henna Night Gala", description: "Vibrant henna ceremony décor with colorful Afghan fabrics, traditional lamps, and Attan dance performances." }], images: [{ image: "/img/wedding-gallery-1.png", title: "Palace Ballroom" }, { image: "/img/wedding-gallery-2.png", title: "Mountain Garden" }, { image: "/img/wedding-gallery-3.png", title: "Henna Night" }, { image: "/img/wedding-gallery-4.png", title: "Afghan Reception" }], is_active: true },
  weather: { title: "Weather in Afghanistan for Weddings", seasons: [{ seasonName: "Spring (Apr – Jun)", title: "April to June – Peak Wedding Season", description: "Warm, pleasant temperatures (18°C–28°C) with blooming gardens and clear mountain skies. Ideal for outdoor garden ceremonies.", tags: ["Best Season", "Garden Ceremonies"], badges: ["Peak Season"] }, { seasonName: "Autumn (Sep – Nov)", title: "September to November – Second Peak Season", description: "Crisp, cool weather with golden autumn colors, perfect for mountain-view ceremonies and luxurious indoor ballroom galas.", tags: ["Mountain Views", "Indoor Galas"], badges: ["Popular Season"] }, { seasonName: "Winter (Dec – Feb)", title: "December to February – Indoor Luxury Season", description: "Cold winters ideal for grand indoor ballroom weddings in 5-star hotel venues with elaborate décor.", tags: ["Ballroom Events", "Winter Glam"], badges: ["Indoor Season"] }], is_active: true },
  suggestedVenues: { title: "Suggested Venues in Afghanistan", is_active: true, venues: [{ name: "Serena Hotel Kabul", type: "5-Star Luxury Hotel", capacity: "500 Guests", img: "/img/fiestro-destination-5.png" }, { name: "Bagh-e-Babur Garden", type: "Historic Mughal Garden", capacity: "300 Guests", img: "/img/fiestro-destination-3.png" }] },
  shopping: { title: "Wedding Shopping in Afghanistan", subtitle: "From traditional Afghan jewelry and textiles to handcrafted wedding gifts.", items: [{ title: "Lapis Lazuli Jewelry", location: "Chicken Street Kabul", img: "/img/wedding-gallery-1.png" }, { title: "Kuchi Embroidered Fabric", location: "Kabul Old Bazaar", img: "/img/wedding-gallery-2.png" }, { title: "Hand-Knotted Afghan Carpets", location: "Carpet Market Kabul", img: "/img/wedding-gallery-3.png" }, { title: "Afghan Dry Fruits & Gifts", location: "Mandawi Bazaar", img: "/img/wedding-gallery-4.png" }], is_active: true },
  typesOfWedding: { title: "Types of Wedding We Plan in Afghanistan", subtitle: "From traditional multi-day Afghan weddings to modern luxury ballroom galas.", wedding_types: [], is_active: true },
  placesToVisit: { title: "Places to Visit in Afghanistan During Your Wedding", is_active: true, places: [{ title: "Bagh-e-Babur (Babur's Garden)", desc: "Beautifully restored 16th-century Mughal garden in Kabul, the burial site of Emperor Babur with terraced lawns and pavilions.", img: "/img/wedding-gallery-1.png" }, { title: "Band-e-Amir National Park", desc: "Afghanistan's first national park—stunning deep-blue crater lakes surrounded by dramatic red cliffs in the Hindu Kush mountains.", img: "/img/wedding-gallery-2.png" }, { title: "Kabul Museum & Old City", desc: "Explore Kabul's rich cultural heritage, ancient artifacts, and the historic old city bazaars filled with traditional Afghan crafts.", img: "/img/wedding-gallery-3.png" }] },
  whyChooseFiestro: { title: "Why Choose Fiestro for Your Afghanistan Wedding?", subtitle: "With local Afghanistan vendor expertise and complete Indian wedding management, Fiestro creates extraordinary celebrations.", features: [{ title: "Exclusive Venue Partnerships", description: "Special access and rates at premier Kabul luxury hotels, historic gardens, and grand banquet venues." }, { title: "Indian Chef & Catering Teams", description: "Master Indian chefs and full catering for authentic Indian and fusion wedding feasts in Afghanistan." }, { title: "Traditional Afghan Entertainment", description: "Authentic Attan dance troupes, traditional music ensembles, and henna artists for cultural ceremonies." }, { title: "Complete Security & Guest Management", description: "Professional security coordination, private transport, and 24/7 dedicated guest concierge services." }], is_active: true },
  faqs: { title: "FAQs About Destination Weddings in Afghanistan", is_active: true, faqs: [{ question: "Is it possible to have an Indian wedding in Afghanistan?", answer: "Yes, Fiestro Events has experience coordinating multi-day Indian wedding celebrations at premier Kabul luxury hotels and venues." }, { question: "What are the best wedding venues in Afghanistan?", answer: "Serena Hotel Kabul, Bagh-e-Babur Garden, and luxury grand wedding halls in Kabul are top venue choices." }, { question: "What traditional Afghan elements can be included in weddings?", answer: "Afghan weddings feature Attan dance performances, henna ceremonies, traditional Kabuli Palaw feasts, and elaborate Kuchi fabric décor." }, { question: "Can Fiestro Events handle all logistics for an Afghanistan wedding?", answer: "Yes, we manage complete logistics including visa assistance, airport transfers, security coordination, vendor management, and full event execution." }] },
  reviews: { title: "Reviews That Speak Our Work", is_active: false, reviews: [{ title: "Grand Kabul Palace Wedding", name: "Hassan & Mariam", subtitle: "Destination Wedding • Afghanistan", rating: 5, text: "Fiestro Events delivered an extraordinary grand wedding in Kabul. The ballroom décor, Indian catering, and Attan performances were absolutely spectacular.", avatar: "/img/fiestro-destination-5.png" }] },
  seoFooter: { title: "About Fiestro Events Afghanistan Destination Wedding Planning", content: "Fiestro Events is India's leading destination wedding planning company. In Afghanistan, we orchestrate magnificent celebrations across Kabul's luxury hotels, historic Mughal gardens, and grand banquet venues.", is_active: true },
};

function isIntlDestSlug(slug: string): boolean {
  const lower = slug.toLowerCase();
  const intlKeywords = [
    "uae", "dubai", "thailand", "bali", "maldives", "singapore", "vietnam",
    "indonesia", "brazil", "algeria", "afghanistan", "qatar", "mauritius",
    "malaysia", "new-york", "new york", "york", "usa", "uk", "london", "paris",
    "italy", "greece", "turkey", "sri-lanka", "switzerland", "spain", "mexico", "canada"
  ];
  return intlKeywords.some((k) => lower.includes(k)) || lower.startsWith("destination-wedding-in-");
}

function createDefaultDestinationPageData(cleanSlug: string): DestinationWeddingPageData {
  const isIntl = isIntlDestSlug(cleanSlug);
  const rawCity = cleanSlug
    .replace(/^(destination-wedding-planner-in-|destination-wedding-in-|wedding-planner-in-)/, "")
    .replace(/-/g, " ")
    .trim();
  const cityName = rawCity
    ? rawCity
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(" ")
    : isIntl ? "UAE" : "Jaipur";

  if (!isIntl && cityName.toLowerCase() === "jaipur") {
    return DEFAULT_DESTINATION_JAIPUR_PAGE_DATA;
  }
  if (isIntl && (cityName.toLowerCase() === "uae" || cityName.toLowerCase() === "united arab emirates")) {
    return DEFAULT_DESTINATION_UAE_PAGE_DATA;
  }

  const templateBase = isIntl ? DEFAULT_DESTINATION_UAE_PAGE_DATA : DEFAULT_DESTINATION_JAIPUR_PAGE_DATA;
  const base: DestinationWeddingPageData = JSON.parse(JSON.stringify(templateBase));
  base.title = isIntl ? `Destination Wedding in ${cityName}` : `Destination Wedding Planner in ${cityName}`;
  base.slug = cleanSlug;
  base.seo_title = `${base.title} | Fiestro Events`;
  base.meta_description = `Plan your dream destination wedding in ${cityName} with Fiestro Events. Luxury venues, bespoke decor, and flawless event planning.`;
  base.hero = {
    ...base.hero,
    title: `Creating Unforgettable Events in ${cityName}`,
    colored_text: cityName,
    subtitle: `Plan your dream destination wedding in ${cityName}. Fiestro Events crafts extraordinary celebrations tailored to your vision.`,
  };
  base.whyChoose = {
    ...base.whyChoose,
    title: `Why Choose ${cityName} for a Destination Wedding?`,
    subtitle: `${cityName} offers breathtaking venues, rich hospitality, and unforgettable experiences for your destination wedding celebrations.`,
  };
  base.howToReach = {
    ...base.howToReach,
    title: `How to Reach ${cityName} for Your Wedding`,
    subtitle: `${cityName} is accessible by road, rail, and air with convenient travel options for your wedding guests.`,
  };
  base.venuesCarousel = {
    ...base.venuesCarousel,
    title: `Best Wedding Venues in ${cityName}`,
  };
  base.decorIdeas = {
    ...base.decorIdeas,
    title: `Wedding Décor Ideas in ${cityName}`,
  };
  base.weather = {
    ...base.weather,
    title: `Weather in ${cityName} for Weddings`,
  };
  base.shopping = {
    ...base.shopping,
    title: `Wedding Shopping in ${cityName}`,
  };
  base.typesOfWedding = {
    ...base.typesOfWedding,
    title: `Types of Wedding We Plan in ${cityName}`,
  };
  base.placesToVisit = {
    ...base.placesToVisit,
    title: `Places to Visit in ${cityName} During Your Wedding`,
  };
  return base;
}

export async function fetchDestinationWeddingPage(
  slug: string = "destination-wedding-planner-in-jaipur"
): Promise<DestinationWeddingPageData> {
  const cleanSlug = slug
    ? slug.trim().toLowerCase().replace(/^\/+|\/+$/g, "")
    : "destination-wedding-planner-in-jaipur";
  const defaultData =
    cleanSlug === "destination-wedding-in-uae"
      ? DEFAULT_DESTINATION_UAE_PAGE_DATA
      : cleanSlug === "destination-wedding-planner-in-jim-corbett"
        ? DEFAULT_DESTINATION_CORBETT_PAGE_DATA
        : cleanSlug === "destination-wedding-planner-in-goa"
          ? DEFAULT_DESTINATION_GOA_PAGE_DATA
          : cleanSlug === "destination-wedding-planner-in-mussoorie"
            ? DEFAULT_DESTINATION_MUSSOORIE_PAGE_DATA
            : cleanSlug === "destination-wedding-planner-in-jaisalmer"
              ? DEFAULT_DESTINATION_JAISALMER_PAGE_DATA
              : cleanSlug === "destination-wedding-planner-in-udaipur" || cleanSlug === "destination-wedding-in-udaipur" || cleanSlug === "wedding-planner-in-udaipur"
                ? DEFAULT_DESTINATION_UDAIPUR_PAGE_DATA
                : cleanSlug === "destination-wedding-planner-in-jodhpur" || cleanSlug === "wedding-planner-in-jodhpur"
                  ? DEFAULT_DESTINATION_JODHPUR_PAGE_DATA
                  : cleanSlug === "destination-wedding-planner-in-delhi" || cleanSlug === "wedding-planner-in-delhi"
                    ? DEFAULT_DESTINATION_DELHI_PAGE_DATA
                    : cleanSlug === "destination-wedding-planner-in-agra" || cleanSlug === "wedding-planner-in-agra"
                      ? DEFAULT_DESTINATION_AGRA_PAGE_DATA
                      : cleanSlug === "destination-wedding-planner-in-ranthambore" || cleanSlug === "wedding-planner-in-ranthambore" || cleanSlug === "destination-wedding-planner-in-ranthambor" || cleanSlug === "wedding-planner-in-ranthambor"
                        ? DEFAULT_DESTINATION_RANTHAMBORE_PAGE_DATA
                        : cleanSlug === "destination-wedding-planner-in-rishikesh" || cleanSlug === "wedding-planner-in-rishikesh"
                          ? DEFAULT_DESTINATION_RISHIKESH_PAGE_DATA
                          : cleanSlug === "destination-wedding-planner-in-nainital" || cleanSlug === "wedding-planner-in-nainital"
                            ? DEFAULT_DESTINATION_NAINITAL_PAGE_DATA
                            : cleanSlug === "destination-wedding-planner-in-chandigarh" || cleanSlug === "wedding-planner-in-chandigarh"
                              ? DEFAULT_DESTINATION_CHANDIGARH_PAGE_DATA
                              : cleanSlug === "destination-wedding-in-thailand" || cleanSlug === "destination-wedding-planner-in-thailand" || cleanSlug === "wedding-planner-in-thailand"
                                ? DEFAULT_DESTINATION_THAILAND_PAGE_DATA
                                : cleanSlug === "destination-wedding-in-maldives" || cleanSlug === "destination-wedding-planner-in-maldives" || cleanSlug === "wedding-planner-in-maldives"
                                  ? DEFAULT_DESTINATION_MALDIVES_PAGE_DATA
                                  : cleanSlug === "destination-wedding-in-brazil" || cleanSlug === "destination-wedding-planner-in-brazil" || cleanSlug === "wedding-planner-in-brazil"
                                    ? DEFAULT_DESTINATION_BRAZIL_PAGE_DATA
                                    : cleanSlug === "destination-wedding-in-indonesia" || cleanSlug === "destination-wedding-planner-in-indonesia" || cleanSlug === "wedding-planner-in-indonesia"
                                      ? DEFAULT_DESTINATION_INDONESIA_PAGE_DATA
                                      : cleanSlug === "destination-wedding-in-vietnam" || cleanSlug === "destination-wedding-planner-in-vietnam" || cleanSlug === "wedding-planner-in-vietnam"
                                        ? DEFAULT_DESTINATION_VIETNAM_PAGE_DATA
                                        : cleanSlug === "destination-wedding-planner-in-algeria" || cleanSlug === "destination-wedding-in-algeria" || cleanSlug === "wedding-planner-in-algeria"
                                          ? DEFAULT_DESTINATION_ALGERIA_PAGE_DATA
                                          : cleanSlug === "destination-wedding-planner-in-afghanistan" || cleanSlug === "destination-wedding-in-afghanistan" || cleanSlug === "wedding-planner-in-afghanistan"
                                            ? DEFAULT_DESTINATION_AFGHANISTAN_PAGE_DATA
                                            : createDefaultDestinationPageData(cleanSlug);

  try {
    const isServer = typeof window === "undefined";
    const fetchOptions: RequestInit = {
      cache: "no-store",
      headers: { Accept: "application/json" },
    };

    // Support both user created CMS slug (e.g. destination-wedding-planner-in-maldives) and route slug (destination-wedding-in-maldives)
    const candidateSlugs: string[] = (() => {
      const candidates: string[] = [cleanSlug];
      if (cleanSlug.startsWith("destination-wedding-in-")) {
        const dest = cleanSlug.replace("destination-wedding-in-", "");
        candidates.push(`destination-wedding-planner-in-${dest}`);
        candidates.push(`wedding-planner-in-${dest}`);
        candidates.push(dest);
      } else if (cleanSlug.startsWith("destination-wedding-planner-in-")) {
        const dest = cleanSlug.replace("destination-wedding-planner-in-", "");
        candidates.push(`destination-wedding-in-${dest}`);
        candidates.push(`wedding-planner-in-${dest}`);
        candidates.push(dest);
      } else if (cleanSlug.startsWith("wedding-planner-in-")) {
        const dest = cleanSlug.replace("wedding-planner-in-", "");
        candidates.push(`destination-wedding-planner-in-${dest}`);
        candidates.push(`destination-wedding-in-${dest}`);
        candidates.push(dest);
      } else {
        candidates.push(`destination-wedding-planner-in-${cleanSlug}`);
        candidates.push(`destination-wedding-in-${cleanSlug}`);
        candidates.push(`wedding-planner-in-${cleanSlug}`);
      }
      if (cleanSlug.includes("ranthambor")) {
        candidates.push("destination-wedding-planner-in-ranthambore", "wedding-planner-in-ranthambore", "destination-wedding-planner-in-ranthambor", "wedding-planner-in-ranthambor");
      }
      return Array.from(new Set(candidates));
    })();

    let res: Response | null = null;
    for (const cSlug of candidateSlugs) {
      try {
        const url = `${API_BASE_URL}/pages/slug/${cSlug}?t=${Date.now()}`;
        const candidateRes = await fetch(url, fetchOptions);
        if (candidateRes.ok) {
          res = candidateRes;
          break;
        }
      } catch {
        // try next candidate
      }
    }

    if (!res || !res.ok) {
      return defaultData;
    }

    const data = await res.json();
    if (!data) return defaultData;
    recordPageAccess(data.id);

    const sectionsMap: Record<string, any> = {};

    if (data.sections && typeof data.sections === "object" && !Array.isArray(data.sections)) {
      Object.assign(sectionsMap, data.sections);
    }

    const rawSections =
      data.published_version?.content_json?.sections ||
      data.content_json?.sections ||
      (Array.isArray(data.sections) ? data.sections : []);

    if (Array.isArray(rawSections)) {
      rawSections.forEach((sec: any) => {
        if (!sec) return;
        const key = sec.type || sec.sectionId || sec.section_type;
        if (key) {
          const secIsActive = sec.is_active !== undefined ? sec.is_active : sec.settings?.is_active;
          sectionsMap[key] = {
            ...sec,
            ...(sec.settings || {}),
            ...(sec.content || {}),
            ...(sec.data || {}),
            ...(secIsActive !== undefined ? { is_active: secIsActive } : {}),
            ...sectionsMap[key],
          };
        }
      });
    }

    const parseSectionActive = (val: any, fallback: boolean = true): boolean => {
      if (val === undefined || val === null) return fallback;
      if (typeof val === "boolean") return val;
      if (typeof val === "string") {
        const s = val.trim().toLowerCase();
        if (s === "false" || s === "0" || s === "off" || s === "no") return false;
        if (s === "true" || s === "1" || s === "on" || s === "yes") return true;
      }
      if (typeof val === "number") return val !== 0;
      return Boolean(val);
    };

    const heroSettings = sectionsMap["dest_hero"] || sectionsMap["hero"] || {};
    const whyChooseSettings = sectionsMap["dest_why_choose"] || sectionsMap["why_choose"] || {};
    const howToReachSettings = sectionsMap["dest_how_to_reach"] || sectionsMap["how_to_reach"] || {};
    const venuesCarouselSettings = sectionsMap["dest_venues_carousel"] || sectionsMap["dest_venues"] || sectionsMap["venues"] || {};
    const decorIdeasSettings = sectionsMap["dest_decor_ideas"] || sectionsMap["decor_ideas"] || {};
    const weatherSettings = sectionsMap["dest_weather"] || sectionsMap["weather"] || {};
    const suggestedVenuesSettings = sectionsMap["dest_suggested_venues"] || sectionsMap["suggested_venues"] || {};
    const shoppingSettings = sectionsMap["dest_shopping"] || sectionsMap["shopping"] || {};
    const typesOfWeddingSettings = sectionsMap["dest_types_of_wedding"] || sectionsMap["types_of_wedding"] || {};
    const placesToVisitSettings = sectionsMap["dest_places_to_visit"] || sectionsMap["dest_places"] || sectionsMap["places_to_visit"] || sectionsMap["places"] || {};
    const whyChooseFiestroSettings = sectionsMap["dest_why_choose_fiestro"] || sectionsMap["why_choose_fiestro"] || {};
    const subDestinationsTabsSettings = sectionsMap["dest_sub_destinations_tabs"] || sectionsMap["sub_destinations_tabs"] || {};
    const travelGuideSettings = sectionsMap["dest_travel_guide"] || sectionsMap["travel_guide"] || {};
    const faqsSettings = sectionsMap["dest_faqs"] || sectionsMap["faqs"] || {};
    const reviewsSettings = sectionsMap["dest_reviews"] || sectionsMap["reviews"] || {};
    const seoFooterSettings = sectionsMap["dest_seo_footer"] || sectionsMap["seo_footer"] || {};

    const pageReferenceType =
      heroSettings.page_reference_type ||
      data.page_reference_type ||
      data.settings?.page_reference_type ||
      data.content_json?.page_reference_type ||
      data.published_version?.content_json?.page_reference_type ||
      sectionsMap["dest_hero"]?.page_reference_type ||
      sectionsMap["hero"]?.page_reference_type ||
      "";

    return {
      id: data.id,
      title: data.title || defaultData.title,
      slug: data.slug || cleanSlug,
      page_reference_type: pageReferenceType ? String(pageReferenceType).trim() : undefined,
      seo_title: data.seo_title,
      meta_description: data.meta_description,
      focus_keywords: Array.isArray(data.focus_keywords) ? data.focus_keywords : [],
      canonical_url: data.canonical_url,
      og_title: data.og_title,
      og_description: data.og_description,
      og_image: data.og_image,
      og_type: data.og_type,
      og_url: data.og_url,
      twitter_card_type: data.twitter_card_type,
      twitter_title: data.twitter_title,
      twitter_description: data.twitter_description,
      twitter_image: data.twitter_image,
      custom_schema: data.custom_schema || data.published_version?.content_json?.customSchema || (defaultData as any).custom_schema || null,
      hero: {
        title: heroSettings.title || defaultData.hero.title,
        colored_text: heroSettings.colored_text || defaultData.hero.colored_text,
        subtitle:
          (heroSettings.subtitle !== undefined && heroSettings.subtitle !== null && heroSettings.subtitle !== "")
            ? heroSettings.subtitle
            : (heroSettings.description !== undefined && heroSettings.description !== null && heroSettings.description !== "")
              ? heroSettings.description
              : (heroSettings.desc !== undefined && heroSettings.desc !== null && heroSettings.desc !== "")
                ? heroSettings.desc
                : defaultData.hero.subtitle,
        cta_btn_text: heroSettings.cta_btn_text || defaultData.hero.cta_btn_text,
        cta_btn_link: heroSettings.cta_btn_link || defaultData.hero.cta_btn_link,
        page_reference_type: pageReferenceType ? String(pageReferenceType).trim() : undefined,
        is_active: parseSectionActive(heroSettings.is_active, defaultData.hero.is_active ?? true),
      },
      whyChoose: {
        title: whyChooseSettings.title || defaultData.whyChoose.title,
        subtitle: whyChooseSettings.subtitle || defaultData.whyChoose.subtitle,
        features: (() => {
          const rawFeats =
            Array.isArray(whyChooseSettings.features) && whyChooseSettings.features.length > 0
              ? whyChooseSettings.features
              : defaultData.whyChoose.features;
          return rawFeats.map((f: any) => {
            let item = f;
            if (typeof f === "string" && f.startsWith("@{")) {
              const res: Record<string, string> = {};
              const inner = f.replace(/^@\{/, "").replace(/\}$/, "");
              inner.split(";").forEach((pair) => {
                const eq = pair.indexOf("=");
                if (eq !== -1) {
                  res[pair.slice(0, eq).trim()] = pair.slice(eq + 1).trim();
                }
              });
              item = res;
            }
            return {
              title: item.title || item.name || "",
              description: item.description || item.desc || "",
              icon: item.icon || item.iconImage || item.icon_image || item.icon_url || item.iconSrc || item.icon_src || item.icon_class || "",
              image: item.image || item.iconImage || item.icon_image || item.img || item.image_url || "",
              iconImage: item.iconImage || item.icon_image || item.icon_url || item.icon || "",
              iconSrc: item.iconSrc || item.icon_src || item.iconImage || item.icon_image || item.icon || "",
            };
          });
        })(),
        side_image:
          whyChooseSettings.side_image ||
          whyChooseSettings.side_graphic ||
          whyChooseSettings.sideGraphic ||
          whyChooseSettings.side_img ||
          whyChooseSettings.sideImage ||
          whyChooseSettings.image ||
          whyChooseSettings.main_image ||
          whyChooseSettings.mainImage ||
          whyChooseSettings.banner_image ||
          whyChooseSettings.bannerImage ||
          defaultData.whyChoose.side_image,
        side_graphic:
          whyChooseSettings.side_graphic ||
          whyChooseSettings.sideGraphic ||
          whyChooseSettings.side_image ||
          whyChooseSettings.side_img ||
          whyChooseSettings.image ||
          defaultData.whyChoose.side_image,
        layout_style: whyChooseSettings.layout_style,
        is_active: parseSectionActive(whyChooseSettings.is_active, defaultData.whyChoose.is_active ?? true),
      },
      howToReach: {
        title: howToReachSettings.title || defaultData.howToReach.title,
        subtitle: howToReachSettings.subtitle || defaultData.howToReach.subtitle,
        cards: (() => {
          const rawCards =
            Array.isArray(howToReachSettings.cards) && howToReachSettings.cards.length > 0
              ? howToReachSettings.cards
              : Array.isArray(howToReachSettings.items) && howToReachSettings.items.length > 0
                ? howToReachSettings.items
                : Array.isArray(howToReachSettings.options) && howToReachSettings.options.length > 0
                  ? howToReachSettings.options
                  : defaultData.howToReach.cards;
          return rawCards.map((c: any) => {
            let item = c;
            if (typeof c === "string" && c.startsWith("@{")) {
              const res: Record<string, string> = {};
              const inner = c.replace(/^@\{/, "").replace(/\}$/, "");
              inner.split(";").forEach((pair) => {
                const eq = pair.indexOf("=");
                if (eq !== -1) {
                  res[pair.slice(0, eq).trim()] = pair.slice(eq + 1).trim();
                }
              });
              item = res;
            }
            return {
              type: item.type || "air",
              icon: item.icon || item.iconImage || item.icon_image || item.icon_url || item.iconUrl || item.iconSrc || item.icon_src || item.icon_class || item.icon_name || "",
              image: item.image || item.iconImage || item.icon_image || item.img || item.image_url || "",
              iconImage: item.iconImage || item.icon_image || item.icon_url || item.icon || "",
              iconSrc: item.iconSrc || item.icon_src || item.iconImage || item.icon_image || item.icon || "",
              title: item.title || "",
              subtitle: item.subtitle || "",
              desc: item.desc || item.description || "",
            };
          });
        })(),
        side_image: howToReachSettings.side_image || defaultData.howToReach.side_image,
        layout_style: howToReachSettings.layout_style,
        image_position: howToReachSettings.image_position,
        is_active: parseSectionActive(howToReachSettings.is_active, defaultData.howToReach.is_active ?? true),
      },
      venuesCarousel: {
        title: venuesCarouselSettings.title || defaultData.venuesCarousel.title,
        venues: Array.isArray(venuesCarouselSettings.venues) && venuesCarouselSettings.venues.length > 0 ? venuesCarouselSettings.venues : defaultData.venuesCarousel.venues,
        is_active: parseSectionActive(venuesCarouselSettings.is_active, defaultData.venuesCarousel.is_active ?? true),
      },
      decorIdeas: (() => {
        const hasDecorSection = Boolean(sectionsMap["dest_decor_ideas"] || sectionsMap["decor_ideas"]);
        if (hasDecorSection) {
          return {
            title: decorIdeasSettings.title ?? "",
            subtitle: decorIdeasSettings.subtitle ?? "",
            themes: Array.isArray(decorIdeasSettings.themes) ? decorIdeasSettings.themes : [],
            images: Array.isArray(decorIdeasSettings.images) ? decorIdeasSettings.images : [],
            view_all_link:
              decorIdeasSettings.view_all_link ||
              decorIdeasSettings.viewAllLink ||
              decorIdeasSettings.pageUrl ||
              decorIdeasSettings.linkUrl ||
              "",
            is_active: parseSectionActive(decorIdeasSettings.is_active, true),
          };
        }
        return {
          title: defaultData.decorIdeas.title,
          subtitle: defaultData.decorIdeas.subtitle,
          themes: defaultData.decorIdeas.themes,
          images: defaultData.decorIdeas.images,
          view_all_link: defaultData.decorIdeas.view_all_link,
          is_active: parseSectionActive(undefined, defaultData.decorIdeas.is_active ?? true),
        };
      })(),
      weather: {
        title: weatherSettings.title || defaultData.weather.title,
        seasons: (() => {
          const rawSeasons =
            Array.isArray(weatherSettings.seasons) && weatherSettings.seasons.length > 0
              ? weatherSettings.seasons
              : defaultData.weather.seasons;
          return rawSeasons.map((s: any) => {
            const rawTags = s.highlight_badges || s.feature_tags || s.tags || s.badges || [];
            const tags = Array.isArray(rawTags)
              ? rawTags.map((t: any) => String(t).trim()).filter(Boolean)
              : typeof rawTags === "string"
                ? rawTags.split(",").map((t: string) => t.trim()).filter(Boolean)
                : [];
            const rawVenues = s.venues || s.suggested_venues || s.suggestedVenues || s.venue_cards || [];
            const venues = Array.isArray(rawVenues)
              ? rawVenues.map((v: any) => ({
                name: v.name || v.title || v.venue_name || "",
                title: v.title || v.name || v.venue_name || "",
                image: v.image || v.cover_image || v.img || "/img/fiestro-destination-5.png",
                img: v.image || v.cover_image || v.img || "/img/fiestro-destination-5.png",
                cover_image: v.cover_image || v.image || v.img || "/img/fiestro-destination-5.png",
                rating:
                  typeof v.rating === "number"
                    ? v.rating
                    : !isNaN(Number(v.rating)) && Number(v.rating) > 0
                      ? Number(v.rating)
                      : 4.8,
                rooms: v.rooms || v.rooms_count || "100+",
                rooms_count: v.rooms_count || v.rooms || "100+",
                capacity: v.capacity || v.capacity_text || "2500",
                capacity_text: v.capacity_text || v.capacity || "2500",
                linkUrl: v.linkUrl || v.venue_link_url || v.link || v.url || "/venues",
                link: v.linkUrl || v.venue_link_url || v.link || v.url || "/venues",
                description: v.description || v.desc || "",
                desc: v.description || v.desc || "",
              }))
              : [];
            return {
              seasonName: s.season_tab_label || s.seasonName || s.tab_label || s.tabName || s.name || s.title || "",
              name: s.season_tab_label || s.seasonName || s.tab_label || s.tabName || s.name || s.title || "",
              season_tab_label: s.season_tab_label || s.seasonName || s.name || "",
              title: s.heading_title || s.title || s.seasonName || s.name || "",
              heading_title: s.heading_title || s.title || "",
              description: s.climate_description || s.description || s.desc || "",
              desc: s.climate_description || s.description || s.desc || "",
              climate_description: s.climate_description || s.description || s.desc || "",
              tags,
              badges: tags,
              venues,
            };
          });
        })(),
        is_active: parseSectionActive(weatherSettings.is_active, defaultData.weather.is_active ?? true),
      },
      suggestedVenues: {
        title: suggestedVenuesSettings.title || defaultData.suggestedVenues.title,
        venues: Array.isArray(suggestedVenuesSettings.venues) && suggestedVenuesSettings.venues.length > 0 ? suggestedVenuesSettings.venues : defaultData.suggestedVenues.venues,
        is_active: parseSectionActive(suggestedVenuesSettings.is_active, defaultData.suggestedVenues.is_active ?? true),
      },
      shopping: {
        title: shoppingSettings.title || defaultData.shopping.title,
        subtitle: shoppingSettings.subtitle || defaultData.shopping.subtitle,
        items: Array.isArray(shoppingSettings.items) && shoppingSettings.items.length > 0 ? shoppingSettings.items : defaultData.shopping.items,
        is_active: parseSectionActive(shoppingSettings.is_active, defaultData.shopping.is_active ?? true),
      },
      typesOfWedding: {
        title: typesOfWeddingSettings.title || defaultData.typesOfWedding.title,
        subtitle: typesOfWeddingSettings.subtitle || defaultData.typesOfWedding.subtitle,
        wedding_types: Array.isArray(typesOfWeddingSettings.wedding_types) ? typesOfWeddingSettings.wedding_types : defaultData.typesOfWedding.wedding_types,
        is_active: parseSectionActive(typesOfWeddingSettings.is_active, defaultData.typesOfWedding.is_active ?? true),
      },
      placesToVisit: {
        title: placesToVisitSettings.title || defaultData.placesToVisit.title,
        places: Array.isArray(placesToVisitSettings.places) && placesToVisitSettings.places.length > 0 ? placesToVisitSettings.places : defaultData.placesToVisit.places,
        is_active: parseSectionActive(placesToVisitSettings.is_active, defaultData.placesToVisit.is_active ?? true),
      },
      whyChooseFiestro: {
        title: whyChooseFiestroSettings.title || defaultData.whyChooseFiestro.title,
        subtitle: whyChooseFiestroSettings.subtitle || defaultData.whyChooseFiestro.subtitle,
        features: Array.isArray(whyChooseFiestroSettings.features) && whyChooseFiestroSettings.features.length > 0 ? whyChooseFiestroSettings.features : defaultData.whyChooseFiestro.features,
        is_active: parseSectionActive(whyChooseFiestroSettings.is_active, defaultData.whyChooseFiestro.is_active ?? true),
      },
      subDestinationsTabs: {
        title: subDestinationsTabsSettings.title || defaultData.subDestinationsTabs?.title || "Discover the Perfect Wedding Destination In UAE",
        subtitle: subDestinationsTabsSettings.subtitle || defaultData.subDestinationsTabs?.subtitle || "",
        tabs: Array.isArray(subDestinationsTabsSettings.tabs) && subDestinationsTabsSettings.tabs.length > 0
          ? subDestinationsTabsSettings.tabs
          : (defaultData.subDestinationsTabs?.tabs || []),
        is_active: parseSectionActive(subDestinationsTabsSettings.is_active, defaultData.subDestinationsTabs?.is_active ?? true),
      },
      travelGuide: {
        title: travelGuideSettings.title || defaultData.travelGuide?.title || "Getting to the United Arab Emirates",
        subtitle: travelGuideSettings.subtitle || defaultData.travelGuide?.subtitle || "",
        guide_title: travelGuideSettings.guide_title || travelGuideSettings.contentTitle || defaultData.travelGuide?.guide_title || "Travel Guide to UAE",
        badge_image:
          travelGuideSettings.badge_image ||
          travelGuideSettings.image ||
          travelGuideSettings.image_url ||
          travelGuideSettings.imageSrc ||
          travelGuideSettings.img ||
          travelGuideSettings.side_image ||
          defaultData.travelGuide?.badge_image ||
          "/img/travel-guide-uae.png",
        badge_position: travelGuideSettings.badge_position || defaultData.travelGuide?.badge_position || "right",
        is_active: parseSectionActive(travelGuideSettings.is_active, defaultData.travelGuide?.is_active ?? true),
      },
      faqs: {
        title: faqsSettings.title || defaultData.faqs.title,
        faqs: (Array.isArray(faqsSettings.faqs) && faqsSettings.faqs.length > 0)
          ? faqsSettings.faqs
          : (Array.isArray(faqsSettings.items) && faqsSettings.items.length > 0
            ? faqsSettings.items
            : defaultData.faqs.faqs),
        is_active: parseSectionActive(faqsSettings.is_active, defaultData.faqs.is_active ?? true),
      },
      reviews: {
        title: reviewsSettings.title || defaultData.reviews?.title || "Reviews That Speak Our Work",
        reviews: Array.isArray(reviewsSettings.reviews) && reviewsSettings.reviews.length > 0
          ? reviewsSettings.reviews
          : (defaultData.reviews?.reviews || []),
        is_active: parseSectionActive(reviewsSettings.is_active, defaultData.reviews?.is_active ?? true),
      },
      seoFooter: {
        title: seoFooterSettings.title || defaultData.seoFooter.title,
        content: seoFooterSettings.content || defaultData.seoFooter.content,
        is_active: parseSectionActive(seoFooterSettings.is_active, defaultData.seoFooter.is_active ?? true),
      },
    };
  } catch (err) {
    console.warn("[PagesService] Failed to load Destination Wedding page data:", err);
    return defaultData;
  }
}
