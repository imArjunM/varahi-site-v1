import type { ToranId } from "@/components/torans";

/**
 * Site content for Varahi Flowers — festivals, contact details, social
 * handles and page copy. Products are in lib/products.ts and homepage
 * advertisement banners in lib/banners.ts. No database is needed.
 *
 * Photography lives in /public/images. Replace image-1.webp … image-5.webp
 * with the final brand photography (same file names).
 */

export const IMAGES = {
  hero: "/images/image-1.webp",
  garlands: "/images/image-2.webp",
  pooja: "/images/image-3.webp",
  wedding: "/images/image-4.webp",
  celebration: "/images/image-5.webp",
  logo: "/images/varahi-flowers-logo.png",
} as const;

/** Photo in the homepage "02 · Daily devotion" section. */
export const DEVOTION_PHOTO = "/images/prods/flower-05.webp";

/** Photos in the homepage "Follow the petals" (Instagram) strip — any number works. */
export const SOCIAL_PHOTOS = [
  { src: "/images/prods/flower-12.webp", alt: "Marigold, jasmine and rose strands" },
  { src: "/images/prods/flower-10.webp", alt: "Marigold garland wound around a mandap pillar" },
  { src: "/images/prods/flower-13.webp", alt: "Daisies in a glass vase by the window" },
  { src: "/images/prods/flower-08.webp", alt: "Marigold strands at a festival market" },
  { src: "/images/prods/flower-19.webp", alt: "Pink garden roses" },
  { src: "/images/prods/flower-16.webp", alt: "Chamomile and lilac in a bottle vase" },
  { src: "/images/prods/flower-17.webp", alt: "White blossoms" },
] as const;

/** WhatsApp number in international format, digits only. */
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "19473025736";

export const CONTACT = {
  generalEmail: "Varahiflowers@gmail.com",
  ordersEmail: "varahiflowersorders@gmail.com",
  phoneDisplay: "+1 (947) 302-5736",
  phoneHref: "tel:+19473025736",
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
} as const;

export const LOCATIONS = [
  { label: "Primary operation location", place: "Farmington Hills, Michigan" },
  { label: "Opening soon", place: "Columbus, Ohio" },
  { label: "Also serving", place: "Prosper, Dallas, Texas" },
] as const;

/** Social profiles shown in the footer. Add or remove entries here. */
export const SOCIALS = [
  { id: "instagram", label: "Instagram", handle: "@varahiflowers", href: "https://instagram.com/varahiflowers" },
  { id: "facebook", label: "Facebook", handle: "/varahiflowers", href: "https://facebook.com/varahiflowers" },
  { id: "whatsapp", label: "WhatsApp", handle: "+1 (947) 302-5736", href: `https://wa.me/${WHATSAPP_NUMBER}` },
] as const;
export type SocialId = (typeof SOCIALS)[number]["id"];

