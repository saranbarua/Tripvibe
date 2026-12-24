import arpanImg from "../assets/images/Arpan.png";
import saranImg from "../assets/images/Dp.jpeg";
import labonyaImg from "../assets/images/dp.png";
import simantaImg from "../assets/images/simanta.jpg";
import priyamImg from "../assets/images/prem.png";

export const TEAM_IMAGES = {
  arpan: arpanImg,
  saran: saranImg,
  labonya: labonyaImg,
  simanta: simantaImg,
  priyam: priyamImg,
} as const;
export const BRAND = {
  name: "TripVibe",
  tagline: "Your Trip. Your Vibe.",
  logoPath: "/assets/aistudio/bgremove_36ed459f.png",
  phone1Display: "+880 1568-257199",
  phone1Raw: "8801568257199",
  phone2Display: "+880 1335-134953",
  phone2Raw: "8801335134953",
  facebookUrl: "https://www.facebook.com/tripvibess",
  facebookHandle: "facebook.com/tripvibess",
} as const;

export const MEDIA = {
  amalfiSunset: "/src/assets/images/hero_amalfi_sunset_1798095095471.jpg",
  warsawEditorial:
    "/src/assets/images/poland_warsaw_editorial_1798095096254.jpg",
  lisbonEditorial:
    "/src/assets/images/portugal_lisbon_editorial_1798095096670.jpg",
  aboutBalcony: "/src/assets/images/about_travel_balcony_1798095097581.jpg",
  swissAlps: "/src/assets/images/gallery_swiss_alps_1798095097604.jpg",
  thailandCoast: "/src/assets/images/gallery_thailand_coast_1798095097626.jpg",
} as const;

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About Us", href: "#about" },
  { id: "services", label: "Services", href: "#services" },
  { id: "work-permit", label: "Work Permit", href: "#work-permit" },
  { id: "gallery", label: "Gallery", href: "#gallery" },
  { id: "faq", label: "FAQ", href: "#faq" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export type ServiceId =
  | "visa-processing"
  | "air-ticket"
  | "hotel-booking"
  | "tour-packages"
  | "work-permit";

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  shortDescription: string;
  details: string[];
  accentBg: string;
  accentText: string;
  accentBorder: string;
  iconName: "file-text" | "plane" | "building" | "compass" | "briefcase";
  image?: string;
  inquiryValue: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "visa-processing",
    index: "01.",
    title: "Visa Processing",
    shortDescription:
      "Tourist visa assistance and documentation support for international destinations.",
    details: [
      "Destination-specific document checklist preparation",
      "Application form review and file organization",
      "Appointment scheduling guidance and submission preparation",
      "Clear status communication throughout your application journey",
    ],
    accentBg: "bg-[#FFF3E6]",
    accentText: "text-[#C8530E]",
    accentBorder: "border-[#FF8A24]/25",
    iconName: "file-text",
    image: MEDIA.amalfiSunset,
    inquiryValue: "Visa Processing",
  },
  {
    id: "air-ticket",
    index: "02.",
    title: "Air Ticket Booking",
    shortDescription: "Find suitable flight options for your travel plans.",
    details: [
      "Domestic and international route comparisons",
      "Flexible timing and transit preference coordination",
      "Direct airline booking support for individuals and families",
      "Clear itinerary confirmation and schedule updates",
    ],
    accentBg: "bg-[#EAF4FF]",
    accentText: "text-[#183B78]",
    accentBorder: "border-[#183B78]/20",
    iconName: "plane",
    inquiryValue: "Air Ticket Booking",
  },
  {
    id: "hotel-booking",
    index: "03.",
    title: "Hotel Booking",
    shortDescription:
      "Comfortable stays and accommodation arrangements around the world.",
    details: [
      "Stay options matched to your preferred neighborhood and budget",
      "Confirmed reservation documents suitable for travel planning",
      "Group, family, and solo accommodation coordination",
      "Check-in preference and transfer alignment guidance",
    ],
    accentBg: "bg-[#FEECE8]",
    accentText: "text-[#C23622]",
    accentBorder: "border-[#F04E37]/20",
    iconName: "building",
    inquiryValue: "Hotel Booking",
  },
  {
    id: "tour-packages",
    index: "04.",
    title: "Tour Packages",
    shortDescription:
      "Explore destinations with thoughtfully planned travel experiences.",
    details: [
      "Balanced day-by-day itineraries built around your pace",
      "Flight, accommodation, and sightseeing coordination",
      "Options for couples, families, and small friend groups",
      "Practical local tips and pre-departure orientation",
    ],
    accentBg: "bg-[#EEF2FF]",
    accentText: "text-[#101D46]",
    accentBorder: "border-[#101D46]/15",
    iconName: "compass",
    image: MEDIA.thailandCoast,
    inquiryValue: "Tour Packages",
  },
  {
    id: "work-permit",
    index: "05.",
    title: "Work Permit Assistance",
    shortDescription:
      "Guidance and documentation support for overseas employment opportunities.",
    details: [
      "Initial profile discussion and eligibility overview",
      "Guidance on available Poland and Portugal employer pathways",
      "Document review, translation checklist, and file assembly",
      "Transparent follow-up guidance (approval rests with authorities)",
    ],
    accentBg: "bg-[#101D46]",
    accentText: "text-[#FF8A24]",
    accentBorder: "border-[#FF8A24]/30",
    iconName: "briefcase",
    image: MEDIA.warsawEditorial,
    inquiryValue: "Work Permit Assistance",
  },
];

