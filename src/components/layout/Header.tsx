"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { MenuItem, DEFAULT_HEADER_MENU } from "@/services/menuService";

interface HeaderProps {
  menuItems?: MenuItem[];
}

interface DestinationItem {
  name: string;
  link: string;
  img: string;
}

interface DestinationTab {
  id: string;
  label: string;
  items: DestinationItem[];
}

function isIntlDestination(name: string): boolean {
  const lower = name.toLowerCase().trim();
  return (
    lower.includes("dubai") ||
    lower.includes("uae") ||
    lower.includes("thailand") ||
    lower.includes("bali") ||
    lower.includes("maldives") ||
    lower.includes("singapore") ||
    lower.includes("vietnam") ||
    lower.includes("indonesia") ||
    lower.includes("brazil") ||
    lower.includes("sri lanka") ||
    lower.includes("turkey") ||
    lower.includes("switzerland") ||
    lower.includes("qatar") ||
    lower.includes("mauritius") ||
    lower.includes("malaysia")
  );
}

function getKnownDestImage(name: string): string {
  const lower = name.toLowerCase().trim();
  if (lower.includes("jaipur")) return "/img/hawa-mahal.svg";
  if (lower.includes("udaipur")) return "/img/udaipur-forest-img.png";
  if (lower.includes("jaisalmer")) return "/img/jaisalmer-killa.png";
  if (lower.includes("delhi")) return "/img/delhi-gate.png";
  if (lower.includes("goa")) return "/img/goa-beach-landscape.png";
  if (lower.includes("mussoorie")) return "/img/mussorie-img-anout-card.png";
  if (lower.includes("rishikesh")) return "/img/mountains.png";
  if (lower.includes("nainital")) return "/img/fiestro-destination-3.png";
  if (lower.includes("agra")) return "/img/taj-mahal.png";
  if (lower.includes("ranthambor") || lower.includes("ranthambore")) return "/img/beach-img.png";
  if (lower.includes("chandigarh")) return "/img/fiestro-destination-4.png";
  if (lower.includes("pushkar")) return "/img/fiestro-destination-4.png";
  if (lower.includes("jim corbett") || lower.includes("corbett")) return "/img/udaipur-forest-img.png";
  if (lower.includes("jodhpur")) return "/img/jodhpur-tab-1.png";
  if (lower.includes("dubai") || lower.includes("uae")) return "/img/dubai-tab-1.png";
  if (lower.includes("thailand")) return "/img/travel-guide-uae.png";
  if (lower.includes("bali")) return "/img/fiestro-destination-4.png";
  if (lower.includes("maldives")) return "/img/fiestro-destination-5.png";
  if (lower.includes("singapore")) return "/img/fiestro-destination-3.png";
  if (lower.includes("vietnam")) return "/img/fiestro-destination-3.png";
  if (lower.includes("indonesia")) return "/img/fiestro-destination-5.png";
  if (lower.includes("brazil")) return "/img/fiestro-destination-4.png";
  return "/img/fiestro-destination-1.png";
}

