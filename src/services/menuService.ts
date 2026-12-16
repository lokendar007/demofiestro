const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://cmsapi.fiestroevents.com/api/v1";

export interface MenuItem {
  id: number;
  uuid: string;
  menu_id: number;
  parent_id: number | null;
  label: string;
  type: string;
  linked_resource_id?: string | null;
  url: string;
  open_in_new_tab: boolean;
  icon?: string | null;
  css_class?: string | null;
  sort_order: number;
  visibility: string;
  children?: MenuItem[];
}

export interface PublicMenu {
  id: number;
  uuid: string;
  name: string;
  slug: string;
  description?: string | null;
  location?: string | null;
  status: string;
  order: number;
  items: MenuItem[];
}

export const DEFAULT_HEADER_MENU: MenuItem[] = [
  {
    id: 1,
    uuid: "nav-home",
    menu_id: 1,
    parent_id: null,
    label: "Home",
    type: "CUSTOM_URL",
    url: "/",
    open_in_new_tab: false,
    sort_order: 0,
    visibility: "ALL",
    children: [],
  },
  {
    id: 2,
    uuid: "nav-about-us",
    menu_id: 1,
    parent_id: null,
    label: "About Us",
    type: "CUSTOM_URL",
    url: "/about-us",
    open_in_new_tab: false,
    sort_order: 1,
    visibility: "ALL",
    children: [],
  },
  {
    id: 3,
    uuid: "nav-venues",
    menu_id: 1,
    parent_id: null,
    label: "Venues",
    type: "CUSTOM_URL",
    url: "/venues",
    open_in_new_tab: false,
    sort_order: 2,
    visibility: "ALL",
    children: [],
  },
  {
    id: 4,
    uuid: "nav-types-of-wedding",
    menu_id: 1,
    parent_id: null,
    label: "Types of Wedding",
    type: "CUSTOM_URL",
    url: "/types-of-wedding",
    open_in_new_tab: false,
    sort_order: 3,
    visibility: "ALL",
    children: [],
  },
  {
    id: 5,
    uuid: "nav-services",
    menu_id: 1,
    parent_id: null,
    label: "Services",
    type: "CUSTOM_URL",
    url: "/services",
    open_in_new_tab: false,
    sort_order: 4,
    visibility: "ALL",
    children: [
      {
        id: 51,
        uuid: "nav-services-all",
        menu_id: 1,
        parent_id: 5,
        label: "All Event Services",
        type: "CUSTOM_URL",
        url: "/services",
        open_in_new_tab: false,
        sort_order: 0,
        visibility: "ALL",
        children: [],
      },
      {
        id: 52,
        uuid: "nav-services-corp",
        menu_id: 1,
        parent_id: 5,
        label: "Corporate Event Management",
        type: "CUSTOM_URL",
        url: "/services",
        open_in_new_tab: false,
        sort_order: 1,
        visibility: "ALL",
        children: [],
      },
      {
        id: 53,
        uuid: "nav-services-wedding",
        menu_id: 1,
        parent_id: 5,
        label: "Wedding Planning Services",
        type: "CUSTOM_URL",
        url: "/wedding-planning-services",
        open_in_new_tab: false,
        sort_order: 2,
        visibility: "ALL",
        children: [],
      },
    ],
  },
  {
    id: 6,
    uuid: "nav-destinations",
    menu_id: 1,
    parent_id: null,
    label: "Fiestro Destination",
    type: "CUSTOM_URL",
    url: "#",
    open_in_new_tab: false,
    sort_order: 5,
    visibility: "ALL",
    children: [
      {
        id: 13,
        uuid: "nav-dest-india",
        menu_id: 1,
        parent_id: 6,
        label: "India",
        type: "CUSTOM_URL",
        url: "#",
        open_in_new_tab: false,
        sort_order: 0,
        visibility: "ALL",
        children: [
          {
            id: 14,
            uuid: "dest-jaipur",
            menu_id: 1,
            parent_id: 13,
            label: "Jaipur",
            type: "CUSTOM_URL",
            url: "/destination-wedding-planner-in-jaipur",
            icon: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/1/d03d14a1-0f70-4869-afa3-bd4023749db2-jaipur.png",
            open_in_new_tab: false,
            sort_order: 0,
            visibility: "ALL",
            children: [],
          },
        ],
      },
      {
        id: 15,
        uuid: "nav-dest-intl",
        menu_id: 1,
        parent_id: 6,
        label: "International",
        type: "CUSTOM_URL",
        url: "#",
        open_in_new_tab: false,
        sort_order: 1,
        visibility: "ALL",
        children: [
          {
            id: 16,
            uuid: "dest-dubai",
            menu_id: 1,
            parent_id: 15,
            label: "Dubai",
            type: "CUSTOM_URL",
            url: "/destination-wedding-in-uae",
            icon: "https://fiestro-events.s3.ap-south-1.amazonaws.com/media/1/d03d14a1-0f70-4869-afa3-bd4023749db2-jaipur.png",
            open_in_new_tab: false,
            sort_order: 0,
            visibility: "ALL",
            children: [],
          },
        ],
      },
    ],
  },
  {
    id: 19,
    uuid: "nav-gallery",
    menu_id: 1,
    parent_id: null,
    label: "Gallery",
    type: "CUSTOM_URL",
    url: "/gallery",
    open_in_new_tab: false,
    sort_order: 6,
    visibility: "ALL",
    children: [],
  },
  {
    id: 20,
    uuid: "nav-real-weddings",
    menu_id: 1,
    parent_id: null,
    label: "Real Weddings",
    type: "CUSTOM_URL",
    url: "/real-weddings",
    open_in_new_tab: false,
    sort_order: 7,
    visibility: "ALL",
    children: [],
  },
  {
    id: 21,
    uuid: "nav-blog",
    menu_id: 1,
    parent_id: null,
    label: "Blog",
    type: "CUSTOM_URL",
    url: "/blog",
    open_in_new_tab: false,
    sort_order: 8,
    visibility: "ALL",
    children: [],
  },
  {
    id: 22,
    uuid: "nav-contact-us",
    menu_id: 1,
    parent_id: null,
    label: "Contact Us",
    type: "CUSTOM_URL",
    url: "/contact-us",
    open_in_new_tab: false,
    sort_order: 9,
    visibility: "ALL",
    children: [],
  },
];

