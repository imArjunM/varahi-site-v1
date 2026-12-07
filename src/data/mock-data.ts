import type { CategoryDTO, EnquiryDTO, ProductDTO, SettingsDTO } from "@/types";

/**
 * ─── DEMO DATA ───────────────────────────────────────────────
 * Everything the site shows comes from this file. Edit it and redeploy
 * to change products, prices, categories, enquiries or settings.
 * Prices are placeholders for UI review.
 */

/** Demo admin login (shown on the login page). */
export const DEMO_ADMIN = { email: "demo@varahiflowers.com", password: "varahi-demo" };
export const DEFAULT_SETTINGS: SettingsDTO = {
  storeName: "Varahi Flowers",
  whatsappNumber: "19473025736",
  displayPhone: "947-302-5736",
  currency: "USD",
  locale: "en-US",
  announcement: "Fresh flowers, handcrafted to order · Enquire on WhatsApp",
  deliveryInfo: "Delivery and pickup details are confirmed on WhatsApp with every order.",
};

export const SEED_CATEGORIES: CategoryDTO[] = [
  {
    id: "c-wedding", name: "Wedding Garlands", slug: "wedding-garlands", sortOrder: 1, isActive: true,
    description: "Varmala and jaimala pairs for the exchange of garlands.",
    seoContent: "Our wedding garlands are strung by hand for the moment you exchange them — rose, jasmine, tuberose and orchid designs made as matched pairs, with colours planned around your outfits and ceremony.",
  },
  {
    id: "c-deity", name: "Deity Garlands", slug: "deity-garlands", sortOrder: 2, isActive: true,
    description: "Traditional garlands for home shrines and temple deities.",
    seoContent: "Deity garlands made in traditional styles for home altars and temple alankaram — from simple daily malas to layered festival garlands, sized to your deity or frame.",
  },
  {
    id: "c-rose", name: "Rose Garlands", slug: "rose-garlands", sortOrder: 3, isActive: true,
    description: "Dense rose and rose-petal garlands for welcomes and celebrations.",
    seoContent: "Rose garlands in red, pink, yellow and mixed colours — for welcomes, graduations, anniversaries and stage honours. Whole-bud and petal styles are both available.",
  },
  {
    id: "c-marigold", name: "Marigold Garlands", slug: "marigold-garlands", sortOrder: 4, isActive: true,
    description: "Bright marigold strings for festivals, doorways and decor.",
    seoContent: "Marigold garlands and torans for Diwali, Navaratri, griha pravesh and every festive doorway — sold by the strand, in orange, yellow and two-tone combinations.",
  },
  {
    id: "c-pooja", name: "Pooja Flowers", slug: "pooja-flowers", sortOrder: 5, isActive: true,
    description: "Loose flowers, petals and jasmine strings for daily pooja.",
    seoContent: "Fresh loose flowers and jasmine strings for daily pooja, archana and festival offerings — packed fresh to order so they arrive ready for your altar.",
  },
];

type P = Omit<ProductDTO, "id" | "categoryId" | "currency" | "isActive" | "images" | "slug"> & { cat: string };

