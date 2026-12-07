import "server-only";
import { cache } from "react";
import { DEFAULT_SETTINGS, SEED_CATEGORIES, SEED_PRODUCTS } from "@/data/mock-data";
import type { CategoryDTO, ProductDTO, SettingsDTO, StockStatus } from "@/types";

/** Demo data layer: everything is read from src/data/mock-data.ts. */

export const getSettings = cache(async (): Promise<SettingsDTO> => DEFAULT_SETTINGS);

export const getCategories = cache(async (includeInactive = false): Promise<CategoryDTO[]> =>
  SEED_CATEGORIES.filter((c) => includeInactive || c.isActive).sort((a, b) => a.sortOrder - b.sortOrder)
);

export const getCategoryBySlug = cache(async (slug: string) => (await getCategories()).find((c) => c.slug === slug) ?? null);

export type ProductQuery = {
  q?: string;
  category?: string; // slug
  availability?: StockStatus | "available";
  sort?: "popular" | "price-asc" | "price-desc" | "newest";
  featured?: boolean;
  occasion?: string;
  page?: number;
  limit?: number;
};

export async function getProducts(query: ProductQuery = {}): Promise<{ items: ProductDTO[]; total: number; page: number; pages: number }> {
  const page = Math.max(1, query.page ?? 1);
  const limit = Math.min(60, query.limit ?? 24);
  const cat = query.category ? SEED_CATEGORIES.find((c) => c.slug === query.category) : undefined;

  let items = SEED_PRODUCTS.filter((p) => p.isActive);
  if (query.category) items = items.filter((p) => p.categoryId === cat?.id);
  if (query.featured) items = items.filter((p) => p.isFeatured);
  if (query.occasion) items = items.filter((p) => p.occasions.includes(query.occasion!));
  if (query.availability === "available") items = items.filter((p) => p.stockStatus !== "out_of_stock");
  else if (query.availability) items = items.filter((p) => p.stockStatus === query.availability);
  if (query.q) {
    const q = query.q.toLowerCase();
    items = items.filter((p) => p.name.toLowerCase().includes(q) || p.productCode.toLowerCase().includes(q));
  }
  const s = query.sort;
  items = [...items].sort((a, b) =>
    s === "price-asc" ? a.price - b.price : s === "price-desc" ? b.price - a.price : s === "newest" ? b.productCode.localeCompare(a.productCode) : b.popularity - a.popularity
  );
  const total = items.length;
  return { items: items.slice((page - 1) * limit, page * limit), total, page, pages: Math.max(1, Math.ceil(total / limit)) };
}

export const getProductBySlug = cache(async (slug: string): Promise<ProductDTO | null> => SEED_PRODUCTS.find((p) => p.slug === slug && p.isActive) ?? null);

export async function getRelated(product: ProductDTO, limit = 4) {
  const { items } = await getProducts({ category: product.categorySlug, limit: limit + 1 });
  return items.filter((p) => p.id !== product.id).slice(0, limit);
}

export async function getAllProductSlugs() {
  return SEED_PRODUCTS.filter((p) => p.isActive).map((p) => ({ slug: p.slug, updatedAt: undefined as Date | undefined }));
}

export async function getProductsByIds(ids: string[]): Promise<ProductDTO[]> {
  return SEED_PRODUCTS.filter((p) => ids.includes(p.id) && p.isActive);
}