function getKnownDestLink(name: string, isIndia = false): string {
  const lower = name.toLowerCase().trim();
  if (lower.includes("jaipur")) return "/destination-wedding-planner-in-jaipur";
  if (lower.includes("udaipur")) return "/destination-wedding-planner-in-udaipur";
  if (lower.includes("jaisalmer")) return "/destination-wedding-planner-in-jaisalmer";
  if (lower.includes("delhi")) return "/destination-wedding-planner-in-delhi";
  if (lower.includes("goa")) return "/destination-wedding-planner-in-goa";
  if (lower.includes("mussoorie")) return "/destination-wedding-planner-in-mussoorie";
  if (lower.includes("rishikesh")) return "/destination-wedding-planner-in-rishikesh";
  if (lower.includes("nainital")) return "/destination-wedding-planner-in-nainital";
  if (lower.includes("agra")) return "/destination-wedding-planner-in-agra";
  if (lower.includes("ranthambor") || lower.includes("ranthambore")) return "/destination-wedding-planner-in-ranthambore";
  if (lower.includes("chandigarh")) return "/destination-wedding-planner-in-chandigarh";
  if (lower.includes("pushkar")) return "/destination-wedding-planner-in-pushkar";
  if (lower.includes("jim corbett") || lower.includes("corbett")) return "/destination-wedding-planner-in-jim-corbett";
  if (lower.includes("jodhpur")) return "/destination-wedding-planner-in-jodhpur";
  if (lower.includes("dubai") || lower.includes("uae")) return "/destination-wedding-in-uae";
  if (lower.includes("thailand")) return "/destination-wedding-in-thailand";
  if (lower.includes("bali")) return "/destination-wedding-in-bali";
  if (lower.includes("maldives")) return "/destination-wedding-in-maldives";
  if (lower.includes("singapore")) return "/destination-wedding-in-singapore";
  if (lower.includes("vietnam")) return "/destination-wedding-in-vietnam";
  if (lower.includes("indonesia")) return "/destination-wedding-in-indonesia";
  if (lower.includes("brazil")) return "/destination-wedding-in-brazil";
  if (lower.includes("algeria")) return "/destination-wedding-planner-in-algeria";
  if (lower.includes("afghanistan")) return "/destination-wedding-planner-in-afghanistan";

  const slugified = lower.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  // For any new Indian destination added to India, link to its destination planner page
  if (isIndia || !isIntlDestination(name)) {
    return `/destination-wedding-planner-in-${slugified}`;
  }

  // For any new International destination added to International, link to its destination page
  return `/destination-wedding-in-${slugified}`;
}

function parseDestinationItem(raw: MenuItem, isIndia = false): DestinationItem {
  const name = (raw.label || "").trim();
  const img = raw.icon && raw.icon.trim() !== "" ? raw.icon.trim() : getKnownDestImage(name);
  let link = raw.url && raw.url !== "#" ? raw.url.trim() : getKnownDestLink(name, isIndia);
  if (!link.startsWith("/") && !link.startsWith("http")) {
    link = `/${link}`;
  }
  return { name, img, link };
}

function resolveDestinationTabs(destMenuItem?: MenuItem): DestinationTab[] {
  if (!destMenuItem || !destMenuItem.children || destMenuItem.children.length === 0) {
    return [];
  }

  // Check if children contain region categories (e.g. India & International)
  const isRegionStructure = destMenuItem.children.some(
    (c) =>
      (c.children && c.children.length > 0) ||
      c.label.toLowerCase().includes("india") ||
      c.label.toLowerCase().includes("international") ||
      c.label.toLowerCase().includes("intl")
  );

  if (isRegionStructure) {
    const tabs: DestinationTab[] = destMenuItem.children.map((region) => {
      const lower = region.label.toLowerCase().trim();
      const isIntl = lower.includes("international") || lower.includes("intl");
      const id = isIntl ? "international" : lower.includes("india") ? "india" : lower.replace(/\s+/g, "-");
      const isIndiaTab = id === "india";

      // Strictly map ONLY items coming from the API - NO extra data
      const apiItems: DestinationItem[] = (region.children || []).map((c) => parseDestinationItem(c, isIndiaTab));

      return {
        id,
        label: region.label.trim(),
        items: apiItems,
      };
    });

    // Ensure India is first, International is second
    tabs.sort((a, b) => {
      if (a.id === "india") return -1;
      if (b.id === "india") return 1;
      if (a.id === "international") return -1;
      if (b.id === "international") return 1;
      return 0;
    });

    return tabs;
  }

  // If flat list of destinations: strictly partition items from API only
  const flatItems = destMenuItem.children.map((c) => parseDestinationItem(c, !isIntlDestination(c.label || "")));
  const indiaItems = flatItems.filter((i) => !isIntlDestination(i.name));
  const intlItems = flatItems.filter((i) => isIntlDestination(i.name));

  return [
    { id: "india", label: "India", items: indiaItems },
    { id: "international", label: "International", items: intlItems },
  ];
}

