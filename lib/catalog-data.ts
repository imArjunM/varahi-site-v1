import type { CategorySummary, Product } from "./data";
import { CATEGORIES, PRODUCTS } from "./products";
import { slugify } from "./slug";

/**
 * The catalogue built from lib/products.ts. Plain data, safe to use from both
 * server and client code.
 */

/** The shop's products, in the order they are listed in lib/products.ts. */
export const ALL_PRODUCTS: Product[] = PRODUCTS.filter((entry) => !entry.hidden).map((entry) => ({
  id: entry.slug,
  slug: entry.slug,
  name: entry.name,
  category: entry.category,
  categorySlug: slugify(entry.category),
  type: entry.type,
  price: entry.price,
  size: entry.size,
  image: entry.image,
  featured: Boolean(entry.featured),
  recommended: Boolean(entry.recommended),
  createdAt: entry.addedOn,
}));

/** Categories that have at least one product, in the order of CATEGORIES. */
export const ALL_CATEGORIES: CategorySummary[] = CATEGORIES.map((name) => ({
  id: slugify(name),
  name,
  slug: slugify(name),
  count: ALL_PRODUCTS.filter((product) => product.category === name).length,
})).filter((category) => category.count > 0);

const ROW = 4;

/**
 * Fill the three homepage rows with different products:
 *  1. Featured     — `featured: true` in lib/products.ts
 *  2. Recommended  — `recommended: true` (newest first)
 *  3. New arrivals — the newest `addedOn` dates not already shown
 * Rows with fewer than four are topped up from whatever is left (newest
 * first), so the homepage stays full without repeating anything.
 */
export function buildShelves(products: Product[]) {
  const used = new Set<string>();
  const take = (list: Product[], limit = ROW, into: Product[] = []) => {
    for (const product of list) {
      if (into.length >= limit) break;
      if (used.has(product.id)) continue;
      used.add(product.id);
      into.push(product);
    }
    return into;
  };
  const newest = [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const featured = take(products.filter((p) => p.featured));
  const recommended = take(newest.filter((p) => p.recommended));
  const newArrivals = take(newest);
  take(newest, ROW, featured);
  take(newest, ROW, recommended);
  return { newArrivals, featured, recommended };
}