/**
 * Fetch a fully-resolved hierarchical menu tree by assigned location ('HEADER' | 'FOOTER').
 * Uses Next.js ISR (Incremental Static Regeneration) cache for maximum performance.
 */
export async function fetchMenuByLocation(location: "HEADER" | "FOOTER" | string): Promise<MenuItem[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/menus/location/${location}`, {
      next: { revalidate: 60, tags: [`menu-location-${location}`] },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      console.warn(`[MenuService] fetchMenuByLocation(${location}) returned ${res.status}`);
      return location === "HEADER" ? DEFAULT_HEADER_MENU : [];
    }

    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      return data;
    }

    if (location.toUpperCase() === "HEADER") {
      const slugMenu = await fetchMenuBySlug("header-menu");
      if (slugMenu && slugMenu.items && slugMenu.items.length > 0) {
        return slugMenu.items;
      }
    }

    return location === "HEADER" ? DEFAULT_HEADER_MENU : [];
  } catch (err) {
    console.warn(`[MenuService] Failed to fetch menu for location ${location}:`, err);
    if (location.toUpperCase() === "HEADER") {
      try {
        const slugMenu = await fetchMenuBySlug("header-menu");
        if (slugMenu && slugMenu.items && slugMenu.items.length > 0) {
          return slugMenu.items;
        }
      } catch {}
    }
    return location === "HEADER" ? DEFAULT_HEADER_MENU : [];
  }
}

/**
 * Fetch a fully-resolved hierarchical menu tree by slug.
 */
export async function fetchMenuBySlug(slug: string): Promise<PublicMenu | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/menus/public/slug/${slug}`, {
      next: { revalidate: 60, tags: [`menu-slug-${slug}`] },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      return null;
    }

    return await res.json();
  } catch (err) {
    console.warn(`[MenuService] Failed to fetch menu slug ${slug}:`, err);
    return null;
  }
}

/**
 * Fetch all public active menus with their trees.
 */
export async function fetchAllPublicMenus(): Promise<PublicMenu[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/menus/public`, {
      next: { revalidate: 60, tags: ["menus-public"] },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      return [];
    }

    return await res.json();
  } catch (err) {
    console.warn("[MenuService] Failed to fetch public menus:", err);
    return [];
  }
}
