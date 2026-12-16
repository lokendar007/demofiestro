"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

interface CardItem {
    id: number;
    title: string;
    desc: string;
    image: string;
}

interface TabCategory {
    id: string;
    name: string;
    icon: string;
    cards: CardItem[];
}

const tabData: TabCategory[] = [
    {
        id: "planning-venues",
        name: "Planning & Venues",
        icon: "/location.svg",
        cards: [
            {
                id: 1,
                title: "Venue Selection & Booking",
                desc: "Discover handpicked wedding venues across India, including royal palaces, luxury resorts, beachfront locations, heritage hotels, farmhouses, and elegant banquet halls that perfectly match your celebration.",
                image: "/img/wedding-card-venue.png",
            },
            {
                id: 2,
                title: "Venue Selection & Booking",
                desc: "Discover handpicked wedding venues across India, including royal palaces, luxury resorts, beachfront locations, heritage hotels, farmhouses, and elegant banquet halls that perfectly match your celebration.",
                image: "/img/wedding-card-venue.png",
            },
            {
                id: 3,
                title: "Venue Selection & Booking",
                desc: "Discover handpicked wedding venues across India, including royal palaces, luxury resorts, beachfront locations, heritage hotels, farmhouses, and elegant banquet halls that perfectly match your celebration.",
                image: "/img/wedding-card-venue.png",
            },
            {
                id: 4,
                title: "Venue Selection & Booking",
                desc: "Discover handpicked wedding venues across India, including royal palaces, luxury resorts, beachfront locations, heritage hotels, farmhouses, and elegant banquet halls that perfectly match your celebration.",
                image: "/img/wedding-card-venue.png",
            },
            {
                id: 5,
                title: "Venue Selection & Booking",
                desc: "Discover handpicked wedding venues across India, including royal palaces, luxury resorts, beachfront locations, heritage hotels, farmhouses, and elegant banquet halls that perfectly match your celebration.",
                image: "/img/wedding-card-venue.png",
            },
            {
                id: 6,
                title: "Venue Selection & Booking",
                desc: "Discover handpicked wedding venues across India, including royal palaces, luxury resorts, beachfront locations, heritage hotels, farmhouses, and elegant banquet halls that perfectly match your celebration.",
                image: "/img/wedding-card-venue.png",
            },
        ],
    },
    {
        id: "design-experiences",
        name: "Design & Experiences",
        icon: "/Design and Experience.svg",
        cards: [
            {
                id: 1,
                title: "Mandap & Ceremony Décor",
                desc: "Bespoke royal mandap concepts, ethereal flower canopies, traditional sacred altars, and majestic seating crafted for your unforgettable vows.",
                image: "/img/wedding-gallery-1.png",
            },
            {
                id: 2,
                title: "Sangeet & Cocktail Themes",
                desc: "High-voltage lighting rigs, LED screens, customized dance stages, glamorous cocktail lounges, and photo ops tailored to your personal vibe.",
                image: "/img/wedding-gallery-2.png",
            },
            {
                id: 3,
                title: "Haldi & Mehendi Styling",
                desc: "Vibrant marigold florals, folk cushions, rustic wooden structures, and lively carnival setups for joyful daytime ceremonies.",
                image: "/img/wedding-gallery-3.png",
            },
            {
                id: 4,
                title: "Floral Architecture & Installations",
                desc: "Exquisite hanging gardens, sculptural flower arches, cascading table runners, and fresh exotic blooms sourced from master growers.",
                image: "/img/fiestro-destination-4.png",
            },
            {
                id: 5,
                title: "Grand Royal Entries",
                desc: "Custom bride & groom procession designs including vintage open cars, royal chattris, dhol nagada troupes, and synchronised cold pyros.",
                image: "/img/fiestro-destination-5.png",
            },
        ],
    },
    {
        id: "creative-services",
        name: "Creative Services",
        icon: "/camera.svg",
        cards: [
            {
                id: 1,
                title: "Cinematic Photo & Video",
                desc: "Candid wedding photojournalists and cinematic directors capturing real moments, emotional vows, and grand festivities in 4K resolution.",
                image: "/img/wedding-gallery-3.png",
            },
            {
                id: 2,
                title: "Celebrity Artists & Bands",
                desc: "Exclusive booking of Bollywood playback singers, live acoustic fusion bands, international dancers, top wedding DJs, and celebrity anchors.",
                image: "/img/wedding-gallery-2.png",
            },
            {
                id: 3,
                title: "Invites & Brand Identity",
                desc: "Curated wedding monogram logos, digital luxury video invites, royal boxed keepsakes, wax seal stationery, and welcome room hampers.",
                image: "/img/fiestro-destination-3.png",
            },
            {
                id: 4,
                title: "Choreography & Rehearsals",
                desc: "Professional dance masters choreographing family performances, couple first dances, and flash mobs with personalized music mashups.",
                image: "/img/wedding-gallery-1.png",
            },
            {
                id: 5,
                title: "Drone & Virtual Broadcast",
                desc: "Licensed drone pilots for sweeping aerial perspectives alongside private multi-camera 1080p live feeds for loved ones around the globe.",
                image: "/img/fiestro-destination-5.png",
            },
        ],
    },
    {
        id: "hospitality-beyond",
        name: "Hospitality & Beyond",
        icon: "/Hospitality and Beyond.svg",
        cards: [
            {
                id: 1,
                title: "Guest Logistics & Transfers",
                desc: "Chauffeured luxury cars, air-conditioned bus fleets, airport meet-and-greet desks, and dedicated 24/7 travel coordination.",
                image: "/img/udaipur-forest-img.png",
            },
            {
                id: 2,
                title: "Royal Banqueting & Menus",
                desc: "Collaborating with renowned master chefs to curate multicourse royal thalis, international live kitchens, and artisanal dessert stations.",
                image: "/img/fiestro-destination-4.png",
            },
            {
                id: 3,
                title: "Bridal Concierge & Styling",
                desc: "VIP personal dressers, celebrity hair and makeup artists, turban tying experts, and saree draping specialists on standby throughout.",
                image: "/img/wedding-gallery-1.png",
            },
            {
                id: 4,
                title: "Welcome Gifts & Hampers",
                desc: "Customized welcome baskets filled with local sweets, hangover kits, personalized itinerary guides, and handcrafted artisan tokens.",
                image: "/img/fiestro-destination-3.png",
            },
            {
                id: 5,
                title: "On-Ground RSVP Management",
                desc: "Real-time hotel room check-in tracking, personalized luggage delivery, dietary preference management, and dedicated family point of contact.",
                image: "/img/fiestro-destination-5.png",
            },
        ],
    },
];

