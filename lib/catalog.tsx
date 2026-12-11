"use client";

import { createContext, useContext } from "react";
import type { CategorySummary, Product } from "./data";
import { ALL_CATEGORIES, ALL_PRODUCTS, buildShelves } from "./catalog-data";

type CatalogValue = {
  products: Product[];
  categories: CategorySummary[];
  byId: (id: string) => Product | undefined;
  bySlug: (slug: string) => Product | undefined;
  /** Homepage rows — never repeat a product across rows. */
  shelves: { newArrivals: Product[]; featured: Product[]; recommended: Product[] };
};

const ids = new Map(ALL_PRODUCTS.map((p) => [p.id, p]));
const VALUE: CatalogValue = {
  products: ALL_PRODUCTS,
  categories: ALL_CATEGORIES,
  byId: (id) => ids.get(id),
  bySlug: (slug) => ids.get(slug),
  shelves: buildShelves(ALL_PRODUCTS),
};

const CatalogContext = createContext<CatalogValue>(VALUE);

/** Makes the catalogue available to client components. */
export function CatalogProvider({ children }: { children: React.ReactNode }) {
  return <CatalogContext.Provider value={VALUE}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  return useContext(CatalogContext);
}