export interface CountryOpportunity {
  id: "poland" | "portugal";
  name: string;
  flag: string;
  regionLabel: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  note: string;
}

export const WORK_PERMIT_COUNTRIES: CountryOpportunity[] = [
  {
    id: "poland",
    name: "Poland",
    flag: "🇵🇱",
    regionLabel: "Central Europe · Warsaw & Regional Hubs",
    image: MEDIA.warsawEditorial,
    imageAlt: "Warsaw Old Town Market Square at twilight in Poland",
    highlights: [
      "European employment opportunities.",
      "Employer and vacancy information.",
      "Work permit documentation assistance.",
      "Application guidance.",
    ],
    note: "Requirements vary by employer category and current Polish immigration guidelines.",
  },
  {
    id: "portugal",
    name: "Portugal",
    flag: "🇵🇹",
    regionLabel: "Southern Europe · Lisbon & Atlantic Coast",
    image: MEDIA.lisbonEditorial,
    imageAlt:
      "Historic Alfama rooftops and yellow tram overlooking the Tagus River in Lisbon, Portugal",
    highlights: [
      "Employment opportunity information.",
      "Employer coordination.",
      "Documentation assistance.",
      "Application guidance.",
    ],
    note: "Eligibility depends on verified employer openings and Portuguese consular rules.",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const WORK_PERMIT_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Initial Consultation",
    description:
      "Share your background, goals, and preferred country with our team.",
  },
  {
    number: "02",
    title: "Profile Evaluation",
    description:
      "Review experience, education, and basic documentation readiness.",
  },
  {
    number: "03",
    title: "Employer / Vacancy Information",
    description: "Understand currently available roles and employer criteria.",
  },
  {
    number: "04",
    title: "Documentation & Application Support",
    description: "Organize paperwork and prepare your submission carefully.",
  },
  {
    number: "05",
    title: "Application Follow-up",
    description: "Stay informed on next steps throughout the review timeline.",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Personalized Travel Assistance",
    description:
      "Every plan starts with listening to your schedule, comfort level, and budget.",
  },
  {
    title: "Clear Documentation Guidance",
    description:
      "Straightforward checklists so you know what to prepare before applying.",
  },
  {
    title: "Responsive Communication",
    description:
      "Direct WhatsApp and phone access when you have questions about your trip.",
  },
  {
    title: "Travel Planning Support",
    description:
      "Flights, stays, and visa preparation coordinated in one calm workflow.",
  },
  {
    title: "Friendly Customer Service",
    description:
      "Patient, approachable consultants who treat every journey with care.",
  },
];