const raw: P[] = [
  { cat: "c-wedding", name: "Classic Jasmine Wedding Garland", productCode: "VF-001", price: 120, unit: "per pair", stockStatus: "made_to_order", isFeatured: true, popularity: 98, occasions: ["wedding"], description: "A full, fragrant pair of jasmine garlands finished with rose accents — the classic choice for the garland exchange.", composition: "Jasmine (mullai), red rose, gold zari tassels", size: "About 5 ft each" },
  { cat: "c-wedding", name: "Rose & Tuberose Varmala", productCode: "VF-002", price: 95, unit: "per pair", stockStatus: "made_to_order", isFeatured: true, popularity: 91, occasions: ["wedding"], description: "Layered rose and tuberose garlands with a soft ivory-and-red palette.", composition: "Red rose, tuberose (sampangi), jasmine buds", size: "About 5 ft each" },
  { cat: "c-wedding", name: "Orchid Reception Garland", productCode: "VF-003", price: 140, unit: "per pair", stockStatus: "low_stock", isFeatured: false, popularity: 70, occasions: ["wedding"], description: "Modern orchid garlands for receptions and engagement ceremonies.", composition: "Purple and white orchids, baby's breath", size: "About 4.5 ft each" },
  { cat: "c-wedding", name: "Grand Thick Rose Garland", productCode: "VF-004", price: 160, unit: "per pair", stockStatus: "made_to_order", isFeatured: true, popularity: 85, occasions: ["wedding"], description: "An extra-thick, heavy rose garland pair for a grand muhurtham.", composition: "Red and pink roses, jasmine bands", size: "About 5.5 ft each" },
  { cat: "c-deity", name: "Lotus Deity Garland", productCode: "VF-010", price: 45, unit: "per garland", stockStatus: "in_stock", isFeatured: true, popularity: 88, occasions: ["temple", "festival"], description: "A sacred lotus garland suited to Lakshmi and Varahi Amman alankaram.", composition: "Pink lotus, jasmine, tulsi", size: "About 3 ft" },
  { cat: "c-deity", name: "Tulsi & Jasmine Mala", productCode: "VF-011", price: 28, unit: "per garland", stockStatus: "in_stock", isFeatured: false, popularity: 76, occasions: ["temple", "daily-pooja"], description: "A fragrant tulsi and jasmine mala for Perumal and Krishna.", composition: "Tulsi, jasmine", size: "About 2.5 ft" },
  { cat: "c-deity", name: "Arali (Oleander) Garland", productCode: "VF-012", price: 25, unit: "per garland", stockStatus: "low_stock", isFeatured: false, popularity: 60, occasions: ["temple"], description: "A traditional pink arali garland for Amman and Murugan.", composition: "Pink oleander", size: "About 3 ft" },
  { cat: "c-deity", name: "Festival Alankaram Garland", productCode: "VF-013", price: 75, unit: "per garland", stockStatus: "made_to_order", isFeatured: true, popularity: 80, occasions: ["temple", "festival"], description: "A layered festival garland for special abhishekam days.", composition: "Rose, jasmine, marigold, lotus", size: "About 4 ft" },
  { cat: "c-rose", name: "Red Rose Welcome Garland", productCode: "VF-020", price: 35, unit: "per garland", stockStatus: "in_stock", isFeatured: true, popularity: 90, occasions: ["festival"], description: "A dense red rose garland for welcoming guests of honour.", composition: "Red roses", size: "About 3 ft" },
  { cat: "c-rose", name: "Rose Petal Garland", productCode: "VF-021", price: 30, unit: "per garland", stockStatus: "in_stock", isFeatured: false, popularity: 65, occasions: ["festival", "temple"], description: "A soft, layered petal garland in mixed rose colours.", composition: "Rose petals", size: "About 3 ft" },
  { cat: "c-rose", name: "Yellow Rose Garland", productCode: "VF-022", price: 38, unit: "per garland", stockStatus: "out_of_stock", isFeatured: false, popularity: 50, occasions: ["festival"], description: "A cheerful yellow rose garland for graduations and celebrations.", composition: "Yellow roses, green leaves", size: "About 3 ft" },
  { cat: "c-marigold", name: "Marigold Festival String", productCode: "VF-030", price: 12, unit: "per 5 ft strand", stockStatus: "in_stock", isFeatured: true, popularity: 95, occasions: ["festival"], description: "Bright orange marigold strands for doorways, mandaps and festival decor.", composition: "Orange marigold", size: "5 ft strand" },
  { cat: "c-marigold", name: "Two-tone Marigold Toran", productCode: "VF-031", price: 22, unit: "per toran", stockStatus: "in_stock", isFeatured: false, popularity: 72, occasions: ["festival"], description: "A ready-to-hang orange and yellow toran with mango leaves.", composition: "Marigold, mango leaves", size: "About 4 ft wide" },
  { cat: "c-marigold", name: "Marigold & Rose Garland", productCode: "VF-032", price: 26, unit: "per garland", stockStatus: "made_to_order", isFeatured: false, popularity: 58, occasions: ["festival", "temple"], description: "A classic marigold garland with alternating rose bands.", composition: "Marigold, red rose", size: "About 3 ft" },
  { cat: "c-pooja", name: "Jasmine String (Malli)", productCode: "VF-040", price: 8, unit: "per 2 ft string", stockStatus: "in_stock", isFeatured: true, popularity: 97, occasions: ["daily-pooja", "temple"], description: "A tightly strung fresh jasmine string for pooja or hair.", composition: "Jasmine buds", size: "2 ft" },
  { cat: "c-pooja", name: "Daily Pooja Flower Box", productCode: "VF-041", price: 15, unit: "per box", stockStatus: "in_stock", isFeatured: false, popularity: 82, occasions: ["daily-pooja"], description: "A box of assorted loose flowers for daily archana.", composition: "Rose, marigold, chrysanthemum, tulsi, jasmine", size: "Serves about 1 week of daily pooja" },
];

