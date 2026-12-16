"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { MenuItem, fetchMenuByLocation } from "@/services/menuService";

interface FooterProps {
  menuItems?: MenuItem[];
}

interface SimpleLink {
  label: string;
  url: string;
}

const defaultNavLinks: SimpleLink[] = [
  { label: "About Us", url: "/about-us" },
  { label: "Venues", url: "/venues" },
  { label: "Gallery", url: "/gallery" },
  { label: "Real Weddings", url: "/real-weddings" },
  { label: "Blog", url: "/blog" },
  { label: "Contact Us", url: "/contact-us" },
];

const defaultIndiaLinks: SimpleLink[] = [
  { label: "Destination Wedding In Jaipur", url: "/destination-wedding-planner-in-jaipur" },
  { label: "Destination Wedding In Jim Corbett", url: "/destination-wedding-planner-in-jim-corbett" },
  { label: "Destination Wedding In Goa", url: "/destination-wedding-planner-in-goa" },
  { label: "Destination Wedding In Mussoorie", url: "/destination-wedding-planner-in-mussoorie" },
  { label: "Destination Wedding In Udaipur", url: "/destination-wedding-planner-in-udaipur" },
  { label: "Destination Wedding In Jaisalmer", url: "/destination-wedding-planner-in-jaisalmer" },
  { label: "Destination Wedding In Jodhpur", url: "/destination-wedding-planner-in-jodhpur" },
  { label: "Destination Wedding In Delhi", url: "/destination-wedding-planner-in-delhi" },
  { label: "Destination Wedding In Ranthambore", url: "/destination-wedding-planner-in-ranthambore" },
  { label: "Destination Wedding In Pushkar", url: "#" },
  { label: "Destination Wedding In Agra", url: "/destination-wedding-planner-in-agra" },
  { label: "Destination Wedding In Rishikesh", url: "/destination-wedding-planner-in-rishikesh" },
  { label: "Destination Wedding In Nainital", url: "/destination-wedding-planner-in-nainital" },
  { label: "Destination Wedding In Chandigarh", url: "/destination-wedding-planner-in-chandigarh" },
];

const defaultGlobalLinks: SimpleLink[] = [
  { label: "Destination Wedding In UAE", url: "/destination-wedding-in-uae" },
  { label: "Destination Wedding In Thailand", url: "/destination-wedding-in-thailand" },
  { label: "Destination Wedding In Vietnam", url: "/destination-wedding-in-vietnam" },
  { label: "Destination Wedding In Maldives", url: "/destination-wedding-in-maldives" },
  { label: "Destination Wedding In Brazil", url: "/destination-wedding-in-brazil" },
  { label: "Destination Wedding In Indonesia", url: "/destination-wedding-in-indonesia" },
  { label: "Destination Wedding Planner in Algeria", url: "/destination-wedding-planner-in-algeria" },
  { label: "Destination Wedding Planner in Afghanistan", url: "/destination-wedding-planner-in-afghanistan" },
];

const defaultTypesLinks: SimpleLink[] = [
  { label: "Royal Palace Wedding", url: "#" },
  { label: "Beach Wedding", url: "#" },
  { label: "Mountain Wedding", url: "#" },
  { label: "Garden Wedding", url: "#" },
  { label: "Backwater Wedding", url: "#" },
  { label: "Desert Wedding", url: "#" },
];

const defaultServicesLinks: SimpleLink[] = [
  { label: "Wedding Planning", url: "/wedding-planning-services" },
  { label: "Corporate Events", url: "#" },
];

