"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FaqSection from "@/components/FaqSection";
import { fetchPublicVenues, fetchFiltersMeta } from "@/services/venuesService";
import { fetchVenuesPage, VenuesPageData } from "@/services/pagesService";
import CustomScrollDropdown from "@/components/CustomScrollDropdown";
import PageJsonLd from "@/components/seo/PageJsonLd";
import VenueSearchSuggestions from "@/components/VenueSearchSuggestions";
import { VenueSuggestionVenue } from "@/services/venuesService";

interface Venue {
  id: string;
  name: string;
  city: string;
  type: string;
  when: string;
  capacityVal: number;
  capacityText: string;
  budget: string;
  rooms: string;
  rating: number;
  img: string;
  slug?: string;
  is_featured?: boolean;
}

const nextEventTabs = [
  "Featured",
  "Royal Wedding",
  "Mountain Wedding",
  "Beach Wedding",
  "Heritage Wedding",
  "Backwater Wedding",
];

const nextEventData: Record<string, Array<{ city: string; state: string }>> = {
  Featured: [
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Jaipur", state: "Rajasthan" },
  ],
  "Royal Wedding": [
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Udaipur", state: "Rajasthan" },
    { city: "Jaisalmer", state: "Rajasthan" },
    { city: "Jodhpur", state: "Rajasthan" },
    { city: "Bikaner", state: "Rajasthan" },
    { city: "Pushkar", state: "Rajasthan" },
    { city: "Alwar", state: "Rajasthan" },
    { city: "Neemrana", state: "Rajasthan" },
    { city: "Ranthambore", state: "Rajasthan" },
    { city: "Kumbhalgarh", state: "Rajasthan" },
    { city: "Chittorgarh", state: "Rajasthan" },
    { city: "Gwalior", state: "Madhya Pradesh" },
    { city: "Orchha", state: "Madhya Pradesh" },
    { city: "Mandawa", state: "Rajasthan" },
  ],
  "Mountain Wedding": [
    { city: "Mussoorie", state: "Uttarakhand" },
    { city: "Jim Corbett", state: "Uttarakhand" },
    { city: "Rishikesh", state: "Uttarakhand" },
    { city: "Nainital", state: "Uttarakhand" },
    { city: "Shimla", state: "Himachal Pradesh" },
    { city: "Manali", state: "Himachal Pradesh" },
    { city: "Dharamshala", state: "Himachal Pradesh" },
    { city: "Kasauli", state: "Himachal Pradesh" },
    { city: "Dalhousie", state: "Himachal Pradesh" },
    { city: "Munnar", state: "Kerala" },
    { city: "Coorg", state: "Karnataka" },
    { city: "Ooty", state: "Tamil Nadu" },
    { city: "Srinagar", state: "Kashmir" },
    { city: "Gangtok", state: "Sikkim" },
  ],
  "Beach Wedding": [
    { city: "Goa", state: "India" },
    { city: "Alibaug", state: "Maharashtra" },
    { city: "Kovalam", state: "Kerala" },
    { city: "Mahabalipuram", state: "Tamil Nadu" },
    { city: "Puri", state: "Odisha" },
    { city: "Gokarna", state: "Karnataka" },
    { city: "Pondicherry", state: "India" },
    { city: "Varkala", state: "Kerala" },
    { city: "Daman", state: "India" },
    { city: "Havelock", state: "Andaman" },
    { city: "Diu", state: "India" },
    { city: "Marari", state: "Kerala" },
    { city: "Bekal", state: "Kerala" },
    { city: "Mangalore", state: "Karnataka" },
  ],
  "Heritage Wedding": [
    { city: "Jaipur", state: "Rajasthan" },
    { city: "Udaipur", state: "Rajasthan" },
    { city: "Agra", state: "Uttar Pradesh" },
    { city: "Varanasi", state: "Uttar Pradesh" },
    { city: "Hampi", state: "Karnataka" },
    { city: "Chettinad", state: "Tamil Nadu" },
    { city: "Khajuraho", state: "Madhya Pradesh" },
    { city: "Mysore", state: "Karnataka" },
    { city: "Fort Kochi", state: "Kerala" },
    { city: "Thanjavur", state: "Tamil Nadu" },
    { city: "Amritsar", state: "Punjab" },
    { city: "Gwalior", state: "Madhya Pradesh" },
  ],
  "Backwater Wedding": [
    { city: "Kumarakom", state: "Kerala" },
    { city: "Alleppey", state: "Kerala" },
    { city: "Kochi", state: "Kerala" },
    { city: "Poovar", state: "Kerala" },
    { city: "Kollam", state: "Kerala" },
    { city: "Bekal", state: "Kerala" },
    { city: "Vembanad", state: "Kerala" },
    { city: "Punnamada", state: "Kerala" },
    { city: "Kuttanad", state: "Kerala" },
    { city: "Ashtamudi", state: "Kerala" },
    { city: "Vayalar", state: "Kerala" },
    { city: "Cherai", state: "Kerala" },
  ],
};

const venueDatabase: Venue[] = [
  {
    id: "1",
    name: "Rambagh Palace, Jaipur",
    city: "Jaipur",
    type: "Palace & Heritage",
    when: "Winter 2026",
    capacityVal: 2500,
    capacityText: "2500",
    budget: "₹50 Lakhs+",
    rooms: "100+",
    rating: 4.0,
    img: "/img/fiestro-destination-5.png",
  },
  {
    id: "2",
    name: "Rambagh Palace, Jaipur",
    city: "Jaipur",
    type: "Palace & Heritage",
    when: "Autumn 2026",
    capacityVal: 2500,
    capacityText: "2500",
    budget: "₹30 Lakhs - ₹50 Lakhs",
    rooms: "100+",
    rating: 4.0,
    img: "/img/fiestro-destination-5.png",
  },
  {
    id: "3",
    name: "Rambagh Palace, Jaipur",
    city: "Jaipur",
    type: "Palace & Heritage",
    when: "Spring 2026",
    capacityVal: 2500,
    capacityText: "2500",
    budget: "₹15 Lakhs - ₹30 Lakhs",
    rooms: "100+",
    rating: 4.0,
    img: "/img/fiestro-destination-3.png",
  },
  {
    id: "4",
    name: "Rambagh Palace, Jaipur",
    city: "Jaipur",
    type: "Palace & Heritage",
    when: "Winter 2026",
    capacityVal: 2500,
    capacityText: "2500",
    budget: "₹50 Lakhs+",
    rooms: "100+",
    rating: 4.0,
    img: "/img/fiestro-destination-4.png",
  },
  {
    id: "5",
    name: "The Leela Palace, Udaipur",
    city: "Udaipur",
    type: "5-Star Luxury Hotel",
    when: "Winter 2026",
    capacityVal: 800,
    capacityText: "800",
    budget: "₹50 Lakhs+",
    rooms: "80+",
    rating: 4.8,
    img: "/img/udaipur-forest-img.png",
  },
  {
    id: "6",
    name: "Taj Exotica Resort, Goa",
    city: "Goa",
    type: "Beachfront Resort",
    when: "Autumn 2026",
    capacityVal: 1200,
    capacityText: "1200",
    budget: "₹30 Lakhs - ₹50 Lakhs",
    rooms: "140+",
    rating: 4.5,
    img: "/img/beach-img.png",
  },
  {
    id: "7",
    name: "JW Marriott, Mussoorie",
    city: "Mussoorie",
    type: "Hilltop Resort",
    capacityVal: 500,
    when: "Spring 2026",
    capacityText: "500",
    budget: "₹30 Lakhs - ₹50 Lakhs",
    rooms: "115+",
    rating: 4.7,
    img: "/img/mussorie-img-anout-card.png",
  },
  {
    id: "8",
    name: "Suryagarh Fort, Jaisalmer",
    city: "Jaisalmer",
    type: "Heritage Fort",
    when: "Winter 2026",
    capacityVal: 1000,
    capacityText: "1000",
    budget: "₹50 Lakhs+",
    rooms: "83+",
    rating: 4.9,
    img: "/img/jaisalmer-killa.png",
  },
  {
    id: "9",
    name: "Taj Corbett Resort, Jim Corbett",
    city: "Jim Corbett",
    type: "Jungle Lodge",
    when: "Spring 2026",
    capacityVal: 600,
    capacityText: "600",
    budget: "₹15 Lakhs - ₹30 Lakhs",
    rooms: "61+",
    rating: 4.6,
    img: "/img/mountains.png",
  },
  {
    id: "10",
    name: "The Oberoi Amarvilas, Agra",
    city: "Agra",
    type: "5-Star Luxury Hotel",
    when: "Autumn 2026",
    capacityVal: 700,
    capacityText: "700",
    budget: "₹30 Lakhs - ₹50 Lakhs",
    rooms: "102+",
    rating: 4.9,
    img: "/img/taj-mahal.png",
  },
  {
    id: "11",
    name: "The Leela Palace, New Delhi",
    city: "Delhi",
    type: "5-Star Luxury Hotel",
    when: "Summer 2026",
    capacityVal: 1500,
    capacityText: "1500",
    budget: "₹30 Lakhs - ₹50 Lakhs",
    rooms: "254+",
    rating: 4.8,
    img: "/img/delhi-gate.png",
  },
  {
    id: "12",
    name: "Umaid Bhawan Palace, Jodhpur",
    city: "Jodhpur",
    type: "Palace & Heritage",
    when: "Winter 2026",
    capacityVal: 1200,
    capacityText: "1200",
    budget: "₹50 Lakhs+",
    rooms: "70+",
    rating: 5.0,
    img: "/img/jodhpur-tab-1.png",
  },
];

