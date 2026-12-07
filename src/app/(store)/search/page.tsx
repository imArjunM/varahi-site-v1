import type { Metadata } from "next";
import { SearchView } from "@/components/storefront/SearchView";
import { getCategories, getProducts } from "@/lib/data";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

export default async function SearchPage() {
  const [categories, popular] = await Promise.all([getCategories(), getProducts({ sort: "popular", limit: 6 })]);
  return <SearchView categories={categories} popular={popular.items} />;
}