/** Footer "Information" column. */
export const INFO_LINKS = [
  { href: "/faq", label: "FAQs" },
  { href: "/shipping", label: "Shipping & delivery" },
  { href: "/refunds", label: "Refunds & cancellations" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms & conditions" },
  { href: "/sitemap", label: "Sitemap" },
] as const;

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://varahiflowers.com").replace(/\/$/, "");
export const POLICY_UPDATED = "December 10, 2026";

/**
 * The toran (hanging doorway garland) shown under the header on every page.
 * Preview all designs at /toran-options, then set the one you want here:
 * "mango-marigold" | "marigold-strands" | "jasmine-swag" | "brass-bells" |
 * "temple-cloth" | "festival-mix" | "lotus-kalasam"
 */
export const TORAN_STYLE: ToranId = "brass-bells";

export const LANGUAGES = [
  { code: "en", label: "English", native: "English" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "ta", label: "Tamil", native: "தமிழ்" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
] as const;
export type LanguageCode = (typeof LANGUAGES)[number]["code"];

export const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=Wedding", label: "Weddings & Events" },
  { href: "/shop?category=Pooja", label: "Pooja Essentials" },
  { href: "/festivals", label: "Festival Calendar" },
] as const;

export type HeroSlide = { image: string; eyebrow: string[]; titleLine: string; titleEm: string; copy: string; caption: string };

export const heroSlides: HeroSlide[] = [
  {
    image: IMAGES.hero,
    eyebrow: ["Fresh flowers", "sacred traditions", "timeless moments"],
    titleLine: "Where tradition",
    titleEm: "blooms beautifully.",
    copy: "Bringing the beauty of South Indian floral traditions and devotional essentials closer to your home.",
    caption: "Farmington · Michigan",
  },
  {
    image: IMAGES.wedding,
    eyebrow: ["Handcrafted", "considered", "made to order"],
    titleLine: "Garlands for",
    titleEm: "the big moments.",
    copy: "From the first knot to the final bloom, every wedding garland is made with care, patience, and devotion.",
    caption: "Weddings · Events · Celebrations",
  },
  {
    image: IMAGES.pooja,
    eyebrow: ["Daily devotion", "fresh every morning"],
    titleLine: "A little beauty",
    titleEm: "for every ritual.",
    copy: "Fresh jasmine, pooja flowers, and devotional essentials for the quiet moments that bring you back to what matters.",
    caption: "Pooja · Offerings · Home",
  },
];

export const collections = [
  { eyebrow: "01 · Handcrafted", name: ["Traditional", "Garlands"], image: IMAGES.garlands, tone: "deep", detail: "Jasmine, roses & marigold", href: "/shop?category=Garlands" },
  { eyebrow: "02 · Celebrations", name: ["Wedding", "Garlands"], image: IMAGES.wedding, tone: "burgundy", detail: "Made for the moment", href: "/shop?category=Wedding" },
  { eyebrow: "03 · Devotion", name: ["Pooja", "Essentials"], image: IMAGES.pooja, tone: "olive", detail: "For every sacred ritual", href: "/shop?category=Pooja" },
] as const;

/** A product as the storefront sees it (built from lib/products.ts — see lib/catalog.tsx). */
export type Product = {
  /** Same as the slug — stable, readable key used by the cart and festival suggestions. */
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  type: string;
  /** Unit price in US dollars. */
  price: number;
  size: string;
  image: string;
  featured: boolean;
  recommended: boolean;
  /** ISO date the product was added (for "New arrivals"). */
  createdAt: string;
};

export type CategorySummary = { id: string; name: string; slug: string; count: number };

export type Festival = {
  /** ISO date (local). Lunar festivals can move by a day locally — confirm with your temple. */
  date: string;
  name: string;
  region: string;
  copy: string;
  flowers: string[];
  /** Product ids suggested for this festival. */
  suggested: string[];
};

export const FESTIVAL_YEAR = 2027;

export const festivals: Festival[] = [
  { date: "2027-01-15", name: "Thai Pongal", region: "Harvest festival · Tamil Nadu", copy: "Golden marigold, fresh jasmine and offering sets to welcome the harvest sun.", flowers: ["Marigold", "Jasmine", "Mango leaf toran"], suggested: ["mango-leaf-toran", "sevanthi-garland", "pooja-petal-set"] },
  { date: "2027-03-06", name: "Maha Shivaratri", region: "Night of Shiva", copy: "White blooms, bilva-friendly offerings and devotional essentials for the night-long vigil.", flowers: ["White chrysanthemum", "Jasmine", "Lotus"], suggested: ["pooja-petal-set", "daily-archana-box"] },
  { date: "2027-04-07", name: "Ugadi", region: "New Year · Karnataka & Andhra", copy: "Begin the year with mango-leaf torans, marigold strands and a fresh altar.", flowers: ["Marigold", "Mango leaf toran", "Rose"], suggested: ["mango-leaf-toran", "sevanthi-garland", "malli-thoranam"] },
  { date: "2027-04-14", name: "Tamil New Year", region: "Puthandu · Vishu", copy: "Begin the year with flowers and light — konrai-gold blooms and jasmine for the doorway.", flowers: ["Golden flowers", "Jasmine", "Rose petals"], suggested: ["malli-thoranam", "pooja-petal-set"] },
  { date: "2027-04-15", name: "Sri Rama Navami", region: "Birth of Sri Rama", copy: "Tulsi-friendly garlands and fresh petals for the kalyanam and home pooja.", flowers: ["Tulsi", "Jasmine", "Rose"], suggested: ["malli-thoranam", "pooja-petal-set"] },
  { date: "2027-08-13", name: "Varalakshmi Vratam", region: "Prayers to Goddess Lakshmi", copy: "Lotus, rose and jasmine for the kalasam, with garlands made to measure.", flowers: ["Lotus", "Rose", "Jasmine"], suggested: ["malli-thoranam", "pooja-petal-set", "celebration-edit"] },
  { date: "2027-08-25", name: "Krishna Janmashtami", region: "Gokulashtami", copy: "Tulsi garlands, soft petals and little touches for the cradle.", flowers: ["Tulsi", "Jasmine", "Marigold"], suggested: ["pooja-petal-set", "daily-archana-box"] },
  { date: "2027-09-04", name: "Ganesh Chaturthi", region: "Vinayaka Chavithi", copy: "Red hibiscus, durva and marigold garlands to welcome Ganapati home.", flowers: ["Hibiscus", "Durva grass", "Marigold"], suggested: ["marigold-deity-garland", "sevanthi-garland", "pooja-petal-set"] },
  { date: "2027-09-12", name: "Onam", region: "Thiruvonam · Kerala", copy: "Loose petals in every colour for the pookalam, ready the night before.", flowers: ["Marigold", "Chrysanthemum", "Rose petals"], suggested: ["kadambam-strands", "sunday-bunch", "pooja-petal-set"] },
  { date: "2027-10-01", name: "Navaratri begins", region: "Golu · Dussehra", copy: "Nine nights of flowers for the golu, the altar and every evening pooja.", flowers: ["Jasmine", "Rose", "Marigold"], suggested: ["malli-thoranam", "sevanthi-garland", "daily-archana-box"] },
  { date: "2027-10-29", name: "Deepavali", region: "Festival of lights", copy: "Marigold torans, rose petals and jasmine to frame the lamps.", flowers: ["Marigold toran", "Rose petals", "Jasmine"], suggested: ["festival-toran-kit", "mango-leaf-toran", "malli-thoranam"] },
  { date: "2027-12-12", name: "Karthigai Deepam", region: "Festival of lamps · Tamil Nadu", copy: "Jasmine and rose to sit beside rows of lit agal vilakku.", flowers: ["Jasmine", "Rose", "Lotus"], suggested: ["malli-thoranam", "pooja-petal-set"] },
];

export const enquiryTypes = [
  "General enquiry",
  "Custom order",
  "Wedding & events",
  "Pooja essentials",
  "Festival flowers",
  "Wholesale / bulk order",
] as const;

export const serviceLocations = [
  "Farmington Hills, Michigan",
  "Columbus, Ohio · Opening soon",
  "Prosper, Dallas, Texas",
  "Other USA location",
] as const;

export const values = [
  ["Authenticity", "Traditionally sourced from South Tamil Nadu"],
  ["Quality", "Carefully selected fresh flowers"],
  ["Reliability", "Dependable, on-time delivery"],
  ["Convenience", "Easy ordering and enquiries"],
  ["Wholesale", "Services across the USA"],
] as const;

export const pad2 = (value: number) => value.toString().padStart(2, "0");

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const formatPrice = (value: number) => money.format(value).replace(/\.00$/, "");
export const formatMoney = (value: number) => money.format(value);

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
/** Parse an ISO yyyy-mm-dd date without timezone drift. */
export const festivalDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return { year: y, month: m - 1, day: d, monthShort: MONTHS[m - 1], date: new Date(y, m - 1, d) };
};
export const monthName = (index: number) => new Date(2000, index, 1).toLocaleString("en-US", { month: "long" });