const richTypeOptions = [
  {
    title: "Hotel",
    value: "5-Star Luxury Hotel",
    subtitle: "Luxury stays with premium-class comfort",
    icon: <img src="/img/venue-type-1.svg" alt="Hotel" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "Lawn",
    value: "Nature & Jungle Lodge",
    subtitle: "Spacious lawns for memorable events",
    icon: <img src="/img/venue-type-2.svg" alt="Lawn" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "Resort",
    value: "Beachfront Resort",
    subtitle: "Relax and unwind in nature Leap",
    icon: <img src="/img/venue-type-3.svg" alt="Resort" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "Palace",
    value: "Palace & Heritage",
    subtitle: "Regal Venues for grand celebrations",
    icon: <img src="/img/venue-type-4.svg" alt="Palace" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "Heritage Fort",
    value: "Heritage Fort",
    subtitle: "Historic forts with royal grandeur",
    icon: <img src="/img/venue-type-1.svg" alt="Fort" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "Banquet Hall",
    value: "Banquet Hall",
    subtitle: "Grand indoor ballrooms with central AC",
    icon: <img src="/img/venue-type-3.svg" alt="Banquet" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "Boutique Villa",
    value: "Boutique Villa",
    subtitle: "Private estates & luxury wedding villas",
    icon: <img src="/img/venue-type-2.svg" alt="Villa" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
];

const richWhenOptions = [
  {
    title: "Spring 2026",
    value: "Spring 2026",
    subtitle: "March - May • Pleasant weather & floral blooms",
    icon: <img src="/img/venue-type-1.svg" alt="Spring" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "Summer 2026",
    value: "Summer 2026",
    subtitle: "June - August • Cool mountain retreats",
    icon: <img src="/img/venue-type-2.svg" alt="Summer" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "Autumn 2026",
    value: "Autumn 2026",
    subtitle: "September - November • Prime wedding season",
    icon: <img src="/img/venue-type-3.svg" alt="Autumn" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "Winter 2026",
    value: "Winter 2026",
    subtitle: "December - February • Regal royal palace weather",
    icon: <img src="/img/venue-type-4.svg" alt="Winter" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "Monsoon 2026",
    value: "Monsoon 2026",
    subtitle: "July - September • Lush green garden weddings",
    icon: <img src="/img/venue-type-2.svg" alt="Monsoon" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "Year 2027",
    value: "Year 2027",
    subtitle: "Advance bookings & early bird offers",
    icon: <img src="/img/venue-type-1.svg" alt="2027" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
];

const richWhereOptions = [
  {
    city: "Jaipur",
    state: "Rajasthan",
    count: "100+ Venues",
  },
  {
    city: "Jodhpur",
    state: "Rajasthan",
    count: "100+ Venues",
  },
  {
    city: "Kota",
    state: "Rajasthan",
    count: "50+ Venues",
  },
  {
    city: "Udaipur",
    state: "Rajasthan",
    count: "100+ Venues",
  },
  {
    city: "Goa",
    state: "Goa",
    count: "100+ Venues",
  },
  {
    city: "Mussoorie",
    state: "Uttarakhand",
    count: "100+ Venues",
  },
  {
    city: "Jim Corbett",
    state: "Uttarakhand",
    count: "100+ Venues",
  },
  {
    city: "Jaisalmer",
    state: "Rajasthan",
    count: "100+ Venues",
  },
  {
    city: "Agra",
    state: "Uttar Pradesh",
    count: "100+ Venues",
  },
  {
    city: "Delhi",
    state: "Delhi",
    count: "100+ Venues",
  },
  {
    city: "Rishikesh",
    state: "Uttarakhand",
    count: "100+ Venues",
  },
  {
    city: "Ranthambore",
    state: "Rajasthan",
    count: "100+ Venues",
  },
  {
    city: "Pushkar",
    state: "Rajasthan",
    count: "100+ Venues",
  },
  {
    city: "Chandigarh",
    state: "Punjab",
    count: "100+ Venues",
  },
  {
    city: "Gurgaon",
    state: "Haryana",
    count: "100+ Venues",
  },
];

const richCapacityOptions = [
  {
    title: "Up to 200 Guests",
    value: "Up to 500 Guests",
    subtitle: "Intimate gatherings & boutique villas",
    icon: <img src="/img/venue-type-2.svg" alt="Capacity 200" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "Up to 500 Guests",
    value: "Up to 500 Guests",
    subtitle: "Boutique villas & intimate lawns",
    icon: <img src="/img/venue-type-2.svg" alt="Capacity 500" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "500 - 1000 Guests",
    value: "500 - 1000 Guests",
    subtitle: "Luxury resorts & grand ballrooms",
    icon: <img src="/img/venue-type-1.svg" alt="Capacity 1000" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "1000 - 2500 Guests",
    value: "1000 - 2500 Guests",
    subtitle: "Palace grounds & royal fort lawns",
    icon: <img src="/img/venue-type-4.svg" alt="Capacity 2500" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "2500+ Guests",
    value: "2500+ Guests",
    subtitle: "Sprawling estate grounds",
    icon: <img src="/img/venue-type-3.svg" alt="Capacity 2500+" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
];

const richBudgetOptions = [
  {
    title: "₹5 Lakhs - ₹15 Lakhs",
    value: "₹5 Lakhs - ₹15 Lakhs",
    subtitle: "Classic 3 to 4-Star properties",
    icon: <img src="/img/venue-type-2.svg" alt="Budget Low" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "₹15 Lakhs - ₹30 Lakhs",
    value: "₹15 Lakhs - ₹30 Lakhs",
    subtitle: "Premium resort & hall packages",
    icon: <img src="/img/venue-type-3.svg" alt="Budget Mid" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "₹30 Lakhs - ₹50 Lakhs",
    value: "₹30 Lakhs - ₹50 Lakhs",
    subtitle: "5-Star luxury heritage resorts",
    icon: <img src="/img/venue-type-1.svg" alt="Budget High" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
  {
    title: "₹50 Lakhs+",
    value: "₹50 Lakhs+",
    subtitle: "Ultra-luxury royal palace grounds",
    icon: <img src="/img/venue-type-4.svg" alt="Budget Royal" width={24} height={24} className="rich-dropdown-img-icon" />,
  },
];

const ALL_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const getDaysInMonth = (monthName: string, year: number): number => {
  const monthIdx = ALL_MONTHS.indexOf(monthName);
  if (monthIdx === -1) return 31;
  return new Date(year, monthIdx + 1, 0).getDate();
};

const daysList = Array.from({ length: 31 }, (_, i) => i + 1);
const monthsList = ALL_MONTHS;
const yearsList = [2026, 2027, 2028, 2029, 2030, 2031, 2032];

const VENUE_SEARCH_HOTELS = [
  "Fairmont Jaipur",
  "The Westin Pushkar",
  "Raffles Udaipur",
  "Taj Rambagh Palace",
  "The Leela Palace New Delhi",
  "Umaid Bhavan Palace",
  "Suryagarh Jaisalmer",
  "Taj Rishikesh Resort & Spa",
  "ITC Grand Goa",
  "Taj Sawai Vilas Ranthambore",
];
const EXTENDED_VENUE_HOTELS = [...VENUE_SEARCH_HOTELS, VENUE_SEARCH_HOTELS[0]];

export default function VenuesClient({ initialData }: { initialData?: VenuesPageData }) {
  const router = useRouter();
  // Staged / Selection Filter States (Draft selections in dropdowns & inputs)
  const [selectedType, setSelectedType] = useState<string>("All Venue Types");
  const [selectedWhen, setSelectedWhen] = useState<string>("All Availability");
  const [selectedWhere, setSelectedWhere] = useState<string>("All Destinations");
  const [selectedCapacity, setSelectedCapacity] = useState<string>("Any Capacity");
  const [selectedBudget, setSelectedBudget] = useState<string>("Any Budget");
  const [activeNextEventTab, setActiveNextEventTab] = useState<string>("Featured");

  // Keyword Search Input State
  const [searchKeyword, setSearchKeyword] = useState<string>("");
  const [isHeroFilterExpanded, setIsHeroFilterExpanded] = useState<boolean>(false);

  // Search Suggestions State
  const [desktopSearchOpen, setDesktopSearchOpen] = useState<boolean>(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState<boolean>(false);
  const desktopSearchContainerRef = useRef<HTMLDivElement>(null);
  const mobileSearchContainerRef = useRef<HTMLDivElement>(null);

  const handleSelectSuggestionTerm = (term: string) => {
    setSearchKeyword(term);
    setAppliedSearch(term);
    setDesktopSearchOpen(false);
    setMobileSearchOpen(false);
    const gridElem = document.getElementById("venues-grid-section");
    if (gridElem) {
      gridElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectSuggestionCity = (city: string) => {
    setDesktopSearchOpen(false);
    setMobileSearchOpen(false);
    const destinationSlug = city
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    router.push(`/venues/${destinationSlug}`);
  };

  const handleSelectSuggestionVenue = (venue: VenueSuggestionVenue) => {
    setDesktopSearchOpen(false);
    setMobileSearchOpen(false);
    router.push(`/venues/${venue.slug}`);
  };

  // Applied Filter States (Updated only when "Search Venues" is clicked)
  const [appliedType, setAppliedType] = useState<string>("All Venue Types");
  const [appliedWhen, setAppliedWhen] = useState<string>("All Availability");
  const [appliedWhere, setAppliedWhere] = useState<string>("All Destinations");
  const [appliedCapacity, setAppliedCapacity] = useState<string>("Any Capacity");
  const [appliedBudget, setAppliedBudget] = useState<string>("Any Budget");
  const [appliedSearch, setAppliedSearch] = useState<string>("");

  // Animated Scrolling Hotel Placeholder
  const [tickerIndex, setTickerIndex] = useState<number>(0);
  const [isTickerTransitioning, setIsTickerTransitioning] = useState<boolean>(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTickerTransitioning(true);
      setTickerIndex((prev) => prev + 1);
    }, 4200);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (tickerIndex === VENUE_SEARCH_HOTELS.length) {
      const timer = setTimeout(() => {
        setIsTickerTransitioning(false);
        setTickerIndex(0);
      }, 660);
      return () => clearTimeout(timer);
    }
  }, [tickerIndex]);

  // Dynamic Live Venues & Filter Meta from database
  const [liveVenues, setLiveVenues] = useState<Venue[] | null>(null);
  const [dynamicVenueTypes, setDynamicVenueTypes] = useState<Array<{ title: string; value: string; subtitle: string; icon: any }>>([]);
  const [dynamicCities, setDynamicCities] = useState<Array<{ city: string; state: string; count: string }>>([]);
  const [cmsData, setCmsData] = useState<VenuesPageData | null>(initialData || null);

  // Database Pagination & Loading States
  const [page, setPage] = useState<number>(1);
  const [totalVenues, setTotalVenues] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [isLoadingVenues, setIsLoadingVenues] = useState<boolean>(false);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [isMobileViewAll, setIsMobileViewAll] = useState<boolean>(false);
  const LIMIT = 8;

  // Sync client document title with CMS SEO title
  useEffect(() => {
    if (cmsData?.seo_title && typeof document !== "undefined") {
      document.title = cmsData.seo_title;
    }
  }, [cmsData?.seo_title]);

  // Load CMS Page Settings
  useEffect(() => {
    async function loadCms() {
      try {
        const pageData = await fetchVenuesPage();
        if (pageData) {
          setCmsData(pageData);
        }
      } catch (err) {
        console.warn("[VenuesPage] Could not load CMS settings:", err);
      }
    }
    loadCms();
  }, []);

  // Check URL query parameters for initial city filter (e.g. /venues?city=Jaipur)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const cityParam = urlParams.get("city");
      if (cityParam) {
        setSelectedWhere(cityParam);
        setAppliedWhere(cityParam);
      }
    }
  }, []);

  // Load dynamic filter metadata (Cities and Venue Types) from database
  useEffect(() => {
    async function loadMeta() {
      try {
        const meta = await fetchFiltersMeta();
        if (meta?.venue_types?.length) {
          const mappedTypes = meta.venue_types.map((vtName, idx) => ({
            title: vtName,
            value: vtName,
            subtitle: "Exclusive wedding venues & lawns",
            icon: (
              <img
                src={`/img/venue-type-${(idx % 4) + 1}.svg`}
                alt={vtName}
                width={24}
                height={24}
                className="rich-dropdown-img-icon"
              />
            ),
          }));
          setDynamicVenueTypes(mappedTypes);
        }

        if (meta?.cities?.length) {
          const mappedCities = meta.cities.map((c) => ({
            city: c.city,
            state: c.state || "India",
            count: `${c.count} ${c.count === 1 ? "Venue" : "Venues"}`,
          }));
          setDynamicCities(mappedCities);
        }
      } catch (err) {
        console.warn("Could not load dynamic filter meta:", err);
      }
    }
    loadMeta();
  }, []);

  // Fetch Page 1 whenever APPLIED filters change (triggered on clicking "Search Venues")
  useEffect(() => {
    let isMounted = true;
    async function loadDynamicVenues() {
      setIsLoadingVenues(true);
      setPage(1);
      try {
        const res = await fetchPublicVenues({
          search: appliedSearch || undefined,
          city: appliedWhere !== "All Destinations" ? appliedWhere : undefined,
          type: appliedType !== "All Venue Types" ? appliedType : undefined,
          capacity: appliedCapacity !== "Any Capacity" ? appliedCapacity : undefined,
          budget: appliedBudget !== "Any Budget" ? appliedBudget : undefined,
          when: appliedWhen !== "All Availability" ? appliedWhen : undefined,
          page: 1,
          limit: LIMIT,
          sort_by: "id",
          sort_order: "asc",
        });

        if (isMounted) {
          if (res && Array.isArray(res.items)) {
            const mapped: Venue[] = res.items.map((v) => ({
              id: String(v.id),
              name: v.name,
              city: v.city,
              type: v.venue_type,
              when: "Available 2026",
              capacityVal: v.max_capacity,
              capacityText: v.capacity_text || `${v.max_capacity} Guests`,
              budget: v.budget_text || "₹50 Lakhs+",
              rooms: v.rooms_count || "100+",
              rating: typeof v.rating === "number" ? v.rating : 4.8,
              img: v.hero_image || "/img/fiestro-destination-5.png",
              slug: v.slug,
              is_featured: Boolean(v.is_featured),
            }));

            // Keep featured venues at the top (sorted by id desc to retain the top featured properties),
            // followed by the reversed non-featured venues (asc id order: Taj Jai Mahal Palace, Indana Palace, Hyatt Regency, etc.)
            const featuredItems = mapped.filter((v) => v.is_featured).sort((a, b) => Number(b.id) - Number(a.id));
            const nonFeaturedItems = mapped.filter((v) => !v.is_featured);
            const orderedVenues = [...featuredItems, ...nonFeaturedItems];

            setLiveVenues(orderedVenues);
            setTotalVenues(res.total);
            setTotalPages(res.total_pages);
          } else {
            setLiveVenues([]);
            setTotalVenues(0);
            setTotalPages(1);
          }
        }
      } catch (err) {
        console.warn("Could not fetch live venues:", err);
        if (isMounted) {
          setLiveVenues([]);
          setTotalVenues(0);
        }
      } finally {
        if (isMounted) {
          setIsLoadingVenues(false);
        }
      }
    }
    loadDynamicVenues();

    return () => {
      isMounted = false;
    };
  }, [appliedWhere, appliedType, appliedCapacity, appliedBudget, appliedWhen, appliedSearch]);

  // Database-backed View More handler
  const handleViewMore = async () => {
    if (isLoadingMore || page >= totalPages) return;
    setIsLoadingMore(true);
    const nextPage = page + 1;
    try {
      const res = await fetchPublicVenues({
        search: appliedSearch || undefined,
        city: appliedWhere !== "All Destinations" ? appliedWhere : undefined,
        type: appliedType !== "All Venue Types" ? appliedType : undefined,
        capacity: appliedCapacity !== "Any Capacity" ? appliedCapacity : undefined,
        budget: appliedBudget !== "Any Budget" ? appliedBudget : undefined,
        when: appliedWhen !== "All Availability" ? appliedWhen : undefined,
        page: nextPage,
        limit: LIMIT,
        sort_by: "id",
        sort_order: "asc",
      });

      if (res && Array.isArray(res.items)) {
        const mapped: Venue[] = res.items.map((v) => ({
          id: String(v.id),
          name: v.name,
          city: v.city,
          type: v.venue_type,
          when: "Available 2026",
          capacityVal: v.max_capacity,
          capacityText: v.capacity_text || `${v.max_capacity} Guests`,
          budget: v.budget_text || "₹50 Lakhs+",
          rooms: v.rooms_count || "100+",
          rating: typeof v.rating === "number" ? v.rating : 4.8,
          img: v.hero_image || "/img/fiestro-destination-5.png",
          slug: v.slug,
          is_featured: Boolean(v.is_featured),
        }));

        const featuredItems = mapped.filter((v) => v.is_featured).sort((a, b) => Number(b.id) - Number(a.id));
        const nonFeaturedItems = mapped.filter((v) => !v.is_featured);

        setLiveVenues((prev) => {
          if (!prev) return [...featuredItems, ...nonFeaturedItems];
          const prevFeatured = prev.filter((v) => v.is_featured);
          const prevNonFeatured = prev.filter((v) => !v.is_featured);
          return [...prevFeatured, ...featuredItems, ...prevNonFeatured, ...nonFeaturedItems];
        });
        setPage(nextPage);
        setTotalVenues(res.total);
        setTotalPages(res.total_pages);
      }
    } catch (err) {
      console.warn("Failed to load more venues from database:", err);
    } finally {
      setIsLoadingMore(false);
    }
  };

  // Real-world current date info
  const [currentDateInfo] = useState(() => {
    const now = new Date();
    return {
      day: now.getDate(),
      monthIndex: now.getMonth(),
      monthName: ALL_MONTHS[now.getMonth()],
      year: now.getFullYear(),
    };
  });

  // Frame 1148 Date Picker States - Defaults to today's date
  const [selectedDay, setSelectedDay] = useState<number>(() => {
    const now = new Date();
    return now.getDate();
  });
  const [selectedMonth, setSelectedMonth] = useState<string>(() => {
    const now = new Date();
    return ALL_MONTHS[now.getMonth()];
  });
  const [selectedYear, setSelectedYear] = useState<number>(() => {
    const now = new Date();
    return now.getFullYear();
  });

  // Available Years: Hide all previous years, only show upcoming years (current year + next 6 years)
  const availableYears = useMemo(() => {
    const currY = currentDateInfo.year;
    return Array.from({ length: 7 }, (_, i) => currY + i);
  }, [currentDateInfo.year]);

  // Available Months: If current year is selected, hide previous months
  const availableMonths = useMemo(() => {
    if (selectedYear === currentDateInfo.year) {
      return ALL_MONTHS.slice(currentDateInfo.monthIndex);
    }
    return ALL_MONTHS;
  }, [selectedYear, currentDateInfo.year, currentDateInfo.monthIndex]);

  // Available Days: If current year & current month selected, hide previous days
  const availableDays = useMemo(() => {
    const totalDays = getDaysInMonth(selectedMonth, selectedYear);
    const isCurrentYear = selectedYear === currentDateInfo.year;
    const isCurrentMonth = selectedMonth === currentDateInfo.monthName;

    const startDay = (isCurrentYear && isCurrentMonth) ? currentDateInfo.day : 1;
    const days: number[] = [];
    for (let d = startDay; d <= totalDays; d++) {
      days.push(d);
    }
    return days;
  }, [selectedMonth, selectedYear, currentDateInfo]);

  // Desktop date picker column refs
  const desktopDayColRef = useRef<HTMLDivElement>(null);
  const desktopMonthColRef = useRef<HTMLDivElement>(null);
  const desktopYearColRef = useRef<HTMLDivElement>(null);

  // Date Selection Handlers with boundary protection
  const handleSelectYear = (y: number) => {
    let nextMonth = selectedMonth;
    let nextDay = selectedDay;

    if (y === currentDateInfo.year) {
      const selectedMIdx = ALL_MONTHS.indexOf(selectedMonth);
      if (selectedMIdx < currentDateInfo.monthIndex) {
        nextMonth = currentDateInfo.monthName;
      }
    }

    const maxDays = getDaysInMonth(nextMonth, y);
    if (y === currentDateInfo.year && nextMonth === currentDateInfo.monthName) {
      if (nextDay < currentDateInfo.day) {
        nextDay = currentDateInfo.day;
      }
    }
    if (nextDay > maxDays) {
      nextDay = maxDays;
    }

    setSelectedYear(y);
    setSelectedMonth(nextMonth);
    setSelectedDay(nextDay);
    setSelectedWhen(`${nextDay} ${nextMonth} ${y}`);
  };

  const handleSelectMonth = (m: string) => {
    let nextDay = selectedDay;
    const maxDays = getDaysInMonth(m, selectedYear);

    if (selectedYear === currentDateInfo.year && m === currentDateInfo.monthName) {
      if (nextDay < currentDateInfo.day) {
        nextDay = currentDateInfo.day;
      }
    }
    if (nextDay > maxDays) {
      nextDay = maxDays;
    }

    setSelectedMonth(m);
    setSelectedDay(nextDay);
    setSelectedWhen(`${nextDay} ${m} ${selectedYear}`);
  };

  const handleSelectDay = (d: number) => {
    setSelectedDay(d);
    setSelectedWhen(`${d} ${selectedMonth} ${selectedYear}`);
  };

  // Frame 1151 Capacity & Frame 1147 Budget States
  const [guestCount, setGuestCount] = useState<number>(10);
  const [budgetValue, setBudgetValue] = useState<number>(200000);

  // Dropdown Open State
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [typeFilterSearch, setTypeFilterSearch] = useState<string>("");
  const [whereFilterSearch, setWhereFilterSearch] = useState<string>("");
  const isDropdownInputFocusedRef = useRef<boolean>(false);
  const capsuleRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Mobile Search Filter Modal States (Images 2, 3, 4, 5)
  const [isMobileModalOpen, setIsMobileModalOpen] = useState<boolean>(false);
  const [mobileActiveTab, setMobileActiveTab] = useState<"type" | "where" | "when" | "capacity" | "budget">("type");
  const [cardScrollRatio, setCardScrollRatio] = useState<number>(0);
  const cardScrollRef = useRef<HTMLDivElement>(null);
  const dayColRef = useRef<HTMLDivElement>(null);
  const monthColRef = useRef<HTMLDivElement>(null);
  const yearColRef = useRef<HTMLDivElement>(null);

  // Lock body scroll when mobile filter modal is open
  useEffect(() => {
    if (isMobileModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileModalOpen]);

  // Center selected item in desktop date picker when opened
  useEffect(() => {
    if (openDropdown === "when") {
      setTimeout(() => {
        if (desktopDayColRef.current) {
          const dIdx = availableDays.indexOf(selectedDay);
          if (dIdx !== -1) desktopDayColRef.current.scrollTop = dIdx * 44;
        }
        if (desktopMonthColRef.current) {
          const mIdx = availableMonths.indexOf(selectedMonth);
          if (mIdx !== -1) desktopMonthColRef.current.scrollTop = mIdx * 44;
        }
        if (desktopYearColRef.current) {
          const yIdx = availableYears.indexOf(selectedYear);
          if (yIdx !== -1) desktopYearColRef.current.scrollTop = yIdx * 44;
        }
      }, 40);
    }
  }, [openDropdown, availableDays, availableMonths, availableYears, selectedDay, selectedMonth, selectedYear]);

  // Sync scroll positions when mobile "When" tab is opened
  useEffect(() => {
    if (mobileActiveTab === "when") {
      setTimeout(() => {
        if (dayColRef.current) {
          const dIdx = availableDays.indexOf(selectedDay);
          if (dIdx !== -1) dayColRef.current.scrollTop = dIdx * 44;
        }
        if (monthColRef.current) {
          const mIdx = availableMonths.indexOf(selectedMonth);
          if (mIdx !== -1) monthColRef.current.scrollTop = mIdx * 44;
        }
        if (yearColRef.current) {
          const yIdx = availableYears.indexOf(selectedYear);
          if (yIdx !== -1) yearColRef.current.scrollTop = yIdx * 44;
        }
      }, 50);
    }
  }, [mobileActiveTab, availableDays, availableMonths, availableYears, selectedDay, selectedMonth, selectedYear]);

  const handleDayScroll = () => {
    if (dayColRef.current && availableDays.length > 0) {
      const idx = Math.min(availableDays.length - 1, Math.max(0, Math.round(dayColRef.current.scrollTop / 44)));
      const day = availableDays[idx];
      if (day && day !== selectedDay) {
        handleSelectDay(day);
      }
    }
  };

  const handleMonthScroll = () => {
    if (monthColRef.current && availableMonths.length > 0) {
      const idx = Math.min(availableMonths.length - 1, Math.max(0, Math.round(monthColRef.current.scrollTop / 44)));
      const month = availableMonths[idx];
      if (month && month !== selectedMonth) {
        handleSelectMonth(month);
      }
    }
  };

  const handleYearScroll = () => {
    if (yearColRef.current && availableYears.length > 0) {
      const idx = Math.min(availableYears.length - 1, Math.max(0, Math.round(yearColRef.current.scrollTop / 44)));
      const year = availableYears[idx];
      if (year && year !== selectedYear) {
        handleSelectYear(year);
      }
    }
  };

  const handleCardScroll = () => {
    if (cardScrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = cardScrollRef.current;
      const maxScroll = scrollHeight - clientHeight;
      if (maxScroll > 0) {
        setCardScrollRatio(scrollTop / maxScroll);
      } else {
        setCardScrollRatio(0);
      }
    }
  };

  const handleNextStep = () => {
    if (mobileActiveTab === "type") {
      setMobileActiveTab("where");
    } else if (mobileActiveTab === "where") {
      setMobileActiveTab("when");
    } else if (mobileActiveTab === "when") {
      setMobileActiveTab("capacity");
    } else if (mobileActiveTab === "capacity") {
      setMobileActiveTab("budget");
    } else {
      if (selectedWhere && selectedWhere !== "All Destinations") {
        const destinationSlug = selectedWhere
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");
        setIsMobileModalOpen(false);
        const qParams = new URLSearchParams();
        if (searchKeyword.trim()) qParams.set("search", searchKeyword.trim());
        if (selectedType && selectedType !== "All Venue Types") qParams.set("type", selectedType);
        if (selectedCapacity && selectedCapacity !== "Any Capacity") qParams.set("capacity", selectedCapacity);
        if (selectedBudget && selectedBudget !== "Any Budget") qParams.set("budget", selectedBudget);
        const qs = qParams.toString() ? `?${qParams.toString()}` : "";
        router.push(`/venues/${destinationSlug}${qs}`);
        return;
      }
      setAppliedSearch(searchKeyword.trim());
      setAppliedType(selectedType);
      setAppliedWhere(selectedWhere);
      setAppliedWhen(selectedWhen);
      setAppliedCapacity(selectedCapacity);
      setAppliedBudget(selectedBudget);
      setIsMobileModalOpen(false);
      setTimeout(() => {
        const gridElem = document.getElementById("venues-grid-section");
        if (gridElem) {
          gridElem.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  const renderVenueTypeIcon = (title: string, isSelected: boolean) => {
    const strokeColor = isSelected ? "#FFFFFF" : "#52525B";
    const t = (title || "").toLowerCase();
    if (t.includes("hotel")) {
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
          <path d="M9 22v-4h6v4" />
          <path d="M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01" />
        </svg>
      );
    }
    if (t.includes("lawn")) {
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20h16" />
          <path d="M6 20c1-5 2-8 5-11" />
          <path d="M12 20c0-6 1-11 3-14" />
          <path d="M18 20c-1-5-2-9-5-13" />
        </svg>
      );
    }
    if (t.includes("resort")) {
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 8c0-2.76-2.24-5-5-5S3 5.24 3 8h10z" />
          <path d="M8 8v12" />
          <path d="M4 20h16" />
          <path d="M15 12h5v8h-5z" />
          <path d="M17.5 12V9.5" />
        </svg>
      );
    }
    if (t.includes("palace") || t.includes("fort")) {
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21h18" />
          <path d="M5 21V11l3-3 3 3v10" />
          <path d="M13 21V11l3-3 3 3v10" />
          <path d="M10 5l2-3 2 3v16" />
          <circle cx="12" cy="11" r="1" />
        </svg>
      );
    }
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    );
  };

  const getSelectedTypeLabel = (typeVal = selectedType) => {
    const match = (dynamicVenueTypes.length > 0 ? dynamicVenueTypes : richTypeOptions).find(
      (o) => o.value === typeVal || o.title === typeVal
    );
    return match?.title || typeVal;
  };

  const handleMouseEnter = (name: string) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setOpenDropdown(name);
  };

  const handleMouseLeave = () => {
    if (isDropdownInputFocusedRef.current) return;
    hoverTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 200);
  };

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (capsuleRef.current && !capsuleRef.current.contains(event.target as Node)) {
        isDropdownInputFocusedRef.current = false;
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reset dropdown search text whenever dropdown closes
  useEffect(() => {
    if (openDropdown !== "type") setTypeFilterSearch("");
    if (openDropdown !== "where") setWhereFilterSearch("");
  }, [openDropdown]);

  const toggleDropdown = (name: string) => {
    isDropdownInputFocusedRef.current = false;
    setOpenDropdown(openDropdown === name ? null : name);
  };

  // Filtered options for Looking For and Where dropdowns
  const allTypeOptions = dynamicVenueTypes.length > 0 ? dynamicVenueTypes : richTypeOptions;
  const filteredTypeOptions = useMemo(() => {
    const q = typeFilterSearch.trim().toLowerCase();
    if (!q) return allTypeOptions;
    return allTypeOptions.filter(
      (opt) =>
        opt.title.toLowerCase().includes(q) ||
        opt.value.toLowerCase().includes(q) ||
        opt.subtitle.toLowerCase().includes(q)
    );
  }, [allTypeOptions, typeFilterSearch]);

  const allWhereOptions = dynamicCities.length > 0 ? dynamicCities : richWhereOptions;
  const filteredWhereOptions = useMemo(() => {
    const q = whereFilterSearch.trim().toLowerCase();
    if (!q) return allWhereOptions;
    return allWhereOptions.filter(
      (opt) =>
        opt.city.toLowerCase().includes(q) ||
        opt.state.toLowerCase().includes(q)
    );
  }, [allWhereOptions, whereFilterSearch]);

  // Dynamic next event destinations from CMS with fallback
  const dynamicNextEventData: Record<string, Array<{ city: string; state: string }>> = {};
  const dynamicNextEventTabs: string[] = [];

  if (cmsData?.nextEventDestinations?.categories?.length) {
    cmsData.nextEventDestinations.categories.forEach((cat) => {
      if (cat.title) {
        dynamicNextEventTabs.push(cat.title);
        const citiesList = (cat.description || "")
          .split("|")
          .map((s) => s.trim())
          .filter(Boolean)
          .map((part) => {
            const [city, state] = part.split(",").map((x) => x.trim());
            return { city: city || part, state: state || "India" };
          });
        dynamicNextEventData[cat.title] = citiesList.length > 0 ? citiesList : [{ city: "Jaipur", state: "Rajasthan" }];
      }
    });
  }

  const effectiveTabs = dynamicNextEventTabs.length > 0 ? dynamicNextEventTabs : nextEventTabs;
  const effectiveNextEventData = Object.keys(dynamicNextEventData).length > 0 ? dynamicNextEventData : nextEventData;

  // Venues to display: liveVenues from backend database takes absolute precedence
  const displayVenues =
    liveVenues !== null
      ? liveVenues
      : venueDatabase.filter((v) => {
        const typeMatch = appliedType === "All Venue Types" || v.type === appliedType;
        const whenMatch = appliedWhen === "All Availability" || v.when === appliedWhen;
        const whereMatch = appliedWhere === "All Destinations" || v.city === appliedWhere;
        let budgetMatch = true;
        if (appliedBudget !== "Any Budget") {
          const appliedLower = appliedBudget.toLowerCase().replace(/\s+/g, "");
          const vNum = parseInt(v.budget.replace(/[^\d]/g, "") || "0", 10);
          if (appliedLower.includes("50lto1cr") || appliedLower.includes("50l-1cr")) {
            budgetMatch = v.budget.includes("50") || v.budget.includes("80") || (vNum >= 50 && vNum <= 100);
          } else if (appliedLower.includes("1crto3cr") || appliedLower.includes("1cr-3cr")) {
            budgetMatch = v.budget.includes("1") || v.budget.includes("2") || (vNum >= 100 && vNum <= 300);
          } else if (appliedLower.includes("3crto5cr") || appliedLower.includes("3cr-5cr")) {
            budgetMatch = v.budget.includes("3") || v.budget.includes("4") || (vNum >= 300 && vNum <= 500);
          } else if (appliedLower.includes("5cr")) {
            budgetMatch = v.budget.includes("5") || vNum >= 500;
          } else {
            budgetMatch = v.budget === appliedBudget;
          }
        }
        const searchMatch =
          !appliedSearch ||
          v.name.toLowerCase().includes(appliedSearch.toLowerCase()) ||
          v.city.toLowerCase().includes(appliedSearch.toLowerCase()) ||
          v.type.toLowerCase().includes(appliedSearch.toLowerCase());

        let capMatch = true;
        if (appliedCapacity === "Up to 500 Guests") capMatch = v.capacityVal <= 500;
        else if (appliedCapacity === "500 - 1000 Guests") capMatch = v.capacityVal > 500 && v.capacityVal <= 1000;
        else if (appliedCapacity === "1000 - 2500 Guests") capMatch = v.capacityVal >= 1000 && v.capacityVal <= 2500;
        else if (appliedCapacity === "2500+ Guests") capMatch = v.capacityVal >= 2500;

        return typeMatch && whenMatch && whereMatch && capMatch && budgetMatch && searchMatch;
      });

  // 1. Simple search (typing hotel name or location in search bar without filter) -> stays ON THE SAME PAGE
  const handleSimpleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setDesktopSearchOpen(false);
    setMobileSearchOpen(false);
    setAppliedSearch(searchKeyword.trim());
    setOpenDropdown(null);
    const gridElem = document.getElementById("venues-grid-section");
    if (gridElem) {
      gridElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  // 2. Filter search (triggered when user opens the filter, chooses options like Where, and clicks "Search Venues")
  const handleFilterSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setDesktopSearchOpen(false);
    setMobileSearchOpen(false);

    // If user opened the filter and selected a destination in "Where" (e.g. Jaipur, Jodhpur, Kota, etc.)
    if (selectedWhere && selectedWhere !== "All Destinations") {
      const destinationSlug = selectedWhere
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

      const qParams = new URLSearchParams();
      if (searchKeyword.trim()) qParams.set("search", searchKeyword.trim());
      if (selectedType && selectedType !== "All Venue Types") qParams.set("type", selectedType);
      if (selectedCapacity && selectedCapacity !== "Any Capacity") qParams.set("capacity", selectedCapacity);
      if (selectedBudget && selectedBudget !== "Any Budget") qParams.set("budget", selectedBudget);

      const qs = qParams.toString() ? `?${qParams.toString()}` : "";
      router.push(`/venues/${destinationSlug}${qs}`);
      return;
    }

    // If filter was used but "All Destinations" was selected, show filtered results on the same page
    setAppliedSearch(searchKeyword.trim());
    setAppliedType(selectedType);
    setAppliedWhere(selectedWhere);
    setAppliedWhen(selectedWhen);
    setAppliedCapacity(selectedCapacity);
    setAppliedBudget(selectedBudget);
    setOpenDropdown(null);
    const gridElem = document.getElementById("venues-grid-section");
    if (gridElem) {
      gridElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Main submit handler router
  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setDesktopSearchOpen(false);
    setMobileSearchOpen(false);
    if (isHeroFilterExpanded) {
      handleFilterSearch(e);
    } else {
      handleSimpleSearch(e);
    }
  };

  const handleKeywordSearch = handleSearchSubmit;

  const resetAllFilters = () => {
    setSelectedType("All Venue Types");
    setSelectedWhen("All Availability");
    setSelectedWhere("All Destinations");
    setSelectedCapacity("Any Capacity");
    setSelectedBudget("Any Budget");
    setSearchKeyword("");

    setAppliedType("All Venue Types");
    setAppliedWhen("All Availability");
    setAppliedWhere("All Destinations");
    setAppliedCapacity("Any Capacity");
    setAppliedBudget("Any Budget");
    setAppliedSearch("");

    setOpenDropdown(null);
  };

  const hasActiveFilters =
    appliedType !== "All Venue Types" ||
    appliedWhen !== "All Availability" ||
    appliedWhere !== "All Destinations" ||
    appliedCapacity !== "Any Capacity" ||
    appliedBudget !== "Any Budget" ||
    Boolean(appliedSearch);

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      {cmsData?.custom_schema && <PageJsonLd schema={cmsData.custom_schema} />}
      <main className="flex-grow-1">
        {/* Top Hero Header Section */}
        <section className="venues-hero-banner text-center top-bottom-space">
          <div className="container-width">
            <h1 className="hero-venue-title">
              {cmsData?.heroSearch?.title && cmsData.heroSearch.title.includes("Event Venue") ? (
                <>
                  {cmsData.heroSearch.title.replace("Event Venue", "")}
                  <span>Event Venue</span>
                </>
              ) : (
                cmsData?.heroSearch?.title || (
                  <>
                    Find Your Perfect <span>Event Venue</span>
                  </>
                )
              )}
            </h1>
            <p className="hero-venue-subtitle mb-4">
              {cmsData?.heroSearch?.subtitle ||
                "Search from 500+ Events venues across Jaipur, Udaipur, Goa, Mussoorie & more"}
            </p>

            {/* Mobile Standalone Search Bar (Preserves Mobile View without effect) */}
            <div className="venues-standalone-search-wrapper d-block d-md-none">
              <form onSubmit={handleSimpleSearch} className="venues-standalone-search-form">
                <div className="venues-standalone-search-input-box" ref={mobileSearchContainerRef}>
                  <svg
                    className="venues-search-icon"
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
                  <div className="venues-search-input-container">
                    <input
                      type="text"
                      className="venues-standalone-search-input"
                      value={searchKeyword}
                      onFocus={() => setMobileSearchOpen(true)}
                      onChange={(e) => {
                        setSearchKeyword(e.target.value);
                        setMobileSearchOpen(true);
                      }}
                      aria-label="Search venues"
                    />
                    {!searchKeyword && (
                      <div className="venues-scrolling-placeholder" aria-hidden="true">
                        <span className="venues-placeholder-prefix">Search</span>
                        <div className="venues-ticker-window">
                          <div
                            className="venues-ticker-track"
                            style={{
                              transform: `translateY(-${tickerIndex * 24}px)`,
                              transition: isTickerTransitioning ? "transform 0.65s cubic-bezier(0.25, 1, 0.5, 1)" : "none",
                            }}
                          >
                            {EXTENDED_VENUE_HOTELS.map((hotel, idx) => (
                              <div key={idx} className="venues-ticker-item">
                                <span className="venues-ticker-quote">&ldquo;</span>
                                <span className="venues-ticker-hotel-name">{hotel}</span>
                                <span className="venues-ticker-quote">&rdquo;</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  {searchKeyword && (
                    <button
                      type="button"
                      className="venues-search-clear-btn"
                      onClick={() => {
                        setSearchKeyword("");
                        if (appliedSearch) setAppliedSearch("");
                      }}
                      aria-label="Clear search"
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
                    variant="modal"
                    query={searchKeyword}
                    onQueryChange={setSearchKeyword}
                    isOpen={mobileSearchOpen}
                    onClose={() => setMobileSearchOpen(false)}
                    onSelectTerm={handleSelectSuggestionTerm}
                    onSelectCity={handleSelectSuggestionCity}
                    onSelectVenue={handleSelectSuggestionVenue}
                    containerRef={mobileSearchContainerRef}
                  />
                </div>
                <button type="submit" className="venues-standalone-search-btn">
                  Search
                </button>
              </form>
            </div>

            {/* Desktop Hero Search & Filter Card (Image 2 & Image 3) */}
            <div className="row justify-content-center">
              <div className="col-12 col-xl-11">
                <div className="venues-hero-card-container d-none d-md-block" ref={capsuleRef}>
                  <div className="venues-hero-card">
                    <form onSubmit={handleSearchSubmit}>
                      {/* Top Row: Search Input Box + Filter Button */}
                      <div className="venues-hero-card-top-row">
                        <div className="venues-hero-card-search-box" ref={desktopSearchContainerRef}>
                          <svg
                            className="venues-search-icon"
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
                          <div className="venues-search-input-container">
                            <input
                              type="text"
                              className="venues-hero-card-search-input"
                              value={searchKeyword}
                              onFocus={() => setDesktopSearchOpen(true)}
                              onChange={(e) => {
                                setSearchKeyword(e.target.value);
                                setDesktopSearchOpen(true);
                              }}
                              aria-label="Search venues"
                            />
                            {!searchKeyword && (
                              <div className="venues-scrolling-placeholder" aria-hidden="true">
                                <span className="venues-placeholder-prefix">Search</span>
                                <div className="venues-ticker-window">
                                  <div
                                    className="venues-ticker-track"
                                    style={{
                                      transform: `translateY(-${tickerIndex * 24}px)`,
                                      transition: isTickerTransitioning ? "transform 0.65s cubic-bezier(0.25, 1, 0.5, 1)" : "none",
                                    }}
                                  >
                                    {EXTENDED_VENUE_HOTELS.map((hotel, idx) => (
                                      <div key={idx} className="venues-ticker-item">
                                        <span className="venues-ticker-quote">&ldquo;</span>
                                        <span className="venues-ticker-hotel-name">{hotel}</span>
                                        <span className="venues-ticker-quote">&rdquo;</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                          {searchKeyword && (
                            <button
                              type="button"
                              className="venues-search-clear-btn"
                              onClick={() => {
                                setSearchKeyword("");
                                if (appliedSearch) setAppliedSearch("");
                              }}
                              aria-label="Clear search"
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
                            variant="modal"
                            query={searchKeyword}
                            onQueryChange={setSearchKeyword}
                            isOpen={desktopSearchOpen}
                            onClose={() => setDesktopSearchOpen(false)}
                            onSelectTerm={handleSelectSuggestionTerm}
                            onSelectCity={handleSelectSuggestionCity}
                            onSelectVenue={handleSelectSuggestionVenue}
                            containerRef={desktopSearchContainerRef}
                          />
                        </div>

                        {/* Filter Toggle Button with 3-line filter icon and dynamic chevron */}
                        <button
                          type="button"
                          className={`venues-hero-card-filter-btn ${isHeroFilterExpanded ? "active" : ""}`}
                          onClick={() => {
                            setIsHeroFilterExpanded(!isHeroFilterExpanded);
                            if (isHeroFilterExpanded) {
                              setOpenDropdown(null);
                            }
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M2 4.5H14M4.5 8H11.5M7 11.5H9"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span>Filter</span>
                          <span className="filter-chevron">
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M3 6L8 11L13 6"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </button>
                      </div>

                      {/* Expanded Filter Section Grid (Image 3) */}
                      {isHeroFilterExpanded && (
                        <div className="venues-hero-card-filters-section">
                          <div className="venues-hero-filter-grid-2col">
                            {/* 1. Looking For */}
                            <div
                              className={`venues-hero-filter-box-item ${openDropdown === "type" ? "active-filter-open" : ""}`}
                              style={{ zIndex: openDropdown === "type" ? 100 : 10 }}
                              onMouseEnter={() => handleMouseEnter("type")}
                              onMouseLeave={handleMouseLeave}
                              onClick={() => toggleDropdown("type")}
                            >
                              <div className="venues-hero-filter-box-header">
                                <h3 className="venues-hero-filter-box-title">Looking For</h3>
                                <i className="bi bi-chevron-down venues-hero-filter-box-chevron"></i>
                              </div>
                              <p className="venues-hero-filter-box-sublabel">
                                {selectedType === "All Venue Types" ? "Venue Type" : getSelectedTypeLabel()}
                              </p>

                              {openDropdown === "type" && (
                                <CustomScrollDropdown
                                  maxHeight={240}
                                  onMouseEnter={() => handleMouseEnter("type")}
                                  onMouseLeave={handleMouseLeave}
                                  headerContent={
                                    <div
                                      className="filter-dropdown-search-wrap"
                                      onClick={(e) => e.stopPropagation()}
                                      onMouseDown={(e) => e.stopPropagation()}
                                    >
                                      <i className="bi bi-search filter-dropdown-search-icon"></i>
                                      <input
                                        type="text"
                                        className="filter-dropdown-search-input"
                                        placeholder="Search venue type..."
                                        value={typeFilterSearch}
                                        onChange={(e) => setTypeFilterSearch(e.target.value)}
                                        onFocus={() => {
                                          isDropdownInputFocusedRef.current = true;
                                        }}
                                        onBlur={() => {
                                          isDropdownInputFocusedRef.current = false;
                                        }}
                                        aria-label="Search venue type"
                                      />
                                      {typeFilterSearch && (
                                        <button
                                          type="button"
                                          className="filter-dropdown-search-clear"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setTypeFilterSearch("");
                                          }}
                                          aria-label="Clear venue type search"
                                        >
                                          <i className="bi bi-x"></i>
                                        </button>
                                      )}
                                    </div>
                                  }
                                >
                                  {(!typeFilterSearch.trim() ||
                                    "all venue types".includes(typeFilterSearch.trim().toLowerCase()) ||
                                    "browse all categories".includes(typeFilterSearch.trim().toLowerCase())) && (
                                    <div
                                      className={`rich-dropdown-option ${selectedType === "All Venue Types" ? "active" : ""}`}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        isDropdownInputFocusedRef.current = false;
                                        setSelectedType("All Venue Types");
                                        setOpenDropdown(null);
                                      }}
                                    >
                                      <div className="rich-dropdown-icon-box">
                                        <img
                                          src="/img/venue-type-1.svg"
                                          alt="All Types"
                                          width={24}
                                          height={24}
                                          className="rich-dropdown-img-icon"
                                        />
                                      </div>
                                      <div>
                                        <h4 className="rich-dropdown-title">All Venue Types</h4>
                                        <p className="rich-dropdown-subtitle">Browse all categories</p>
                                      </div>
                                    </div>
                                  )}

                                  {filteredTypeOptions.length > 0 ? (
                                    filteredTypeOptions.map((opt, i) => (
                                      <div
                                        key={opt.value || i}
                                        className={`rich-dropdown-option ${selectedType === opt.value ? "active" : ""}`}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          isDropdownInputFocusedRef.current = false;
                                          setSelectedType(opt.value);
                                          setOpenDropdown(null);
                                        }}
                                      >
                                        <div className="rich-dropdown-icon-box">
                                          {opt.icon}
                                        </div>
                                        <div>
                                          <h4 className="rich-dropdown-title">{opt.title}</h4>
                                          <p className="rich-dropdown-subtitle">{opt.subtitle}</p>
                                        </div>
                                      </div>
                                    ))
                                  ) : (
                                    <div className="text-center text-muted py-3" style={{ fontSize: "13px" }}>
                                      No venue types found
                                    </div>
                                  )}
                                </CustomScrollDropdown>
                              )}
                            </div>

                            {/* 2. Where */}
                            <div
                              className={`venues-hero-filter-box-item venues-dropdown-align-right ${openDropdown === "where" ? "active-filter-open" : ""}`}
                              style={{ zIndex: openDropdown === "where" ? 100 : 10 }}
                              onMouseEnter={() => handleMouseEnter("where")}
                              onMouseLeave={handleMouseLeave}
                              onClick={() => toggleDropdown("where")}
                            >
                              <div className="venues-hero-filter-box-header">
                                <h3 className="venues-hero-filter-box-title">Where</h3>
                                <i className="bi bi-chevron-down venues-hero-filter-box-chevron"></i>
                              </div>
                              <p className="venues-hero-filter-box-sublabel">
                                {selectedWhere === "All Destinations" ? "Destination" : selectedWhere}
                              </p>

                              {openDropdown === "where" && (
                                <CustomScrollDropdown
                                  maxHeight={240}
                                  onMouseEnter={() => handleMouseEnter("where")}
                                  onMouseLeave={handleMouseLeave}
                                  headerContent={
                                    <div
                                      className="filter-dropdown-search-wrap"
                                      onClick={(e) => e.stopPropagation()}
                                      onMouseDown={(e) => e.stopPropagation()}
                                    >
                                      <i className="bi bi-search filter-dropdown-search-icon"></i>
                                      <input
                                        type="text"
                                        className="filter-dropdown-search-input"
                                        placeholder="Search destination or state..."
                                        value={whereFilterSearch}
                                        onChange={(e) => setWhereFilterSearch(e.target.value)}
                                        onFocus={() => {
                                          isDropdownInputFocusedRef.current = true;
                                        }}
                                        onBlur={() => {
                                          isDropdownInputFocusedRef.current = false;
                                        }}
                                        aria-label="Search destination"
                                      />
                                      {whereFilterSearch && (
                                        <button
                                          type="button"
                                          className="filter-dropdown-search-clear"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setWhereFilterSearch("");
                                          }}
                                          aria-label="Clear destination search"
                                        >
                                          <i className="bi bi-x"></i>
                                        </button>
                                      )}
                                    </div>
                                  }
                                >
                                  {(!whereFilterSearch.trim() ||
                                    "all destinations".includes(whereFilterSearch.trim().toLowerCase()) ||
                                    "pan india".includes(whereFilterSearch.trim().toLowerCase())) && (
                                    <div
                                      className={`rich-dropdown-option ${selectedWhere === "All Destinations" ? "active" : ""}`}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        isDropdownInputFocusedRef.current = false;
                                        setSelectedWhere("All Destinations");
                                        setOpenDropdown(null);
                                      }}
                                    >
                                      <div className="rich-dropdown-icon-box">
                                        <svg
                                          width="20"
                                          height="20"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="#232323"
                                          strokeWidth="1.8"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        >
                                          <circle cx="12" cy="12" r="9" />
                                          <path d="M12 3a9 9 0 0 0 0 18M3 12h18" />
                                        </svg>
                                      </div>
                                      <div>
                                        <h4 className="rich-dropdown-title">All Destinations</h4>
                                        <p className="where-state-subtitle">Pan India & Destinations</p>
                                      </div>
                                    </div>
                                  )}

                                  {filteredWhereOptions.length > 0 ? (
                                    filteredWhereOptions.map((opt, i) => (
                                      <div
                                        key={opt.city || i}
                                        className={`rich-dropdown-option ${selectedWhere === opt.city ? "active" : ""}`}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          isDropdownInputFocusedRef.current = false;
                                          setSelectedWhere(opt.city);
                                          setOpenDropdown(null);
                                        }}
                                      >
                                        <div className="rich-dropdown-icon-box">
                                          <svg
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="#232323"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                          >
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                            <circle cx="12" cy="10" r="3" />
                                          </svg>
                                        </div>
                                        <div>
                                          <h4 className="rich-dropdown-title d-flex align-items-center">
                                            {opt.city}
                                            <span className="where-venue-count ms-2">{opt.count}</span>
                                          </h4>
                                          <p className="where-state-subtitle">{opt.state}</p>
                                        </div>
                                      </div>
                                    ))
                                  ) : (
                                    <div className="text-center text-muted py-3" style={{ fontSize: "13px" }}>
                                      No destinations found
                                    </div>
                                  )}
                                </CustomScrollDropdown>
                              )}
                            </div>

                            {/* 3. When */}
                            <div
                              className={`venues-hero-filter-box-item ${openDropdown === "when" ? "active-filter-open" : ""}`}
                              style={{ zIndex: openDropdown === "when" ? 90 : 5 }}
                              onMouseEnter={() => handleMouseEnter("when")}
                              onMouseLeave={handleMouseLeave}
                              onClick={() => toggleDropdown("when")}
                            >
                              <div className="venues-hero-filter-box-header">
                                <h3 className="venues-hero-filter-box-title">When</h3>
                                <i className="bi bi-chevron-down venues-hero-filter-box-chevron"></i>
                              </div>
                              <p className="venues-hero-filter-box-sublabel">
                                {selectedWhen === "All Availability" ? "Availability" : selectedWhen}
                              </p>

                              {openDropdown === "when" && (
                                <div
                                  className="filter-dropdown-menu p-0 bg-transparent border-0 shadow-none overflow-visible"
                                  onMouseEnter={() => handleMouseEnter("when")}
                                  onMouseLeave={handleMouseLeave}
                                >
                                  <div className="date-picker-container">
                                    <div className="date-picker-header d-flex align-items-center justify-content-center">
                                      <span>{selectedDay} {selectedMonth} {selectedYear}</span>
                                      {selectedDay === currentDateInfo.day &&
                                        selectedMonth === currentDateInfo.monthName &&
                                        selectedYear === currentDateInfo.year && (
                                          <span className="date-picker-today-pill">Today</span>
                                        )}
                                    </div>
                                    <div className="date-picker-grid">
                                      <div className="date-picker-selection-bar"></div>

                                      {/* Day Column */}
                                      <div className="date-picker-col" ref={desktopDayColRef}>
                                        {availableDays.map((d) => {
                                          const isSelected = selectedDay === d;
                                          const isToday =
                                            d === currentDateInfo.day &&
                                            selectedMonth === currentDateInfo.monthName &&
                                            selectedYear === currentDateInfo.year;
                                          return (
                                            <div
                                              key={d}
                                              className={`date-picker-item ${isSelected ? "selected" : ""} ${isToday ? "is-present-date" : ""}`}
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                handleSelectDay(d);
                                                const idx = availableDays.indexOf(d);
                                                if (idx !== -1 && desktopDayColRef.current) {
                                                  desktopDayColRef.current.scrollTo({ top: idx * 44, behavior: "smooth" });
                                                }
                                              }}
                                            >
                                              <span>{d}</span>
                                              {isToday && <span className="date-picker-today-pill">Today</span>}
                                            </div>
                                          );
                                        })}
                                      </div>

                                      {/* Month Column */}
                                      <div className="date-picker-col" ref={desktopMonthColRef}>
                                        {availableMonths.map((m) => {
                                          const isSelected = selectedMonth === m;
                                          const isCurrentMonth =
                                            m === currentDateInfo.monthName && selectedYear === currentDateInfo.year;
                                          return (
                                            <div
                                              key={m}
                                              className={`date-picker-item ${isSelected ? "selected" : ""} ${isCurrentMonth ? "is-present-date" : ""}`}
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                handleSelectMonth(m);
                                                const idx = availableMonths.indexOf(m);
                                                if (idx !== -1 && desktopMonthColRef.current) {
                                                  desktopMonthColRef.current.scrollTo({ top: idx * 44, behavior: "smooth" });
                                                }
                                              }}
                                            >
                                              <span>{m}</span>
                                            </div>
                                          );
                                        })}
                                      </div>

                                      {/* Year Column */}
                                      <div className="date-picker-col" ref={desktopYearColRef}>
                                        {availableYears.map((y) => {
                                          const isSelected = selectedYear === y;
                                          const isCurrentYear = y === currentDateInfo.year;
                                          return (
                                            <div
                                              key={y}
                                              className={`date-picker-item ${selectedYear === y ? "selected" : ""} ${isCurrentYear ? "is-present-date" : ""}`}
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                handleSelectYear(y);
                                                const idx = availableYears.indexOf(y);
                                                if (idx !== -1 && desktopYearColRef.current) {
                                                  desktopYearColRef.current.scrollTo({ top: idx * 44, behavior: "smooth" });
                                                }
                                              }}
                                            >
                                              <span>{y}</span>
                                            </div>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* 4. Capacity */}
                            <div
                              className={`venues-hero-filter-box-item venues-dropdown-align-right ${openDropdown === "capacity" ? "active-filter-open" : ""}`}
                              style={{ zIndex: openDropdown === "capacity" ? 90 : 5 }}
                              onMouseEnter={() => handleMouseEnter("capacity")}
                              onMouseLeave={handleMouseLeave}
                              onClick={() => toggleDropdown("capacity")}
                            >
                              <div className="venues-hero-filter-box-header">
                                <h3 className="venues-hero-filter-box-title">Capacity</h3>
                                <i className="bi bi-chevron-down venues-hero-filter-box-chevron"></i>
                              </div>
                              <p className="venues-hero-filter-box-sublabel">
                                {selectedCapacity === "Any Capacity" ? "Guest Capacity" : selectedCapacity}
                              </p>

                              {openDropdown === "capacity" && (
                                <div
                                  className="filter-dropdown-menu p-0 bg-transparent border-0 shadow-none overflow-visible"
                                  onMouseEnter={() => handleMouseEnter("capacity")}
                                  onMouseLeave={handleMouseLeave}
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <div className="capacity-picker-container">
                                    <div className="capacity-header-row">
                                      <div>
                                        <h3 className="capacity-title">Capacity</h3>
                                        <p className="capacity-sublabel">Guest Capacity</p>
                                      </div>
                                      <div className="capacity-stepper">
                                        <button
                                          type="button"
                                          className="capacity-stepper-btn"
                                          aria-label="Decrease capacity"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            const nextVal = Math.max(1, (guestCount || 1) - 1);
                                            setGuestCount(nextVal);
                                            setSelectedCapacity(`${nextVal} Guests`);
                                          }}
                                        >
                                          <svg
                                            width="14"
                                            height="14"
                                            viewBox="0 0 16 16"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                          >
                                            <line
                                              x1="2.5"
                                              y1="8"
                                              x2="13.5"
                                              y2="8"
                                              stroke="currentColor"
                                              strokeWidth="2.2"
                                              strokeLinecap="round"
                                            />
                                          </svg>
                                        </button>
                                        <input
                                          type="number"
                                          min={1}
                                          max={99999}
                                          className="capacity-stepper-input"
                                          value={guestCount || ""}
                                          onChange={(e) => {
                                            const raw = e.target.value;
                                            if (raw === "") {
                                              setGuestCount(0);
                                              setSelectedCapacity("Any Capacity");
                                              return;
                                            }
                                            const val = parseInt(raw, 10);
                                            if (!isNaN(val) && val >= 0) {
                                              setGuestCount(val);
                                              setSelectedCapacity(`${val} Guests`);
                                            }
                                          }}
                                          onBlur={() => {
                                            if (!guestCount || guestCount < 1) {
                                              setGuestCount(1);
                                              setSelectedCapacity("1 Guests");
                                            }
                                          }}
                                          onClick={(e) => e.stopPropagation()}
                                          aria-label="Number of guests"
                                        />
                                        <button
                                          type="button"
                                          className="capacity-stepper-btn"
                                          aria-label="Increase capacity"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            const nextVal = (guestCount || 0) + 1;
                                            setGuestCount(nextVal);
                                            setSelectedCapacity(`${nextVal} Guests`);
                                          }}
                                        >
                                          <svg
                                            width="14"
                                            height="14"
                                            viewBox="0 0 16 16"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                          >
                                            <line
                                              x1="8"
                                              y1="2.5"
                                              x2="8"
                                              y2="13.5"
                                              stroke="currentColor"
                                              strokeWidth="2.2"
                                              strokeLinecap="round"
                                            />
                                            <line
                                              x1="2.5"
                                              y1="8"
                                              x2="13.5"
                                              y2="8"
                                              stroke="currentColor"
                                              strokeWidth="2.2"
                                              strokeLinecap="round"
                                            />
                                          </svg>
                                        </button>
                                      </div>
                                    </div>

                                    <div className="common-section-title">Common Capacity</div>
                                    <div className="common-pills-grid">
                                      {["100-200", "200-300", "300-400", "400-500", "500-600", "600-700"].map((range, i) => (
                                        <button
                                          key={i}
                                          type="button"
                                          className={`common-pill-btn ${selectedCapacity === `${range} Guests` ? "active" : ""}`}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedCapacity(`${range} Guests`);
                                          }}
                                        >
                                          {range}
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* 5. Budget Box (Full Width Row with Direct Clickable Pills) */}
                          <div className="venues-hero-filter-budget-box">
                            <div className="venues-hero-filter-budget-left" style={{ cursor: "default" }}>
                              <div className="venues-hero-filter-box-header">
                                <h3 className="venues-hero-filter-box-title">Budget</h3>
                              </div>
                              <p className="venues-hero-filter-box-sublabel">
                                {selectedBudget === "Any Budget" ? "Preferred Budget" : selectedBudget}
                              </p>
                            </div>

                            <div className="venues-hero-budget-pills-row">
                              {["50L to 1cr", "1cr to 3cr", "3cr to 5cr", "5cr+"].map((amt, i) => {
                                const isSelected = selectedBudget.toLowerCase().replace(/\s+/g, "") === amt.toLowerCase().replace(/\s+/g, "");
                                return (
                                  <button
                                    key={i}
                                    type="button"
                                    className={`venues-hero-budget-pill ${isSelected ? "active" : ""}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (isSelected) {
                                        setSelectedBudget("Any Budget");
                                      } else {
                                        setSelectedBudget(amt);
                                      }
                                    }}
                                  >
                                    {amt}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Full-width "Search Venues" Submit Button (Image 2 & 3) */}
                      <button type="submit" className="venues-hero-card-submit-btn">
                        Search Venues
                      </button>
                    </form>
                  </div>
                </div>

                {/* Mobile Search Bar Pill (Image 2) */}
                <div className="d-block d-md-none venues-mobile-search-wrapper px-2">
                  {/* <div
                    className="venues-mobile-search-pill"
                    onClick={() => setIsMobileModalOpen(true)}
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
                      className="me-3 flex-shrink-0"
                    >
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <span className="venues-mobile-search-placeholder">
                      Start Your Search
                    </span>
                  </div> */}

                  {/* Active Filter Tags on Mobile Hero (shown in Image 4 right) */}
                  {hasActiveFilters && (
                    <div className="d-flex align-items-center justify-content-center gap-2 flex-wrap pt-3">
                      {appliedSearch && (
                        <div
                          className="mobile-modal-selected-tag"
                          onClick={() => {
                            setSearchKeyword("");
                            setAppliedSearch("");
                          }}
                        >
                          <span className="mobile-modal-tag-close">✕</span>
                          <span>&ldquo;{appliedSearch}&rdquo;</span>
                        </div>
                      )}
                      {appliedType !== "All Venue Types" && (
                        <div
                          className="mobile-modal-selected-tag"
                          onClick={() => {
                            setSelectedType("All Venue Types");
                            setAppliedType("All Venue Types");
                          }}
                        >
                          <span className="mobile-modal-tag-close">✕</span>
                          <span>{getSelectedTypeLabel(appliedType)}</span>
                        </div>
                      )}
                      {appliedWhere !== "All Destinations" && (
                        <div
                          className="mobile-modal-selected-tag"
                          onClick={() => {
                            setSelectedWhere("All Destinations");
                            setAppliedWhere("All Destinations");
                          }}
                        >
                          <span className="mobile-modal-tag-close">✕</span>
                          <span>{appliedWhere}</span>
                        </div>
                      )}
                      {appliedWhen !== "All Availability" && (
                        <div
                          className="mobile-modal-selected-tag"
                          onClick={() => {
                            setSelectedWhen("All Availability");
                            setAppliedWhen("All Availability");
                          }}
                        >
                          <span className="mobile-modal-tag-close">✕</span>
                          <span>{appliedWhen}</span>
                        </div>
                      )}
                      {appliedCapacity !== "Any Capacity" && (
                        <div
                          className="mobile-modal-selected-tag"
                          onClick={() => {
                            setSelectedCapacity("Any Capacity");
                            setAppliedCapacity("Any Capacity");
                          }}
                        >
                          <span className="mobile-modal-tag-close">✕</span>
                          <span>{appliedCapacity}</span>
                        </div>
                      )}
                      {appliedBudget !== "Any Budget" && (
                        <div
                          className="mobile-modal-selected-tag"
                          onClick={() => {
                            setSelectedBudget("Any Budget");
                            setAppliedBudget("Any Budget");
                          }}
                        >
                          <span className="mobile-modal-tag-close">✕</span>
                          <span>{appliedBudget}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Venues Grid Section */}
        <section className="top-bottom-space bg-white pt-2" id="venues-grid-section">
          <div className="container-width">
            {/* Active Filters Bar */}
            {hasActiveFilters && (
              <div className="active-filters-container mb-4">
                <div className="d-flex align-items-center gap-2 flex-wrap">
                  <span className="active-filter-label">Active Filters:</span>
                  {appliedSearch && (
                    <span className="active-filter-badge">
                      Search: &ldquo;{appliedSearch}&rdquo;
                      <span
                        className="badge-remove-btn"
                        title="Remove search"
                        onClick={() => {
                          setSearchKeyword("");
                          setAppliedSearch("");
                        }}
                      >
                        &times;
                      </span>
                    </span>
                  )}
                  {appliedType !== "All Venue Types" && (
                    <span className="active-filter-badge">
                      {getSelectedTypeLabel(appliedType)}
                      <span
                        className="badge-remove-btn"
                        title="Remove filter"
                        onClick={() => {
                          setSelectedType("All Venue Types");
                          setAppliedType("All Venue Types");
                        }}
                      >
                        &times;
                      </span>
                    </span>
                  )}
                  {appliedWhen !== "All Availability" && (
                    <span className="active-filter-badge">
                      {appliedWhen}
                      <span
                        className="badge-remove-btn"
                        title="Remove filter"
                        onClick={() => {
                          setSelectedWhen("All Availability");
                          setAppliedWhen("All Availability");
                        }}
                      >
                        &times;
                      </span>
                    </span>
                  )}
                  {appliedWhere !== "All Destinations" && (
                    <span className="active-filter-badge">
                      {appliedWhere}
                      <span
                        className="badge-remove-btn"
                        title="Remove filter"
                        onClick={() => {
                          setSelectedWhere("All Destinations");
                          setAppliedWhere("All Destinations");
                        }}
                      >
                        &times;
                      </span>
                    </span>
                  )}
                  {appliedCapacity !== "Any Capacity" && (
                    <span className="active-filter-badge">
                      {appliedCapacity}
                      <span
                        className="badge-remove-btn"
                        title="Remove filter"
                        onClick={() => {
                          setSelectedCapacity("Any Capacity");
                          setAppliedCapacity("Any Capacity");
                        }}
                      >
                        &times;
                      </span>
                    </span>
                  )}
                  {appliedBudget !== "Any Budget" && (
                    <span className="active-filter-badge">
                      {appliedBudget}
                      <span
                        className="badge-remove-btn"
                        title="Remove filter"
                        onClick={() => {
                          setSelectedBudget("Any Budget");
                          setAppliedBudget("Any Budget");
                        }}
                      >
                        &times;
                      </span>
                    </span>
                  )}
                </div>

                <button className="btn-clear-all" onClick={resetAllFilters}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="clear-icon"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="clear-icon-circle"
                    />
                    <path
                      d="M9.5 9.5L14.5 14.5M14.5 9.5L9.5 14.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  Clear All
                </button>
              </div>
            )}

            {isLoadingVenues ? (
              <div className="text-center py-5">
                <div className="spinner-border text-warning mb-3" role="status" style={{ width: "3rem", height: "3rem" }}>
                  <span className="visually-hidden">Loading venues...</span>
                </div>
                <h4 className="fw-semibold text-dark">Searching Venues...</h4>
                <p className="text-muted">Fetching latest venues matching your criteria...</p>
              </div>
            ) : displayVenues.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-building-exclamation text-muted display-4 mb-3 d-block"></i>
                <h4 className="fw-semibold text-dark">No Matching Venues Found</h4>
                <p className="text-muted">
                  We couldn't find any venues matching your active filters. Try clearing some filters.
                </p>
                <button
                  className="btn btn-clear-all px-4 py-2 mt-2"
                  onClick={resetAllFilters}
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                {/* Desktop View Grid (>= 768px) */}
                <div className="d-none d-md-flex row g-4">
                  {displayVenues.map((venue, idx) => (
                    <div key={idx} className="col-12 col-sm-6 col-lg-3">
                      <div className="venue-detail-card h-100">
                        {/* Image Wrapper */}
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
                            <h3 className="venue-detail-name">{venue.name}</h3>

                            {/* Ratings */}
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
                            href={`/venues/${venue.slug || venue.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`}
                            className="venue-explore-btn mt-3 text-decoration-none"
                          >
                            Explore Venue <i className="bi bi-arrow-right"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mobile View: Header + Horizontal Slider matching Image 2 (< 768px) */}
                <div className="d-block d-md-none venues-mobile-section-wrapper">
                  <div className="venues-mobile-section-header d-flex align-items-center justify-content-between mb-3">
                    <h2 className="venues-mobile-section-title m-0">
                      {selectedWhere && selectedWhere !== "All Destinations"
                        ? `Popular Venues In ${selectedWhere}`
                        : "Popular Venues In Jaipur"}
                    </h2>
                    <button
                      type="button"
                      className="venues-mobile-view-all-btn"
                      onClick={() => setIsMobileViewAll(!isMobileViewAll)}
                    >
                      {isMobileViewAll ? "Show Slider" : "View All"}
                    </button>
                  </div>

                  {isMobileViewAll ? (
                    <div className="venues-mobile-vertical-list d-flex flex-column gap-3">
                      {displayVenues.map((venue, idx) => (
                        <div key={idx} className="venues-mobile-slider-item w-100">
                          <div className="venue-detail-card w-100">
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
                            <div className="venue-detail-body d-flex flex-column justify-content-between">
                              <div>
                                <h3 className="venue-detail-name">{venue.name}</h3>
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
                              <Link
                                href={`/venues/${venue.slug || venue.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`}
                                className="venue-explore-btn mt-3 text-decoration-none"
                              >
                                Explore Venue <i className="bi bi-arrow-right"></i>
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="venues-mobile-slider">
                      {displayVenues.map((venue, idx) => (
                        <div key={idx} className="venues-mobile-slider-item">
                          <div className="venue-detail-card">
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
                            <div className="venue-detail-body d-flex flex-column justify-content-between">
                              <div>
                                <h3 className="venue-detail-name">{venue.name}</h3>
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
                              <Link
                                href={`/venues/${venue.slug || venue.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`}
                                className="venue-explore-btn mt-3 text-decoration-none"
                              >
                                Explore Venue <i className="bi bi-arrow-right"></i>
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Database-backed View More Button */}
            {!isLoadingVenues && displayVenues.length < totalVenues && (
              <div className={`text-center mt-5 mb-2 ${isMobileViewAll ? "d-block" : "d-none d-md-block"}`}>
                <button
                  className="btn-view-more-venues d-inline-flex align-items-center justify-content-center gap-2"
                  onClick={handleViewMore}
                  disabled={isLoadingMore}
                >
                  {isLoadingMore ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm"
                        role="status"
                        aria-hidden="true"
                        style={{ width: "1rem", height: "1rem" }}
                      ></span>
                      <span>Loading More Venues...</span>
                    </>
                  ) : (
                    <>
                      <span>View More</span>
                      <i className="bi bi-chevron-right ms-1" style={{ fontSize: "10px" }}></i>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Your Next Event Begins Here Section */}
        <section className="next-event-section  top-bottom-space">
          <div className="container-width">
            <h2 className="next-event-title">
              {cmsData?.nextEventDestinations?.title || "Your Next Event Begins Here"}
            </h2>

            {/* Tab Navigation Bar */}
            <div className="next-event-tabs-bar">
              {effectiveTabs.map((tab, idx) => (
                <button
                  key={idx}
                  className={`next-event-tab-btn ${(activeNextEventTab === tab || (idx === 0 && !effectiveTabs.includes(activeNextEventTab))) ? "active" : ""
                    }`}
                  onClick={() => setActiveNextEventTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Destinations Grid */}
            <div className="next-event-dest-grid">
              {(effectiveNextEventData[activeNextEventTab] || effectiveNextEventData[effectiveTabs[0]] || effectiveNextEventData["Featured"] || []).map(
                (item, idx) => (
                  <div
                    key={idx}
                    className="next-event-dest-item"
                    onClick={() => {
                      setSelectedWhere(item.city);
                      setAppliedWhere(item.city);
                      const gridElem = document.getElementById("venues-grid-section");
                      if (gridElem) {
                        gridElem.scrollIntoView({ behavior: "smooth" });
                      } else {
                        window.scrollTo({ top: 300, behavior: "smooth" });
                      }
                    }}
                  >
                    <h3 className="next-event-dest-city">{item.city}</h3>
                    <p className="next-event-dest-state">{item.state}</p>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <FaqSection
          data={{
            title: cmsData?.faqsSection?.title || "Frequently Asked Questions",
            items: cmsData?.faqsSection?.faqs,
          }}
        />

        {/* Full-Screen Mobile Search Filter Modal Overlay (Images 3, 4, 5) */}
        {isMobileModalOpen && (
          <div className="mobile-search-modal-overlay">
            {/* 1. Header */}
            <div className="mobile-modal-header">
              <img
                src="/img/fiestro-logo.svg"
                alt="Fiestro Events"
                height={30}
                style={{ maxHeight: "30px", width: "auto" }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/img/fiestro-logo.png";
                }}
              />
              <button
                type="button"
                className="btn p-1 border-0 bg-transparent d-flex align-items-center justify-content-center"
                onClick={() => setIsMobileModalOpen(false)}
                aria-label="Close"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#232323" strokeWidth="2.2">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                </svg>
              </button>
            </div>

            {/* 2. Baseline Tab Bar */}
            <div className="mobile-modal-tabs-bar">
              <div className="mobile-modal-tab-line-start"></div>
              {[
                { key: "type", label: "Looking For?" },
                { key: "where", label: "Where?" },
                { key: "when", label: "When?" },
                { key: "capacity", label: "Capacity" },
                { key: "budget", label: "Budget?" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`mobile-modal-tab-btn ${mobileActiveTab === tab.key ? "active" : ""}`}
                  onClick={() => setMobileActiveTab(tab.key as any)}
                >
                  {tab.label}
                </button>
              ))}
              <div className="mobile-modal-tab-line-end"></div>
            </div>

            {/* 3. Modal Body */}
            <div className="mobile-modal-body">
              <div className="mobile-modal-card-wrapper mb-3">
                <div
                  className="mobile-modal-content-card"
                  ref={cardScrollRef}
                  onScroll={handleCardScroll}
                >
                  {/* TAB 1: Looking For? (Image 3) */}
                  {mobileActiveTab === "type" && (
                    <div className="d-flex flex-column gap-2">
                      <div className="filter-dropdown-search-wrap mb-1">
                        <i className="bi bi-search filter-dropdown-search-icon"></i>
                        <input
                          type="text"
                          className="filter-dropdown-search-input"
                          placeholder="Search venue type..."
                          value={typeFilterSearch}
                          onChange={(e) => setTypeFilterSearch(e.target.value)}
                          aria-label="Search venue type"
                        />
                        {typeFilterSearch && (
                          <button
                            type="button"
                            className="filter-dropdown-search-clear"
                            onClick={() => setTypeFilterSearch("")}
                            aria-label="Clear venue type search"
                          >
                            <i className="bi bi-x"></i>
                          </button>
                        )}
                      </div>

                      {filteredTypeOptions.length > 0 ? (
                        filteredTypeOptions.map((opt, i) => {
                          const isSelected = selectedType === opt.value || selectedType === opt.title;
                          return (
                            <div
                              key={opt.value || i}
                              className={`mobile-filter-option-row ${isSelected ? "selected" : ""}`}
                              onClick={() => {
                                if (isSelected) {
                                  setSelectedType("All Venue Types");
                                } else {
                                  setSelectedType(opt.value);
                                }
                              }}
                            >
                              <div className={`mobile-filter-icon-box ${isSelected ? "selected" : ""}`}>
                                {renderVenueTypeIcon(opt.title || opt.value, isSelected)}
                              </div>
                              <div className="flex-grow-1">
                                <h4 className="mobile-filter-option-title">{opt.title}</h4>
                                <p className="mobile-filter-option-desc">{opt.subtitle}</p>
                              </div>
                              {isSelected && <div className="mobile-filter-selected-bar" />}
                            </div>
                          );
                        })
                      ) : (
                        <div className="text-center text-muted py-3" style={{ fontSize: "13px" }}>
                          No venue types found
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 2: Where? (Image 4) */}
                  {mobileActiveTab === "where" && (
                    <div className="d-flex flex-column gap-2">
                      <div className="filter-dropdown-search-wrap mb-1">
                        <i className="bi bi-search filter-dropdown-search-icon"></i>
                        <input
                          type="text"
                          className="filter-dropdown-search-input"
                          placeholder="Search destination or state..."
                          value={whereFilterSearch}
                          onChange={(e) => setWhereFilterSearch(e.target.value)}
                          aria-label="Search destination"
                        />
                        {whereFilterSearch && (
                          <button
                            type="button"
                            className="filter-dropdown-search-clear"
                            onClick={() => setWhereFilterSearch("")}
                            aria-label="Clear destination search"
                          >
                            <i className="bi bi-x"></i>
                          </button>
                        )}
                      </div>

                      {filteredWhereOptions.length > 0 ? (
                        filteredWhereOptions.map((c, i) => {
                          const isSelected = selectedWhere === c.city;
                          return (
                            <div
                              key={c.city || i}
                              className={`mobile-filter-option-row ${isSelected ? "selected" : ""}`}
                              onClick={() => {
                                if (isSelected) {
                                  setSelectedWhere("All Destinations");
                                } else {
                                  setSelectedWhere(c.city);
                                }
                              }}
                            >
                              <div className={`mobile-filter-icon-box ${isSelected ? "selected" : ""}`}>
                                <svg
                                  width="20"
                                  height="20"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke={isSelected ? "#FFFFFF" : "#52525B"}
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                  <circle cx="12" cy="10" r="3" />
                                </svg>
                              </div>
                              <div className="flex-grow-1">
                                <div className="d-flex align-items-center gap-2">
                                  <h4 className="mobile-filter-option-title mb-0">{c.city}</h4>
                                  <span className="mobile-city-venue-count">{c.count || "100+ Venues"}</span>
                                </div>
                                <p className="mobile-filter-option-desc">{c.state || "India"}</p>
                              </div>
                              {isSelected && <div className="mobile-filter-selected-bar" />}
                            </div>
                          );
                        })
                      ) : (
                        <div className="text-center text-muted py-3" style={{ fontSize: "13px" }}>
                          No destinations found
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 3: When? (Image 5) */}
                  {mobileActiveTab === "when" && (
                    <div>
                      <div className="text-center mobile-when-selected-date-title d-flex align-items-center justify-content-center">
                        <span>{selectedDay} {selectedMonth} {selectedYear}</span>
                        {selectedDay === currentDateInfo.day &&
                          selectedMonth === currentDateInfo.monthName &&
                          selectedYear === currentDateInfo.year && (
                            <span className="date-picker-today-pill ms-2">Today</span>
                          )}
                      </div>
                      <div className="mobile-card-divider" />
                      <div className="mobile-date-wheel-container">
                        <div className="mobile-date-wheel-selection-highlight" />
                        <div className="d-flex w-100 h-100 position-relative z-2">
                          {/* Days column */}
                          <div
                            className="mobile-date-wheel-column text-center"
                            ref={dayColRef}
                            onScroll={handleDayScroll}
                          >
                            {availableDays.map((d) => {
                              const isSelected = selectedDay === d;
                              const isToday =
                                d === currentDateInfo.day &&
                                selectedMonth === currentDateInfo.monthName &&
                                selectedYear === currentDateInfo.year;
                              const diff = Math.abs(selectedDay - d);
                              return (
                                <div
                                  key={d}
                                  className={`mobile-wheel-item ${isSelected ? "active" : diff === 1 ? "near" : "far"} ${isToday ? "is-present-date" : ""}`}
                                  onClick={() => {
                                    handleSelectDay(d);
                                    const idx = availableDays.indexOf(d);
                                    if (dayColRef.current && idx !== -1) {
                                      dayColRef.current.scrollTo({ top: idx * 44, behavior: "smooth" });
                                    }
                                  }}
                                >
                                  {d} {isToday && <span className="date-picker-today-pill">Today</span>}
                                </div>
                              );
                            })}
                          </div>

                          {/* Months column */}
                          <div
                            className="mobile-date-wheel-column text-center"
                            ref={monthColRef}
                            onScroll={handleMonthScroll}
                          >
                            {availableMonths.map((m) => {
                              const isSelected = selectedMonth === m;
                              const isCurrentMonth =
                                m === currentDateInfo.monthName && selectedYear === currentDateInfo.year;
                              const selectedIdx = availableMonths.indexOf(selectedMonth);
                              const idx = availableMonths.indexOf(m);
                              const diff = Math.abs(selectedIdx - idx);
                              return (
                                <div
                                  key={m}
                                  className={`mobile-wheel-item ${isSelected ? "active" : diff === 1 ? "near" : "far"} ${isCurrentMonth ? "is-present-date" : ""}`}
                                  onClick={() => {
                                    handleSelectMonth(m);
                                    const mIdx = availableMonths.indexOf(m);
                                    if (monthColRef.current && mIdx !== -1) {
                                      monthColRef.current.scrollTo({ top: mIdx * 44, behavior: "smooth" });
                                    }
                                  }}
                                >
                                  {m}
                                </div>
                              );
                            })}
                          </div>

                          {/* Years column */}
                          <div
                            className="mobile-date-wheel-column text-center"
                            ref={yearColRef}
                            onScroll={handleYearScroll}
                          >
                            {availableYears.map((y) => {
                              const isSelected = selectedYear === y;
                              const isCurrentYear = y === currentDateInfo.year;
                              const selectedIdx = availableYears.indexOf(selectedYear);
                              const idx = availableYears.indexOf(y);
                              const diff = Math.abs(selectedIdx - idx);
                              return (
                                <div
                                  key={y}
                                  className={`mobile-wheel-item ${isSelected ? "active" : diff === 1 ? "near" : "far"} ${isCurrentYear ? "is-present-date" : ""}`}
                                  onClick={() => {
                                    handleSelectYear(y);
                                    const yIdx = availableYears.indexOf(y);
                                    if (yearColRef.current && yIdx !== -1) {
                                      yearColRef.current.scrollTo({ top: yIdx * 44, behavior: "smooth" });
                                    }
                                  }}
                                >
                                  {y}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 4: Capacity */}
                  {/* TAB 4: Capacity (Image 5) */}
                  {mobileActiveTab === "capacity" && (
                    <div>
                      <div className="mobile-capacity-header-row mb-4">
                        <h3 className="mobile-capacity-title mb-0">Guest Capacity</h3>
                        <div className="mobile-stepper-box">
                          <button
                            type="button"
                            className="mobile-stepper-btn"
                            onClick={() => {
                              const nextVal = Math.max(1, (guestCount || 1) - 1);
                              setGuestCount(nextVal);
                              setSelectedCapacity(`${nextVal} Guests`);
                            }}
                          >
                            −
                          </button>
                          <input
                            type="number"
                            min={1}
                            max={99999}
                            className="mobile-stepper-input"
                            value={guestCount || ""}
                            onChange={(e) => {
                              const raw = e.target.value;
                              if (raw === "") {
                                setGuestCount(0);
                                setSelectedCapacity("Any Capacity");
                                return;
                              }
                              const val = parseInt(raw, 10);
                              if (!isNaN(val) && val >= 0) {
                                setGuestCount(val);
                                setSelectedCapacity(`${val} Guests`);
                              }
                            }}
                            onBlur={() => {
                              if (!guestCount || guestCount < 1) {
                                setGuestCount(1);
                                setSelectedCapacity("1 Guests");
                              }
                            }}
                            onClick={(e) => e.stopPropagation()}
                            aria-label="Number of guests"
                          />
                          <button
                            type="button"
                            className="mobile-stepper-btn"
                            onClick={() => {
                              const nextVal = (guestCount || 0) + 1;
                              setGuestCount(nextVal);
                              setSelectedCapacity(`${nextVal} Guests`);
                            }}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="mobile-section-heading">Common Capacity</div>
                      <div className="mobile-pill-grid">
                        {[
                          "100-200",
                          "200-300",
                          "300-400",
                          "400-500",
                          "500-600",
                          "600-700",
                          "700-800",
                          "800-900",
                          "900-1000",
                        ].map((range) => {
                          const isSelected = selectedCapacity === `${range} Guests`;
                          return (
                            <button
                              key={range}
                              type="button"
                              className={`mobile-pill-btn ${isSelected ? "active" : ""}`}
                              onClick={() => {
                                setSelectedCapacity(`${range} Guests`);
                                const mid = parseInt(range.split("-")[0]) + 50;
                                setGuestCount(mid);
                              }}
                            >
                              {range}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* TAB 5: Budget? (Image 2) */}
                  {mobileActiveTab === "budget" && (
                    <div className="pt-2">
                      <div className="text-center mb-4">
                        <h3 className="mobile-budget-amount text-center">₹{budgetValue.toLocaleString("en-IN")}</h3>
                        <p className="mobile-budget-subtitle text-center mb-4">Preferred Budget</p>
                        <div className="mobile-budget-slider-wrapper">
                          <input
                            type="range"
                            min={50000}
                            max={10000000}
                            step={50000}
                            value={budgetValue}
                            className="mobile-budget-range-input"
                            style={{
                              background: `linear-gradient(to right, #FD6F3B 0%, #FD6F3B ${((budgetValue - 50000) / (10000000 - 50000)) * 100}%, #F4F4F4 ${((budgetValue - 50000) / (10000000 - 50000)) * 100}%, #F4F4F4 100%)`,
                            }}
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              setBudgetValue(val);
                              setSelectedBudget(`₹${val.toLocaleString("en-IN")}`);
                            }}
                          />
                        </div>
                      </div>

                      <div className="mobile-section-heading text-start mb-3">Common Budget</div>
                      <div className="mobile-pill-grid">
                        {["50L to 1cr", "1cr to 3cr", "3cr to 5cr", "5cr+"].map((amt) => {
                          const isSelected = selectedBudget.toLowerCase().replace(/\s+/g, "") === amt.toLowerCase().replace(/\s+/g, "");
                          return (
                            <button
                              key={amt}
                              type="button"
                              className={`mobile-pill-btn ${isSelected ? "active" : ""}`}
                              onClick={() => {
                                if (isSelected) {
                                  setSelectedBudget("Any Budget");
                                } else {
                                  setSelectedBudget(amt);
                                }
                              }}
                            >
                              {amt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Scrollbar Track & Thumb - only show on scrollable list tabs ('type' and 'where') */}
                {(mobileActiveTab === "type" || mobileActiveTab === "where") && (
                  <div className="mobile-modal-scrollbar-track">
                    <div
                      className="mobile-modal-scrollbar-thumb"
                      style={{ transform: `translateY(${cardScrollRatio * 290}px)` }}
                    />
                  </div>
                )}
              </div>

              {/* Selected Filter Tags Below Card (Images 3, 4, 5) */}
              <div className="mobile-modal-tags-row d-flex align-items-center gap-2 flex-wrap px-1 pt-2 pb-1">
                {selectedType !== "All Venue Types" && (
                  <div
                    className="mobile-modal-selected-tag"
                    onClick={() => setSelectedType("All Venue Types")}
                  >
                    <span className="mobile-modal-tag-close">✕</span>
                    <span>{getSelectedTypeLabel()}</span>
                  </div>
                )}

                {selectedWhere !== "All Destinations" && (
                  <div
                    className="mobile-modal-selected-tag"
                    onClick={() => setSelectedWhere("All Destinations")}
                  >
                    <span className="mobile-modal-tag-close">✕</span>
                    <span>{selectedWhere}</span>
                  </div>
                )}

                {selectedWhen !== "All Availability" && (
                  <div
                    className="mobile-modal-selected-tag"
                    onClick={() => setSelectedWhen("All Availability")}
                  >
                    <span className="mobile-modal-tag-close">✕</span>
                    <span>{selectedWhen}</span>
                  </div>
                )}

                {selectedCapacity !== "Any Capacity" && (
                  <div
                    className="mobile-modal-selected-tag"
                    onClick={() => setSelectedCapacity("Any Capacity")}
                  >
                    <span className="mobile-modal-tag-close">✕</span>
                    <span>{selectedCapacity}</span>
                  </div>
                )}

                {selectedBudget !== "Any Budget" && (
                  <div
                    className="mobile-modal-selected-tag"
                    onClick={() => setSelectedBudget("Any Budget")}
                  >
                    <span className="mobile-modal-tag-close">✕</span>
                    <span>{selectedBudget}</span>
                  </div>
                )}
              </div>

              {/* Footer / Next Button */}
              <div className="mobile-modal-footer">
                <button
                  type="button"
                  className="mobile-modal-search-btn"
                  onClick={handleNextStep}
                >
                  {mobileActiveTab === "budget" ? "Search" : "Next"}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}