export interface PerfectWeddingServicesSectionProps {
    data?: {
        title?: string;
        tabs?: Array<{
            id?: string;
            name?: string;
            tabName?: string;
            icon?: any;
            tabIcon?: string;
            cards?: Array<{
                id?: number | string;
                title: string;
                desc?: string;
                description?: string;
                image?: string;
                link?: string;
            }>;
        }>;
    };
}

export default function PerfectWeddingServicesSection({ data }: PerfectWeddingServicesSectionProps = {}) {
    const [activeTabIdx, setActiveTabIdx] = useState<number>(0);
    const scrollRef = useRef<HTMLDivElement>(null);
    const tabsScrollRef = useRef<HTMLDivElement>(null);
    const [scrollProgress, setScrollProgress] = useState({ widthPct: 35, leftPx: 0 });

    const sectionTitle = data?.title || "Everything You Need for a Perfect Wedding";

    const tabs: TabCategory[] = (data?.tabs && data.tabs.length > 0)
        ? data.tabs.map((t, tIdx) => ({
            id: t.id || `tab-${tIdx}`,
            name: t.tabName || t.name || `Category ${tIdx + 1}`,
            icon: (t.tabIcon || t.icon || "pin") as any,
            cards: (t.cards && t.cards.length > 0)
                ? t.cards.map((c, cIdx) => ({
                    id: typeof c.id === "number" ? c.id : cIdx + 1,
                    title: c.title,
                    desc: c.description || c.desc || "",
                    image: c.image || "/img/wedding-card-venue.png",
                }))
                : [],
        }))
        : tabData;

    const activeCategory = tabs[activeTabIdx] || tabs[0] || tabData[0];

    const updateScrollProgress = () => {
        if (!tabsScrollRef.current) return;
        const { scrollLeft, scrollWidth, clientWidth } = tabsScrollRef.current;
        if (scrollWidth <= clientWidth) {
            setScrollProgress({ widthPct: 100, leftPx: 0 });
            return;
        }
        const visibleRatio = clientWidth / scrollWidth;
        const thumbWidthPx = Math.max(clientWidth * visibleRatio, 50);
        const maxScrollLeft = scrollWidth - clientWidth;
        const maxThumbLeft = clientWidth - thumbWidthPx;
        const currentLeft = (scrollLeft / maxScrollLeft) * maxThumbLeft;

        setScrollProgress({
            widthPct: (thumbWidthPx / clientWidth) * 100,
            leftPx: currentLeft,
        });
    };

    useEffect(() => {
        updateScrollProgress();
        const handleResize = () => updateScrollProgress();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleScrollLeft = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: -326, behavior: "smooth" });
        }
    };

    const handleScrollRight = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: 326, behavior: "smooth" });
        }
    };

    const handleTabChange = (idx: number, e?: React.MouseEvent<HTMLButtonElement>) => {
        setActiveTabIdx(idx);
        if (e?.currentTarget) {
            e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
        if (scrollRef.current) {
            scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
        }
        setTimeout(() => {
            updateScrollProgress();
        }, 200);
    };

    const renderTabIcon = (icon: any, isActive: boolean, tabIdx: number) => {
        const defaultIcons = [
            "/location.svg",
            "/Design and Experience.svg",
            "/camera.svg",
            "/Hospitality and Beyond.svg",
        ];
        const iconSrc = defaultIcons[tabIdx % defaultIcons.length];

        return (
            <img
                src={iconSrc}
                alt="Tab Icon"
                className="perfect-wedding-tab-icon"
                style={{
                    width: "22px",
                    height: "22px",
                    objectFit: "contain",
                    filter: isActive ? "brightness(0) invert(1)" : "none",
                    transition: "filter 0.2s ease",
                }}
            />
        );
    };

    return (
        <section className="top-bottom-space bg-white perfect-wedding-section">
            <div className="container-width">
                <div className="perfect-wedding-container">
                    {/* Title (Futura LT, 32px, 400, #232323, Center) */}
                    <h2 className="perfect-wedding-title">
                        {sectionTitle}
                    </h2>

                    {/* Categories Tabs Bar with 2px #DDDDDD border-bottom */}
                    <div className="perfect-wedding-tabs-container">
                        <div
                            ref={tabsScrollRef}
                            onScroll={updateScrollProgress}
                            className="perfect-wedding-tabs-wrapper"
                        >
                            {tabs.map((tab, idx) => {
                                const isActive = activeTabIdx === idx;
                                return (
                                    <button
                                        key={tab.id || idx}
                                        type="button"
                                        onClick={(e) => handleTabChange(idx, e)}
                                        className={`perfect-wedding-tab-btn ${isActive ? "active" : ""}`}
                                    >
                                        {renderTabIcon(tab.icon, isActive, idx)}
                                        <span>{tab.name}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Mobile 2px Scroller Bar (Same height as bottom border 2px, zero overlap) */}
                        <div className="perfect-wedding-mobile-scroller-track d-block d-lg-none">
                            <div
                                className="perfect-wedding-mobile-scroller-thumb"
                                style={{
                                    width: `${scrollProgress.widthPct}%`,
                                    transform: `translateX(${scrollProgress.leftPx}px)`,
                                    transition: "transform 0.1s ease-out",
                                }}
                            />
                        </div>
                    </div>

                    {/* Cards Carousel Slider */}
                    <div ref={scrollRef} className="perfect-wedding-slider-track">
                        {activeCategory.cards.map((card) => {
                            const rawImg = card.image || "/img/wedding-card-venue.png";
                            const imgSrc = rawImg.trim() ? encodeURI(rawImg.trim()) : "/img/wedding-card-venue.png";

                            return (
                                <div key={card.id} className="perfect-wedding-card-wrapper">
                                    <div className="perfect-wedding-card h-100">
                                        {/* Image top rounded */}
                                        <div className="perfect-wedding-card-img-wrapper position-relative overflow-hidden">
                                            <img
                                                src={imgSrc}
                                                alt={card.title}
                                                className="w-100 h-100 object-fit-cover position-absolute top-0 start-0"
                                                onError={(e) => {
                                                    (e.target as HTMLImageElement).src = "/img/wedding-card-venue.png";
                                                }}
                                            />
                                        </div>

                                        {/* Card Body */}
                                        <div className="perfect-wedding-card-body">
                                            <h3 className="perfect-wedding-card-title">{card.title}</h3>
                                            <p className="perfect-wedding-card-desc">{card.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Carousel Arrow Navigation Buttons */}
                    <div className="d-flex align-items-center justify-content-center gap-3 mt-4 pt-2">
                        <button
                            onClick={handleScrollLeft}
                            aria-label="Previous Slide"
                            className="perfect-wedding-nav-btn"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 6L5 12L12 18V6Z" fill="#232323" />
                                <rect x="14" y="6" width="2" height="12" rx="0.5" fill="#232323" />
                            </svg>
                        </button>
                        <button
                            onClick={handleScrollRight}
                            aria-label="Next Slide"
                            className="perfect-wedding-nav-btn"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="8" y="6" width="2" height="12" rx="0.5" fill="#232323" />
                                <path d="M12 6L19 12L12 18V6Z" fill="#232323" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