const slugMap: Record<string, string> = {
  "about us": "/about-us",
  "venues": "/venues",
  "gallery": "/gallery",
  "real weddings": "/real-weddings",
  "blog": "/blog",
  "contact us": "/contact-us",
  "destination wedding in jaipur": "/destination-wedding-planner-in-jaipur",
  "destination wedding in jim corbett": "/destination-wedding-planner-in-jim-corbett",
  "destination wedding in goa": "/destination-wedding-planner-in-goa",
  "destination wedding in mussoorie": "/destination-wedding-planner-in-mussoorie",
  "destination wedding in udaipur": "/destination-wedding-planner-in-udaipur",
  "destination wedding in jaisalmer": "/destination-wedding-planner-in-jaisalmer",
  "destination wedding in jodhpur": "/destination-wedding-planner-in-jodhpur",
  "destination wedding in delhi": "/destination-wedding-planner-in-delhi",
  "destination wedding in ranthambore": "/destination-wedding-planner-in-ranthambore",
  "destination wedding in pushkar": "#",
  "destination wedding in agra": "/destination-wedding-planner-in-agra",
  "destination wedding in rishikesh": "/destination-wedding-planner-in-rishikesh",
  "destination wedding in nainital": "/destination-wedding-planner-in-nainital",
  "destination wedding in chandigarh": "/destination-wedding-planner-in-chandigarh",
  "destination wedding in uae": "/destination-wedding-in-uae",
  "destination wedding in thailand": "/destination-wedding-in-thailand",
  "destination wedding in vietnam": "/destination-wedding-in-vietnam",
  "destination wedding in maldives": "/destination-wedding-in-maldives",
  "destination wedding in brazil": "/destination-wedding-in-brazil",
  "destination wedding in indonesia": "/destination-wedding-in-indonesia",
  "destination wedding planner in algeria": "/destination-wedding-planner-in-algeria",
  "destination wedding planner in afghanistan": "/destination-wedding-planner-in-afghanistan",
  "wedding planning": "/wedding-planning-services",
  "royal palace wedding": "#",
  "beach wedding": "#",
  "mountain wedding": "#",
  "garden wedding": "#",
  "backwater wedding": "#",
  "desert wedding": "#",
  "corporate events": "#",
};

const getResolvedUrl = (item: MenuItem, defaultUrl: string = "#"): string => {
  if (item.url && item.url !== "#" && item.url.trim() !== "") {
    return item.url;
  }
  const labelLower = item.label.toLowerCase().trim();
  return slugMap[labelLower] || item.url || defaultUrl;
};

