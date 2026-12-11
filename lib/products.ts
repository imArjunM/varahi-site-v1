/**
 * ─────────────────────────────────────────────────────────────────────────
 *  THE PRODUCT CATALOGUE
 * ─────────────────────────────────────────────────────────────────────────
 * Every product in the shop lives in this file — no database needed.
 *
 *  • Add a product      → copy one entry below and change its details.
 *  • Remove a product   → delete its entry (or set `hidden: true`).
 *  • Change a photo     → put the image in /public/images/prods and update `image`.
 *  • Homepage rows      → `featured: true` puts it in "Featured flowers",
 *                         `recommended: true` in "Recommended for you".
 *                         "New arrivals" shows the newest `addedOn` dates.
 *  • Categories         → must be one of the names in CATEGORIES below.
 *
 * `slug` must be unique, lower-case, with dashes (it is used in links and the
 * cart). Prices are in US dollars. Save the file and redeploy — that's it.
 */

export const CATEGORIES = ["Garlands", "Wedding", "Pooja", "Arrangements", "Fresh Flowers"] as const;
export type CategoryName = (typeof CATEGORIES)[number];

export type ProductEntry = {
  slug: string;
  name: string;
  category: CategoryName;
  /** Short line shown above the name, e.g. "Fresh jasmine garland". */
  type: string;
  /** Unit price in US dollars. */
  price: number;
  /** Size / quantity note, e.g. "2.5 ft · 4.5 ft" or "12 stems". */
  size: string;
  /** Path inside /public, e.g. "/images/prods/flower-02.webp". */
  image: string;
  /** Date the product was added (yyyy-mm-dd) — newest show in "New arrivals". */
  addedOn: string;
  featured?: boolean;
  recommended?: boolean;
  /** Hide from the shop without deleting the entry. */
  hidden?: boolean;
};

const img = (n: number) => `/images/prods/flower-${String(n).padStart(2, "0")}.webp`;

export const PRODUCTS: ProductEntry[] = [
  // ── Garlands ──────────────────────────────────────────────────────────
  { slug: "malli-thoranam", name: "Malli Thoranam", category: "Garlands", type: "Jasmine & rose garland", price: 28, size: "2.5 ft · 4.5 ft", image: img(2), addedOn: "2026-09-01", featured: true },
  { slug: "sevanthi-garland", name: "Sevanthi Garland", category: "Garlands", type: "Marigold & chrysanthemum garland", price: 32, size: "2.5 ft · 4.5 ft", image: img(11), addedOn: "2026-12-08" },
  { slug: "kadambam-strands", name: "Kadambam Strands", category: "Garlands", type: "Marigold, jasmine & rose strands", price: 22, size: "Set of 3 · 3 ft", image: img(12), addedOn: "2026-10-20" },
  { slug: "marigold-deity-garland", name: "Marigold Deity Garland", category: "Garlands", type: "Full marigold garland for the deity", price: 48, size: "4.5 ft · 6 ft", image: img(9), addedOn: "2026-11-14", recommended: true },

  // ── Wedding ───────────────────────────────────────────────────────────
  { slug: "kalyana-maalai", name: "Kalyana Maalai", category: "Wedding", type: "Rose & jasmine wedding garland", price: 145, size: "Custom length", image: img(4), addedOn: "2026-09-03", featured: true },
  { slug: "reception-maalai", name: "Reception Maalai", category: "Wedding", type: "Statement wedding garland", price: 180, size: "Custom length", image: img(1), addedOn: "2026-12-06" },
  { slug: "muhurtham-mandap-set", name: "Muhurtham Mandap Set", category: "Wedding", type: "Mandap pillar garlands & entrance florals", price: 420, size: "Made to order", image: img(10), addedOn: "2026-10-25" },

  // ── Pooja ─────────────────────────────────────────────────────────────
  { slug: "pooja-petal-set", name: "Pooja Petal Set", category: "Pooja", type: "Curated daily offering", price: 24, size: "Seasonal selection", image: img(7), addedOn: "2026-09-05", featured: true },
  { slug: "daily-archana-box", name: "Daily Archana Box", category: "Pooja", type: "Jasmine, marigold & leaves for archana", price: 18, size: "Daily selection", image: img(3), addedOn: "2026-12-04" },
  { slug: "altar-offering-set", name: "Altar Offering Set", category: "Pooja", type: "Roses, marigold & petals for the altar", price: 34, size: "Serves one pooja", image: img(5), addedOn: "2026-10-10" },
  { slug: "aster-pooja-flowers", name: "Aster Pooja Flowers", category: "Pooja", type: "Fresh purple asters for archana", price: 16, size: "250 g", image: img(20), addedOn: "2026-11-16", recommended: true },

  // ── Arrangements ──────────────────────────────────────────────────────
  { slug: "celebration-edit", name: "The Celebration Edit", category: "Arrangements", type: "Custom table centrepiece", price: 95, size: "Made to order", image: img(15), addedOn: "2026-09-07", featured: true },
  { slug: "festival-toran-kit", name: "Festival Toran Kit", category: "Arrangements", type: "Marigold strands for doorways & stalls", price: 65, size: "6 ft doorway", image: img(8), addedOn: "2026-10-15" },
  { slug: "mango-leaf-toran", name: "Mango Leaf Toran", category: "Arrangements", type: "Mango-leaf & marigold festoon", price: 54, size: "6 ft · 8 ft", image: img(6), addedOn: "2026-11-18", recommended: true },
  { slug: "white-daisy-vase", name: "White Daisy Vase", category: "Arrangements", type: "Daisies & pink blooms in glass", price: 42, size: "Medium vase", image: img(13), addedOn: "2026-11-05" },
  { slug: "wildflower-bud-vase", name: "Wildflower Bud Vase", category: "Arrangements", type: "Chamomile & lilac in a bottle vase", price: 28, size: "Small vase", image: img(16), addedOn: "2026-11-08" },

  // ── Fresh Flowers ─────────────────────────────────────────────────────
  { slug: "sunday-bunch", name: "The Sunday Bunch", category: "Fresh Flowers", type: "Dahlia, mums & daisies", price: 38, size: "Market selection", image: img(14), addedOn: "2026-12-01" },
  { slug: "garden-roses", name: "Pink Garden Roses", category: "Fresh Flowers", type: "Fresh-cut garden roses", price: 30, size: "10 stems", image: img(19), addedOn: "2026-10-28" },
  { slug: "white-blossom-stems", name: "White Blossom Stems", category: "Fresh Flowers", type: "Seasonal white blooms", price: 26, size: "Bunch of 8", image: img(17), addedOn: "2026-11-12" },
  { slug: "dahlia-aster-bunch", name: "Dahlia & Aster Bunch", category: "Fresh Flowers", type: "Deep red dahlias & lilac asters", price: 36, size: "Bunch of 10", image: img(18), addedOn: "2026-11-20", recommended: true },
];