export interface TeamPlaceholder {
  id: string;
  roleTitle: string;
  displayName: string;
  initials: string;
  intro: string;
  accentGradient: string;
  image: string;
}

export const TEAM_MEMBERS: TeamPlaceholder[] = [
  {
    id: "md",
    roleTitle: "Managing Director",
    displayName: "ARPAN BARUA",
    initials: "MD",
    image: TEAM_IMAGES.arpan,
    intro:
      "Leads TripVibe’s vision, partner relationships, and client-first service standards.",
    accentGradient: "from-[#101D46] to-[#183B78]",
  },
  {
    id: "director",
    roleTitle: "Director",
    displayName: "SARAN BARUA",
    initials: "DR",
    image: TEAM_IMAGES.saran,
    intro:
      "Oversees international travel operations, quality checks, and consultancy workflows.",
    accentGradient: "from-[#183B78] to-[#2754A3]",
  },
  {
    id: "consultant",
    roleTitle: "Travel Consultant",
    displayName: "LABONYA BARUA",
    image: TEAM_IMAGES.labonya,
    initials: "TC",
    intro:
      "Helps travelers compare flight routes, stays, and balanced day-by-day itineraries.",
    accentGradient: "from-[#FF8A24] to-[#F04E37]",
  },
  {
    id: "visa-exec",
    roleTitle: "Visa Documentation Executive",
    displayName: "SIMANTA BARUA",
    image: TEAM_IMAGES.simanta,
    initials: "VD",
    intro:
      "Supports document review, checklist preparation, and application file organization.",
    accentGradient: "from-[#F04E37] to-[#D93D28]",
  },
  {
    id: "support-exec",
    roleTitle: "Customer Support Executive",
    displayName: "PRIYAM BISWAS",
    image: TEAM_IMAGES.priyam,
    initials: "CS",
    intro:
      "Coordinates timely WhatsApp follow-ups and pre-departure traveler assistance.",
    accentGradient: "from-[#1E40AF] to-[#FF8A24]",
  },
];

export type GalleryRegion = "All" | "Europe" | "Asia";

export interface GalleryDestination {
  id: string;
  country: string;
  spot: string;
  region: Exclude<GalleryRegion, "All">;
  image?: string;
  editorialTheme?: {
    gradient: string;
    accentColor: string;
    coordinates: string;
    landmarkType: "paris" | "malaysia" | "india" | "turkey";
  };
  caption: string;
  aspectClass: string;
}