export const SEED_PRODUCTS: ProductDTO[] = raw.map(({ cat, ...p }) => {
  const c = SEED_CATEGORIES.find((x) => x.id === cat)!;
  return {
    ...p,
    id: p.productCode.toLowerCase(),
    slug: p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    categoryId: c.id,
    categoryName: c.name,
    categorySlug: c.slug,
    currency: "USD",
    isActive: true,
    images: [],
  };
});

const daysAgo = (d: number, h = 10) => {
  const t = new Date();
  t.setDate(t.getDate() - d);
  t.setHours(h, 15, 0, 0);
  return t.toISOString();
};
const daysAhead = (d: number) => {
  const t = new Date();
  t.setDate(t.getDate() + d);
  return t.toISOString().slice(0, 10) + "T00:00:00.000Z";
};
const line = (code: string, quantity: number) => {
  const p = SEED_PRODUCTS.find((x) => x.productCode === code)!;
  return { productId: p.id, productName: p.name, productCode: p.productCode, quantity, unit: p.unit, unitPrice: p.price, subtotal: p.price * quantity };
};
const enquiry = (n: number, e: Omit<EnquiryDTO, "id" | "enquiryNumber" | "estimatedTotal" | "currency" | "whatsappInitiatedAt">): EnquiryDTO => ({
  ...e,
  id: `enq-${n}`,
  enquiryNumber: `ENQ-${String(n).padStart(5, "0")}`,
  estimatedTotal: e.items.reduce((s, i) => s + i.subtotal, 0),
  currency: "USD",
  whatsappInitiatedAt: e.createdAt,
});

/** Sample enquiries for the admin screens (fictional customers). */
export const MOCK_ENQUIRIES: EnquiryDTO[] = [
  enquiry(12, { customer: { name: "Lakshmi R.", phone: "+1 555 010 2231" }, items: [line("VF-001", 1), line("VF-040", 6), line("VF-030", 4)], eventDate: daysAhead(18), deliveryLocation: "Novi, MI", notes: "Wedding on Saturday morning. Please add extra jasmine on the bride's garland.", status: "new", adminNotes: "", createdAt: daysAgo(0, 9) }),
  enquiry(11, { customer: { name: "Karthik S.", phone: "+1 555 010 7810" }, items: [line("VF-010", 2), line("VF-011", 2)], eventDate: daysAhead(4), deliveryLocation: "Troy, MI", notes: "For Varahi Amman pooja at home.", status: "new", adminNotes: "", createdAt: daysAgo(0, 7) }),
  enquiry(10, { customer: { name: "Meena V." }, items: [line("VF-030", 10), line("VF-031", 3)], eventDate: daysAhead(9), deliveryLocation: "Canton, MI", status: "contacted", adminNotes: "Sent photos of two-tone toran options.", createdAt: daysAgo(1, 16) }),
  enquiry(9, { customer: { name: "Arjun P.", phone: "+1 555 010 4402" }, items: [line("VF-004", 1), line("VF-020", 4)], eventDate: daysAhead(25), deliveryLocation: "Farmington Hills, MI", notes: "Reception stage welcome garlands too.", status: "confirmed", adminNotes: "Confirmed. Pickup 7am on the day.", createdAt: daysAgo(3, 11) }),
  enquiry(8, { customer: { name: "Divya K.", phone: "+1 555 010 9921" }, items: [line("VF-041", 2)], status: "closed", adminNotes: "Delivered.", createdAt: daysAgo(6, 13) }),
  enquiry(7, { customer: {}, items: [line("VF-022", 3)], status: "cancelled", adminNotes: "Yellow roses unavailable; customer cancelled.", createdAt: daysAgo(9, 18) }),
];