export default function Footer({ menuItems = [] }: FooterProps) {

  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [dynamicMenus, setDynamicMenus] = useState<MenuItem[]>(menuItems);

  useEffect(() => {
    if (!menuItems || menuItems.length === 0) {
      fetchMenuByLocation("FOOTER")
        .then((items) => {
          if (items && items.length > 0) {
            setDynamicMenus(items);
          }
        })
        .catch(() => {});
    } else {
      setDynamicMenus(menuItems);
    }
  }, [menuItems]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (totalHeight > 0) {
        const currentScroll = window.scrollY;
        const progress = Math.min(100, Math.max(0, (currentScroll / totalHeight) * 100));
        setScrollProgress(progress);
        setShowScrollTop(currentScroll > 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Find 5 menu groups dynamically from CMS
  const findMenuSection = (keyword: string) => {
    return dynamicMenus.find((m) =>
      m.label.toLowerCase().includes(keyword.toLowerCase())
    );
  };

  const navSection = findMenuSection("navigation");
  const indiaSection = findMenuSection("india");
  const globalSection = findMenuSection("global");
  const typesSection = findMenuSection("type");
  const servicesSection = findMenuSection("service");
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({});

  const toggleMenu = (key: string) => {
    setExpandedMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderLinks = (
    items: MenuItem[] | undefined,
    defaultItems: SimpleLink[],
    isMobile: boolean = false
  ) => {
    const linkClass = isMobile ? "footer-mobile-link-item" : "footer-link-item";
    const menuKey = `${isMobile ? "m" : "d"}-${defaultItems[0]?.label || "menu"}`;
    const isExpanded = !!expandedMenus[menuKey];

    const renderToggle = (total: number) =>
      total > 5 ? (
        <li key={`${menuKey}-toggle`}>
          <button
            type="button"
            onClick={() => toggleMenu(menuKey)}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              marginTop: "4px",
              color: "#f2612d",
              fontWeight: 600,
              fontSize: "0.9rem",
              cursor: "pointer",
            }}
          >
            {isExpanded ? "Read Less" : "Read More"}
          </button>
        </li>
      ) : null;

    if (items && items.length > 0) {
      const visibleItems = isExpanded ? items : items.slice(0, 5);
      return (
        <>
          {visibleItems.map((item) => (
            <li key={item.id || item.uuid || item.label}>
              <Link
                href={getResolvedUrl(item)}
                className={`${linkClass} ${item.css_class || ""}`.trim()}
                target={item.open_in_new_tab ? "_blank" : undefined}
                rel={item.open_in_new_tab ? "noopener noreferrer" : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
          {renderToggle(items.length)}
        </>
      );
    }

    const visibleDefaults = isExpanded ? defaultItems : defaultItems.slice(0, 5);
    return (
      <>
        {visibleDefaults.map((item, idx) => (
          <li key={idx}>
            <Link href={item.url} className={linkClass}>
              {item.label}
            </Link>
          </li>
        ))}
        {renderToggle(defaultItems.length)}
      </>
    );
  };

  return (
    <>
      {/* Footer Section */}
      <footer className="footer-section pb-3" style={{ backgroundColor: "#fffaf7" }}>
        <div className="container-width">
          {/* Desktop Footer View */}
          <div className="d-none d-lg-block">
            {/* Top Footer Row */}
            <div className="row justify-content-between mb-5 gy-4">
              {/* Column 1: Logo, Tagline, Social Icons, Contact */}
              <div className="col-lg-5 col-md-12">
                <div className="mb-3">
                  <Image
                    src="/img/fiestro-logo.svg"
                    alt="Fiestro Events Logo"
                    width={160}
                    height={40}
                    className="object-fit-contain"
                  />
                </div>
                <h3 className="footer-heading mb-4">Creating Unforgettable Events</h3>

                {/* Social Media Buttons (Instagram 1st with orange bg, then WhatsApp, YouTube, Facebook, Pinterest) */}
                <div className="d-flex align-items-center gap-3 mb-4">
                  <a
                    href="https://www.instagram.com/fiestroeventswedding"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn"
                    aria-label="Instagram"
                  >
                    <i className="bi bi-instagram"></i>
                  </a>
                  <a
                    href="https://wa.me/917838426565"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn"
                    aria-label="WhatsApp"
                  >
                    <i className="bi bi-whatsapp"></i>
                  </a>
                  <a
                    href="https://www.youtube.com/@fiestroeventswedding"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn"
                    aria-label="YouTube"
                  >
                    <i className="bi bi-youtube"></i>
                  </a>
                  <a
                    href="https://www.facebook.com/FiestroEvents/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn"
                    aria-label="Facebook"
                  >
                    <i className="bi bi-facebook"></i>
                  </a>
                  <a
                    href="https://in.pinterest.com/fiestroevents/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn"
                    aria-label="Pinterest"
                  >
                    <i className="bi bi-pinterest"></i>
                  </a>
                </div>

                {/* Contact Details (Phone | Email | Find Us On Google) */}
                <div className="d-flex align-items-center flex-wrap gap-3">
                  <a href="tel:+91-7838426565" className="footer-contact-link d-flex align-items-center gap-2">
                    <i className="bi bi-telephone"></i>
                    <span>+91-7838426565</span>
                  </a>
                  <div className="vr" style={{ height: "18px", opacity: 0.2 }}></div>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=info@fiestroevents.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-contact-link d-flex align-items-center gap-2"
                  >
                    <i className="bi bi-envelope"></i>
                    <span>info@fiestroevents.com</span>
                  </a>
                  <div className="vr" style={{ height: "18px", opacity: 0.2 }}></div>
                  <a
                    href="https://share.google/tW0HyPkVvSuYcFQm8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-contact-link d-flex align-items-center gap-2"
                  >
                    <i className="bi bi-google"></i>
                    <span>Find Us On Google</span>
                  </a>
                </div>
              </div>

              {/* Column 2: Navigations */}
              <div className="col-lg-2 col-md-6">
                <h3 className="footer-heading mb-4">{navSection?.label || "Navigations"}</h3>
                <ul className="footer-link-list">
                  {renderLinks(navSection?.children, defaultNavLinks, false)}
                </ul>
              </div>

              {/* Column 3: Let's Start Planning CTA */}
              <div className="col-lg-5 col-md-6">
                <h3 className="footer-heading mb-3">
                  Let's Start Planning Your Dream Wedding With Fiestro
                </h3>
                <p className="footer-desc-text mb-4">
                  At Fiestro Events, we create elegant and seamless destination weddings through thoughtful planning and creative design.
                </p>
                <div>
                  <Link href="/contact-us" className="btn btn-begin-story">
                    Begin Your Story
                  </Link>
                </div>
              </div>
            </div>

            {/* Divider Line */}
            <hr className="my-5" style={{ borderColor: "#EAEAEA", opacity: 0.8 }} />

            {/* Bottom Footer Row (4 Columns) */}
            <div className="row gy-4 d-flex justify-content-between">
              {/* Column 1: Destination Wedding In India */}
              <div className="col-lg-3 col-md-6">
                <h3 className="footer-heading mb-4">{indiaSection?.label || "Destination Wedding In India"}</h3>
                <ul className="footer-link-list">
                  {renderLinks(indiaSection?.children, defaultIndiaLinks, false)}
                </ul>
              </div>

              {/* Column 2: Global Weddings */}
              <div className="col-lg-3 col-md-6">
                <h3 className="footer-heading mb-4">{globalSection?.label || "Global Weddings"}</h3>
                <ul className="footer-link-list">
                  {renderLinks(globalSection?.children, defaultGlobalLinks, false)}
                </ul>
              </div>

              {/* Column 3: Wedding Types We Organize */}
              <div className="col-lg-3 col-md-6">
                <h3 className="footer-heading mb-4">{typesSection?.label || "Wedding Types We Organize"}</h3>
                <ul className="footer-link-list">
                  {renderLinks(typesSection?.children, defaultTypesLinks, false)}
                </ul>
              </div>

              {/* Column 4: Services */}
              <div className="col-lg-2 col-md-6">
                <h3 className="footer-heading mb-4">{servicesSection?.label || "Services"}</h3>
                <ul className="footer-link-list">
                  {renderLinks(servicesSection?.children, defaultServicesLinks, false)}
                </ul>
              </div>
            </div>
          </div>

          {/* Mobile Footer View */}
          <div className="d-block d-lg-none py-2">
            {/* 1. Brand Logo, Tagline, Socials & Contact */}
            <div className="mb-4 text-center">
              <div className="mb-3">
                <Image
                  src="/img/fiestro-logo.svg"
                  alt="Fiestro Events Logo"
                  width={155}
                  height={38}
                  className="object-fit-contain"
                />
              </div>
              <h3 className="footer-mobile-tagline mb-3">Creating Unforgettable Events</h3>

              {/* 5 Social Media Buttons (Instagram 1st with orange bg, then WhatsApp, YouTube, Facebook, Pinterest) */}
              <div className="d-flex align-items-center justify-content-center gap-2 gap-sm-3 mb-4">
                <a
                  href="https://www.instagram.com/fiestroeventswedding"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-mobile-social-btn"
                  aria-label="Instagram"
                >
                  <i className="bi bi-instagram"></i>
                </a>
                <a
                  href="https://wa.me/917838426565"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-mobile-social-btn"
                  aria-label="WhatsApp"
                >
                  <i className="bi bi-whatsapp"></i>
                </a>
                <a
                  href="https://www.youtube.com/@fiestroeventswedding"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-mobile-social-btn"
                  aria-label="YouTube"
                >
                  <i className="bi bi-youtube"></i>
                </a>
                <a
                  href="https://www.facebook.com/FiestroEvents/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-mobile-social-btn"
                  aria-label="Facebook"
                >
                  <i className="bi bi-facebook"></i>
                </a>
                <a
                  href="https://in.pinterest.com/fiestroevents/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-mobile-social-btn"
                  aria-label="Pinterest"
                >
                  <i className="bi bi-pinterest"></i>
                </a>
              </div>

              {/* Contact Details in a single horizontal row (Phone | Email | Find Us On Google) */}
              <div className="d-flex align-items-center justify-content-center flex-wrap gap-2 text-nowrap">
                <a href="tel:+91-7838426565" className="footer-mobile-contact-link d-flex align-items-center gap-1">
                  <i className="bi bi-telephone"></i>
                  <span>+91-7838426565</span>
                </a>
                <div className="vr mx-1 mx-sm-2" style={{ height: "16px", opacity: 0.25 }}></div>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=info@fiestroevents.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-mobile-contact-link d-flex align-items-center gap-1"
                >
                  <i className="bi bi-envelope"></i>
                  <span>info@fiestroevents.com</span>
                </a>
                <div className="vr mx-1 mx-sm-2" style={{ height: "16px", opacity: 0.25 }}></div>
                <a
                  href="https://share.google/tW0HyPkVvSuYcFQm8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-mobile-contact-link d-flex align-items-center gap-1"
                >
                  <i className="bi bi-google"></i>
                  <span>Find Us On Google</span>
                </a>
              </div>
            </div>

            {/* 2. Planning CTA Block (Centered) */}
            <div className="text-center my-5 py-2 mt-2">
              <h3 className="footer-mobile-cta-title mx-auto mb-2">
                Let's Start Planning Your<br />Dream Wedding With Fiestro
              </h3>
              <p className="footer-mobile-cta-desc mx-auto mb-4">
                At Fiestro Events, we create elegant and seamless destination weddings through thoughtful planning and creative design.
              </p>
              <div className="d-flex justify-content-center">
                <Link href="/contact-us" className="btn btn-begin-story">
                  Begin Your Story
                </Link>
              </div>
            </div>

            {/* 3. Navigations & Services side-by-side (2 columns) */}
            <div className="row mb-4 gy-4">
              <div className="col-6">
                <h3 className="footer-mobile-heading mb-3">{navSection?.label || "Navigations"}</h3>
                <ul className="footer-mobile-link-list">
                  {renderLinks(navSection?.children, defaultNavLinks, true)}
                </ul>
              </div>

              <div className="col-6">
                <h3 className="footer-mobile-heading mb-3">{servicesSection?.label || "Services"}</h3>
                <ul className="footer-mobile-link-list">
                  {renderLinks(servicesSection?.children, defaultServicesLinks, true)}
                </ul>
              </div>
            </div>

            {/* 4. Destination Wedding In India */}
            <div className="mb-4 pt-2">
              <h3 className="footer-mobile-heading mb-3">{indiaSection?.label || "Destination Wedding In India"}</h3>
              <ul className="footer-mobile-link-list">
                {renderLinks(indiaSection?.children, defaultIndiaLinks, true)}
              </ul>
            </div>

            {/* 5. Global Weddings */}
            <div className="mb-4 pt-2">
              <h3 className="footer-mobile-heading mb-3">{globalSection?.label || "Global Weddings"}</h3>
              <ul className="footer-mobile-link-list">
                {renderLinks(globalSection?.children, defaultGlobalLinks, true)}
              </ul>
            </div>

            {/* 6. Wedding Types We Organize */}
            <div className="mb-4 pt-2">
              <h3 className="footer-mobile-heading mb-3">{typesSection?.label || "Wedding Types We Organize"}</h3>
              <ul className="footer-mobile-link-list">
                {renderLinks(typesSection?.children, defaultTypesLinks, true)}
              </ul>
            </div>
          </div>

          {/* Sub Footer / Copyright Bar */}
          <div className="sub-footer-bar pt-4">
            <div className="row align-items-center">
              <div className="col-12 text-center">
                <p className="copyright-text mb-0">
                  © 2026 Fiestro Events. All Rights Reserved. &nbsp;|&nbsp; Crafted By :{" "}
                  <a
                    href="https://datacubesoftech.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="datacube-link"
                  >
                    Datacube Softech
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll To Top Button with Circular Progress Ring */}
      <button
        onClick={scrollToTop}
        className={`scroll-to-top-btn${showScrollTop ? " show" : ""}`}
        aria-label="Scroll to top"
      >
        <svg className="progress-ring" width="54" height="54">
          <circle
            className="progress-ring-bg"
            stroke="#EAEAEA"
            strokeWidth="3"
            fill="transparent"
            r="22"
            cx="27"
            cy="27"
          />
          <circle
            className="progress-ring-circle"
            stroke="#FF703D"
            strokeWidth="3"
            strokeLinecap="round"
            fill="transparent"
            r="22"
            cx="27"
            cy="27"
            style={{
              strokeDasharray: `${2 * Math.PI * 22}`,
              strokeDashoffset: `${2 * Math.PI * 22 * (1 - scrollProgress / 100)}`,
              transition: "stroke-dashoffset 0.1s linear",
            }}
          />
        </svg>
        <i className="bi bi-arrow-up icon-arrow"></i>
      </button>
    </>
  );
}