export const GALLERY_DESTINATIONS: GalleryDestination[] = [
  {
    id: "switzerland",
    country: "Switzerland",
    spot: "Lauterbrunnen Valley",
    region: "Europe",
    image: MEDIA.swissAlps,
    caption:
      "Waterfalls, alpine chalets, and crisp mountain air in the Bernese Oberland.",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "thailand",
    country: "Thailand",
    spot: "Krabi & Phi Phi Islands",
    region: "Asia",
    image: MEDIA.thailandCoast,
    caption:
      "Limestone cliffs framing emerald lagoons and peaceful longtail anchorages.",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "italy",
    country: "Italy",
    spot: "Positano, Amalfi Coast",
    region: "Europe",
    image: MEDIA.amalfiSunset,
    caption:
      "Terraced cliffside towns glowing warmly above the Tyrrhenian Sea at dusk.",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "portugal",
    country: "Portugal",
    spot: "Alfama, Lisbon",
    region: "Europe",
    image: MEDIA.lisbonEditorial,
    caption:
      "Historic yellow trams winding past sunlit rooftops toward the Tagus River.",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "poland",
    country: "Poland",
    spot: "Old Town, Warsaw",
    region: "Europe",
    image: MEDIA.warsawEditorial,
    caption:
      "Pastel townhouses and cobblestone squares meeting a contemporary skyline.",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "france",
    country: "France",
    spot: "Paris Skyline",
    region: "Europe",
    editorialTheme: {
      gradient: "from-[#101D46] via-[#1B356B] to-[#3A4D8F]",
      accentColor: "#FF8A24",
      coordinates: "48.8566° N, 2.3522° E",
      landmarkType: "paris",
    },
    caption:
      "Evening promenades, classic architecture, and timeless boulevards along the Seine.",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "turkey",
    country: "Turkey",
    spot: "Cappadocia Sunrise",
    region: "Asia",
    editorialTheme: {
      gradient: "from-[#4A2033] via-[#A93C32] to-[#FF8A24]",
      accentColor: "#FFF8F0",
      coordinates: "38.6431° N, 34.8289° E",
      landmarkType: "turkey",
    },
    caption:
      "Golden valleys and serene morning horizons shaped by wind and stone.",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "malaysia",
    country: "Malaysia",
    spot: "Kuala Lumpur",
    region: "Asia",
    editorialTheme: {
      gradient: "from-[#0E224F] via-[#183B78] to-[#26648E]",
      accentColor: "#FFB347",
      coordinates: "3.1390° N, 101.6869° E",
      landmarkType: "malaysia",
    },
    caption:
      "Dynamic modern towers, lush tropical parks, and rich culinary neighborhoods.",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "india",
    country: "India",
    spot: "Agra Heritage",
    region: "Asia",
    editorialTheme: {
      gradient: "from-[#232F5B] via-[#8F4340] to-[#E87A3E]",
      accentColor: "#FFF8F0",
      coordinates: "27.1751° N, 78.0421° E",
      landmarkType: "india",
    },
    caption:
      "Monumental marble symmetry reflecting calm dawn skies across quiet gardens.",
    aspectClass: "aspect-[4/3]",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "tourist-visa",
    question: "How can I apply for a tourist visa through TripVibe?",
    answer:
      "Start by reaching out through our WhatsApp inquiry form or phone lines with your destination and preferred travel window. Our team will share a destination-specific checklist, review your application documents, and guide you step by step through submission.",
  },
  {
    id: "documents",
    question: "What documents are required for visa processing?",
    answer:
      "Typical documents include a valid passport, recent photographs, bank statements, employment or business proof, travel itinerary, and accommodation details. Exact requirements vary by destination embassy, so we provide a tailored checklist once we confirm where you plan to travel.",
  },
  {
    id: "air-ticket",
    question: "Do you provide international air ticket booking?",
    answer:
      "Yes. We help compare suitable domestic and international flight options based on your travel dates, preferred airlines, baggage needs, and layover comfort, then assist with booking coordination.",
  },
  {
    id: "hotel",
    question: "Can you help with hotel reservations?",
    answer:
      "Yes. We arrange comfortable accommodation options matched to your preferred location and budget, and provide organized booking confirmations ready for your travel planning.",
  },
  {
    id: "work-permit-info",
    question:
      "How can I learn about Poland and Portugal work permit opportunities?",
    answer:
      "Work permit opportunities depend on employer availability, eligibility and applicable immigration regulations. We provide guidance and documentation assistance.",
  },
  {
    id: "guarantee",
    question: "Does TripVibe guarantee visa approval?",
    answer:
      "No. TripVibe provides travel consultancy and application assistance. Final visa decisions are made solely by the respective embassy or immigration authorities.",
  },
  {
    id: "contact",
    question: "How can I contact your travel consultants?",
    answer:
      "You can call or message us on WhatsApp at +880 1568-257199 or +880 1335-134953, reach out via our Facebook page (facebook.com/tripvibess), or submit the inquiry form in the Contact section below.",
  },
];

export const SERVICE_DROPDOWN_OPTIONS = [
  "Visa Processing",
  "Air Ticket Booking",
  "Hotel Booking",
  "Tour Packages",
  "Work Permit Assistance — Poland",
  "Work Permit Assistance — Portugal",
  "General Travel Consultation",
];

export function buildWhatsAppUrl(
  message: string,
  phoneRaw: string = BRAND.phone1Raw,
): string {
  return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(message)}`;
}