export default function Header({ menuItems = DEFAULT_HEADER_MENU }: HeaderProps) {
  const [items, setItems] = useState<MenuItem[]>(menuItems && menuItems.length > 0 ? menuItems : DEFAULT_HEADER_MENU);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);

  // Desktop Dropdown States
  const [desktopDestOpen, setDesktopDestOpen] = useState<boolean>(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState<boolean>(false);
  const [activeDestTab, setActiveDestTab] = useState<string>("india");

  // Mobile Drawer Dropdown States
  const [mobileDestOpen, setMobileDestOpen] = useState<boolean>(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState<boolean>(false);
  const [mobileDestTab, setMobileDestTab] = useState<string>("india");
  const [mobileDestPage, setMobileDestPage] = useState<number>(0);

  const pathname = usePathname();
  const destLeaveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const servicesLeaveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const headerNavRef = useRef<HTMLElement | null>(null);

  // Sync prop changes
  useEffect(() => {
    if (menuItems && menuItems.length > 0) {
      setItems(menuItems);
    }
  }, [menuItems]);

  // Client-side fetch to ensure immediate reflection of CMS changes
  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://cmsapi.fiestroevents.com/api/v1";
    fetch(`${apiUrl}/menus/public/slug/header-menu`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.items && data.items.length > 0) {
          setItems(data.items);
        }
      })
      .catch(() => {});
  }, []);

  // Handle sticky navbar on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns on route change
  useEffect(() => {
    setIsMobileOpen(false);
    setDesktopDestOpen(false);
    setDesktopServicesOpen(false);
    setMobileDestOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  // Close desktop dropdowns on click outside or Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerNavRef.current && !headerNavRef.current.contains(e.target as Node)) {
        setDesktopDestOpen(false);
        setDesktopServicesOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDesktopDestOpen(false);
        setDesktopServicesOpen(false);
        setIsMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Mouse hover handlers for Destinations Mega Menu
  const handleDestMouseEnter = () => {
    if (destLeaveTimerRef.current) {
      clearTimeout(destLeaveTimerRef.current);
      destLeaveTimerRef.current = null;
    }
    setDesktopServicesOpen(false);
    if (!desktopDestOpen && destinationTabs.length > 0) {
      setActiveDestTab(getMatchingTabId(destinationTabs));
    }
    setDesktopDestOpen(true);
  };

  const handleDestMouseLeave = () => {
    if (destLeaveTimerRef.current) {
      clearTimeout(destLeaveTimerRef.current);
    }
    destLeaveTimerRef.current = setTimeout(() => {
      setDesktopDestOpen(false);
    }, 220);
  };

  // Mouse hover handlers for Services Dropdown
  const handleServicesMouseEnter = () => {
    if (servicesLeaveTimerRef.current) {
      clearTimeout(servicesLeaveTimerRef.current);
      servicesLeaveTimerRef.current = null;
    }
    setDesktopDestOpen(false);
    setDesktopServicesOpen(true);
  };

  const handleServicesMouseLeave = () => {
    if (servicesLeaveTimerRef.current) {
      clearTimeout(servicesLeaveTimerRef.current);
    }
    servicesLeaveTimerRef.current = setTimeout(() => {
      setDesktopServicesOpen(false);
    }, 220);
  };

  // Helper to resolve functional URL for items when CMS returns '#'
  const getNormalizedUrl = (item: MenuItem): string => {
    if (item.url && item.url !== "#") {
      let u = item.url.trim();
      return u.startsWith("/") || u.startsWith("http") ? u : `/${u}`;
    }
    const lower = (item.label || "").trim().toLowerCase();
    if (lower === "home") return "/";
    if (lower === "about us") return "/about-us";
    if (lower === "venues") return "/venues";
    if (lower === "services") return "/services";
    if (lower.includes("destination")) return "/destinations";
    if (lower === "gallery") return "/gallery";
    if (lower === "real weddings") return "/real-weddings";
    if (lower === "blog") return "/blog";
    if (lower.includes("contact")) return "/contact-us";
    return item.url || "#";
  };

  // Resolve dynamic destination tabs (India and International)
  const destMenuItem = items.find((it) => (it.label || "").trim().toLowerCase().includes("destination"));
  const destinationTabs = resolveDestinationTabs(destMenuItem);

  // Helper to determine if a destination item matches current page pathname
  const isDestActive = (dest: DestinationItem): boolean => {
    if (!pathname) return false;
    const cleanPath = pathname.toLowerCase().replace(/\/$/, "");

    // Destination cards should ONLY highlight on destination pages, never on venues/hotels, blogs, services, etc.
    if (
      cleanPath.startsWith("/venues") ||
      cleanPath.startsWith("/event-venues") ||
      cleanPath.startsWith("/blog") ||
      cleanPath.startsWith("/real-weddings") ||
      cleanPath.startsWith("/gallery") ||
      cleanPath.startsWith("/services") ||
      cleanPath.startsWith("/wedding-planning-services") ||
      cleanPath.startsWith("/corporate-event-management") ||
      cleanPath.startsWith("/types-of-wedding") ||
      cleanPath.startsWith("/about-us") ||
      cleanPath.startsWith("/contact-us") ||
      cleanPath === "" ||
      cleanPath === "/"
    ) {
      return false;
    }

    let cleanLink = (dest.link || "").toLowerCase().replace(/\/$/, "");
    if (cleanLink.startsWith("http")) {
      try {
        cleanLink = new URL(cleanLink).pathname.toLowerCase().replace(/\/$/, "");
      } catch {}
    }

    // 1. Direct exact match with destination link (e.g. /destination-wedding-planner-in-pushkar)
    if (cleanLink && cleanLink !== "#" && cleanLink !== "/" && cleanPath === cleanLink) {
      return true;
    }

    // 2. Exact match with standard destination routes
    const destSlug = dest.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    if (destSlug) {
      const allowedDestRoutes = [
        `/destination-wedding-planner-in-${destSlug}`,
        `/destination-wedding-in-${destSlug}`,
      ];

      if (destSlug === "pushkar") {
        allowedDestRoutes.push(
          "/destination-wedding-planner-in-pushkar",
          "/destination-wedding-in-pushkar"
        );
      } else if (destSlug === "udaipur") {
        allowedDestRoutes.push(
          "/destination-wedding-planner-in-udaipur",
          "/destination-wedding-in-udaipur"
        );
      } else if (destSlug === "jaipur") {
        allowedDestRoutes.push(
          "/destination-wedding-planner-in-jaipur",
          "/destination-wedding-in-jaipur"
        );
      } else if (destSlug === "ranthambor" || destSlug === "ranthambore") {
        allowedDestRoutes.push(
          "/destination-wedding-planner-in-ranthambore",
          "/destination-wedding-in-ranthambore",
          "/destination-wedding-planner-in-ranthambor",
          "/destination-wedding-in-ranthambor"
        );
      } else if (destSlug === "dubai" || destSlug === "uae") {
        allowedDestRoutes.push(
          "/destination-wedding-in-uae",
          "/destination-wedding-in-dubai",
          "/destination-wedding-planner-in-uae",
          "/destination-wedding-planner-in-dubai"
        );
      } else if (destSlug === "jim-corbett" || destSlug === "corbett") {
        allowedDestRoutes.push(
          "/destination-wedding-planner-in-jim-corbett",
          "/destination-wedding-in-jim-corbett"
        );
      }

      if (allowedDestRoutes.some((route) => cleanPath === route)) {
        return true;
      }
    }

    return false;
  };

  // Helper to check if link or child is active
  const isItemActive = (item: MenuItem): boolean => {
    const labelLower = (item.label || "").trim().toLowerCase();
    if (labelLower.includes("destination")) {
      return destinationTabs.some((tab) => tab.items && tab.items.some(isDestActive));
    }
    const url = getNormalizedUrl(item);
    if (!url || url === "#") {
      if (item.children && item.children.length > 0) {
        return item.children.some((child) => isItemActive(child));
      }
      return false;
    }
    if (url === "/" && pathname === "/") return true;
    if (url !== "/" && pathname === url) return true;
    if (url !== "/" && pathname.startsWith(`${url}/`)) return true;
    if (item.children && item.children.length > 0) {
      return item.children.some((child) => isItemActive(child));
    }
    return false;
  };

  // Helper to find which tab (india or international) contains the current page's destination
  const getMatchingTabId = (tabs: DestinationTab[]): string => {
    if (!pathname) return "india";
    for (const tab of tabs) {
      if (tab.items && tab.items.some(isDestActive)) {
        return tab.id;
      }
    }
    return "india";
  };

  // Auto-activate the region tab (India / International) based on current destination page
  useEffect(() => {
    if (destinationTabs.length > 0) {
      const matched = getMatchingTabId(destinationTabs);
      setActiveDestTab(matched);
      setMobileDestTab(matched);

      // On mobile, if active item is in page 2, auto-select page 2
      const matchedTabObj = destinationTabs.find((t) => t.id === matched);
      if (matchedTabObj && matchedTabObj.items) {
        const activeIdx = matchedTabObj.items.findIndex(isDestActive);
        if (activeIdx >= 10) {
          setMobileDestPage(1);
        } else {
          setMobileDestPage(0);
        }
      }
    }
  }, [pathname, items]);

  const currentDesktopTab = destinationTabs.find((t) => t.id === activeDestTab) || destinationTabs[0];

  // Mobile destinations pagination (5 columns x 2 rows = 10 per page)
  const currentMobileTab = destinationTabs.find((t) => t.id === mobileDestTab) || destinationTabs[0];
  const mobileTabItems = currentMobileTab?.items || [];
  const mobilePage1 = mobileTabItems.slice(0, 10);
  const mobilePage2 = mobileTabItems.slice(10, 20);
  const mobileDisplayItems = mobileDestPage === 0 ? mobilePage1 : mobilePage2.length > 0 ? mobilePage2 : mobilePage1;

  return (
    <>
      <header className={`header-wrapper${isScrolled ? " is-sticky" : ""}`} role="banner">
        <div className="container-width">
          <div className="navbar-capsule d-flex align-items-center justify-content-between position-relative">
            {/* Brand Logo */}
            <div className="d-flex align-items-center">
              <Link href="/" className="text-decoration-none d-flex align-items-center" aria-label="Fiestro Events Home">
                <Image
                  src="/img/fiestro-logo.svg"
                  alt="Fiestro Events Logo"
                  width={160}
                  height={40}
                  priority
                  loading="eager"
                  className="object-fit-contain logo-img"
                />
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav
              ref={headerNavRef}
              className="d-none d-xl-flex align-items-center gap-3 gap-xxl-4"
              role="navigation"
              aria-label="Main Navigation"
            >
              {items.map((item) => {
                const labelLower = (item.label || "").trim().toLowerCase();
                const isDestination = labelLower.includes("destination");
                const isServices = labelLower === "services";
                const hasChildren = item.children && item.children.length > 0;
                const active = isItemActive(item);

                // 1. FIESTRO DESTINATION MEGA-MENU (FRAME 1300 DESIGN)
                if (isDestination) {
                  return (
                    <div
                      key={item.id || item.uuid}
                      className="mega-dropdown-wrapper"
                      onMouseEnter={handleDestMouseEnter}
                      onMouseLeave={handleDestMouseLeave}
                    >
                      <button
                        type="button"
                        className={`nav-link-custom dropdown-toggle border-0 bg-transparent d-inline-flex align-items-center gap-1 ${
                          active || desktopDestOpen ? "active" : ""
                        } ${item.css_class || ""}`}
                        onClick={() => {
                          setDesktopServicesOpen(false);
                          if (!desktopDestOpen && destinationTabs.length > 0) {
                            setActiveDestTab(getMatchingTabId(destinationTabs));
                          }
                          setDesktopDestOpen(!desktopDestOpen);
                        }}
                        aria-expanded={desktopDestOpen}
                        aria-haspopup="true"
                      >
                        {item.label}
                        <i
                          className={`bi bi-chevron-down ms-1 dropdown-chevron ${desktopDestOpen ? "rotated" : ""}`}
                          aria-hidden="true"
                        ></i>
                      </button>

                      {/* Mega Menu Dropdown */}
                      {desktopDestOpen && (
                        <div
                          className="fiestro-mega-menu"
                          onMouseEnter={handleDestMouseEnter}
                          onMouseLeave={handleDestMouseLeave}
                          role="region"
                          aria-label="Destinations Mega Menu"
                        >
                          {/* Sidebar with Title and Region Tabs */}
                          <div className="mega-menu-sidebar">
                            <h3 className="mega-menu-title">
                              Plan Your Dream<br />Wedding In
                            </h3>

                            <div className="mega-menu-tabs" role="tablist">
                              {destinationTabs.map((tab) => {
                                const isTabActive = activeDestTab === tab.id;
                                return (
                                  <button
                                    key={tab.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isTabActive}
                                    className={`mega-tab-btn ${isTabActive ? "is-active" : ""}`}
                                    onClick={() => setActiveDestTab(tab.id)}
                                    onMouseEnter={() => setActiveDestTab(tab.id)}
                                  >
                                    <span>{tab.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* 7-Column Circular Destinations Grid */}
                          <div className="mega-menu-content">
                            {currentDesktopTab && currentDesktopTab.items && currentDesktopTab.items.length > 0 ? (
                              <div className="mega-destinations-grid">
                                {currentDesktopTab.items.map((dest, idx) => {
                                  const isCardActive = isDestActive(dest);
                                  return (
                                    <Link
                                      key={`${dest.name}-${idx}`}
                                      href={dest.link}
                                      className={`mega-dest-card ${isCardActive ? "is-active" : ""}`}
                                      onClick={() => setDesktopDestOpen(false)}
                                    >
                                      <div className="mega-dest-img-wrap">
                                        <img
                                          src={dest.img}
                                          alt={dest.name}
                                          className="mega-dest-img"
                                          loading="lazy"
                                          onError={(e) => {
                                            (e.currentTarget as HTMLImageElement).src = getKnownDestImage(dest.name);
                                          }}
                                        />
                                      </div>
                                      <span className="mega-dest-name">{dest.name}</span>
                                    </Link>
                                  );
                                })}
                              </div>
                            ) : (
                              <div className="d-flex align-items-center justify-content-center h-100 py-4 text-muted">
                                No destinations available
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                // 2. SERVICES DROPDOWN MENU
                if (isServices && hasChildren) {
                  return (
                    <div
                      key={item.id || item.uuid}
                      className="services-dropdown-wrapper"
                      onMouseEnter={handleServicesMouseEnter}
                      onMouseLeave={handleServicesMouseLeave}
                    >
                      <button
                        type="button"
                        className={`nav-link-custom dropdown-toggle border-0 bg-transparent d-inline-flex align-items-center gap-1 ${
                          active || desktopServicesOpen ? "active" : ""
                        } ${item.css_class || ""}`}
                        onClick={() => {
                          setDesktopDestOpen(false);
                          setDesktopServicesOpen(!desktopServicesOpen);
                        }}
                        aria-expanded={desktopServicesOpen}
                        aria-haspopup="true"
                      >
                        {item.label}
                        <i
                          className={`bi bi-chevron-down ms-1 dropdown-chevron ${desktopServicesOpen ? "rotated" : ""}`}
                          aria-hidden="true"
                        ></i>
                      </button>

                      {desktopServicesOpen && (
                        <div
                          className="services-dropdown-menu"
                          onMouseEnter={handleServicesMouseEnter}
                          onMouseLeave={handleServicesMouseLeave}
                        >
                          {item.children!.map((child) => {
                            const childActive = isItemActive(child);
                            return (
                              <Link
                                key={child.id || child.uuid}
                                className={`services-dropdown-item ${childActive ? "active" : ""} ${child.css_class || ""}`}
                                href={getNormalizedUrl(child)}
                                onClick={() => setDesktopServicesOpen(false)}
                                target={child.open_in_new_tab ? "_blank" : undefined}
                                rel={child.open_in_new_tab ? "noopener noreferrer" : undefined}
                              >
                                {child.label}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                // 3. GENERIC DROPDOWN FOR ANY OTHER MENU WITH CHILDREN
                if (hasChildren) {
                  return (
                    <div key={item.id || item.uuid} className="dropdown nav-item-dropdown">
                      <button
                        type="button"
                        className={`nav-link-custom dropdown-toggle border-0 bg-transparent d-inline-flex align-items-center gap-1 ${
                          active ? "active" : ""
                        } ${item.css_class || ""}`}
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        {item.label}
                        <i className="bi bi-chevron-down ms-1 dropdown-chevron" aria-hidden="true"></i>
                      </button>
                      <ul className="dropdown-menu nav-dropdown-menu border-0 shadow-sm rounded-3">
                        {item.children!.map((child) => {
                          const childActive = isItemActive(child);
                          return (
                            <li key={child.id || child.uuid}>
                              <Link
                                className={`dropdown-item ${childActive ? "active" : ""} ${child.css_class || ""}`}
                                href={getNormalizedUrl(child)}
                                target={child.open_in_new_tab ? "_blank" : undefined}
                                rel={child.open_in_new_tab ? "noopener noreferrer" : undefined}
                              >
                                {child.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                }

                // 4. STANDARD DIRECT LINK
                return (
                  <Link
                    key={item.id || item.uuid}
                    href={getNormalizedUrl(item)}
                    className={`nav-link-custom ${active ? "active" : ""} ${item.css_class || ""}`}
                    target={item.open_in_new_tab ? "_blank" : undefined}
                    rel={item.open_in_new_tab ? "noopener noreferrer" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Menu Icon on Right Side in Mobile View */}
            <div className="d-flex d-xl-none align-items-center">
              <button
                type="button"
                className="mobile-nav-toggle p-0 border-0 bg-transparent"
                onClick={() => setIsMobileOpen((prev) => !prev)}
                aria-label="Open Navigation Menu"
                aria-expanded={isMobileOpen}
              >
                <img
                  src="/img/mobile-menu.svg"
                  alt="Open Mobile Menu"
                  width={24}
                  height={24}
                  className="mobile-nav-grid-icon"
                  style={{
                    transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                    transform: isMobileOpen
                      ? "rotate(90deg) scale(0.9)"
                      : "rotate(0deg) scale(1)",
                  }}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`mobile-drawer-backdrop ${isMobileOpen ? "is-open" : ""}`}
        onClick={() => setIsMobileOpen(false)}
        aria-hidden={!isMobileOpen}
      />

      {/* Mobile Offcanvas Drawer */}
      <div
        className={`mobile-drawer ${isMobileOpen ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Menu"
      >
        {/* Drawer Header */}
        <div className="mobile-drawer-header d-flex align-items-center justify-content-between">
          <Link href="/" onClick={() => setIsMobileOpen(false)} aria-label="Fiestro Events Home">
            <Image
              src="/img/fiestro-logo.svg"
              alt="Fiestro Events Logo"
              width={140}
              height={36}
              priority
              className="object-fit-contain"
            />
          </Link>
          <button
            type="button"
            className="mobile-drawer-close-btn"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close Navigation Menu"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#232323"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="mobile-drawer-body">
          <nav className="mobile-drawer-nav" role="navigation" aria-label="Mobile Main Navigation">
            {items.map((item) => {
              const labelLower = (item.label || "").trim().toLowerCase();
              const isDestination = labelLower.includes("destination");
              const isServices = labelLower === "services" || (item.children && item.children.length > 0 && !isDestination);
              const active = isItemActive(item);

              // 1. Fiestro Destinations Collapsible Item with Dynamic API Data
              if (isDestination) {
                return (
                  <div key={item.id || item.uuid} className="mobile-nav-group">
                    <button
                      type="button"
                      className="mobile-nav-item mobile-nav-accordion-toggle"
                      onClick={() => setMobileDestOpen(!mobileDestOpen)}
                      aria-expanded={mobileDestOpen}
                    >
                      <span>{item.label.trim().toLowerCase() === "fiestro destination" ? "Fiestro Destinations" : item.label.trim()}</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#232323"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`mobile-accordion-arrow ${mobileDestOpen ? "rotated" : ""}`}
                      >
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </button>

                    {mobileDestOpen && (
                      <div className="mobile-dest-collapse show">
                        {/* Segmented Tabs: India / International */}
                        <div className="mobile-dest-pill-tabs">
                          {destinationTabs.map((tab) => {
                            const isTabActive = mobileDestTab === tab.id;
                            return (
                              <button
                                key={tab.id}
                                type="button"
                                className={`mobile-dest-pill-tab ${isTabActive ? "is-active" : ""}`}
                                onClick={() => {
                                  setMobileDestTab(tab.id);
                                  setMobileDestPage(0);
                                }}
                              >
                                <span>{tab.label}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* 5-Column Grid */}
                        <div className="mobile-dest-circle-grid">
                          {mobileDisplayItems.map((dest, dIdx) => {
                            const isCardActive = isDestActive(dest);
                            return (
                              <Link
                                key={`${dest.name}-${dIdx}`}
                                href={dest.link}
                                className={`mobile-dest-circle-item ${isCardActive ? "is-active" : ""}`}
                                onClick={() => setIsMobileOpen(false)}
                              >
                                <div className="mobile-dest-circle-avatar">
                                  <img
                                    src={dest.img}
                                    alt={dest.name}
                                    className="mobile-dest-circle-thumb"
                                    loading="lazy"
                                    onError={(e) => {
                                      (e.currentTarget as HTMLImageElement).src = getKnownDestImage(dest.name);
                                    }}
                                  />
                                </div>
                                <span className="mobile-dest-circle-label">{dest.name}</span>
                              </Link>
                            );
                          })}
                        </div>

                        {/* Pagination Dots */}
                        {currentMobileTab?.items && currentMobileTab.items.length > 10 && (
                          <div className="mobile-dest-dots-wrap">
                            <button
                              type="button"
                              className={`mobile-dest-dot-indicator ${mobileDestPage === 0 ? "is-active" : ""}`}
                              onClick={() => setMobileDestPage(0)}
                              aria-label="Destinations Page 1"
                            />
                            <button
                              type="button"
                              className={`mobile-dest-dot-indicator ${mobileDestPage === 1 ? "is-active" : ""}`}
                              onClick={() => setMobileDestPage(1)}
                              aria-label="Destinations Page 2"
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              }

              // 2. Services Collapsible Item
              if (isServices) {
                const subItems = item.children && item.children.length > 0 ? item.children : [
                  { id: 101, uuid: "srv-corp", label: "Corporate Event Management", url: "/services" },
                  { id: 102, uuid: "srv-wed", label: "Wedding Planning Services", url: "/wedding-planning-services" },
                ];

                return (
                  <div key={item.id || item.uuid} className="mobile-nav-group">
                    <button
                      type="button"
                      className="mobile-nav-item mobile-nav-accordion-toggle"
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      aria-expanded={mobileServicesOpen}
                    >
                      <span>{item.label.trim()}</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#232323"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`mobile-accordion-arrow ${mobileServicesOpen ? "rotated" : ""}`}
                      >
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </button>

                    {mobileServicesOpen && (
                      <div className="mobile-submenu-collapse show">
                        <div className="mobile-submenu-inner">
                          {subItems.map((child: any) => (
                            <Link
                              key={child.id || child.uuid}
                              href={getNormalizedUrl(child)}
                              className="mobile-submenu-item"
                              onClick={() => setIsMobileOpen(false)}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              // 3. Standard Links (Home, About Us, Venues, Gallery, Real Weddings, Blog, Contact Us)
              return (
                <Link
                  key={item.id || item.uuid}
                  href={getNormalizedUrl(item)}
                  className={`mobile-nav-item ${active ? "active" : ""}`}
                  onClick={() => setIsMobileOpen(false)}
                  target={item.open_in_new_tab ? "_blank" : undefined}
                  rel={item.open_in_new_tab ? "noopener noreferrer" : undefined}
                >
                  <span>{item.label.trim()}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </>
  );
}

