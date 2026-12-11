import type { Metadata } from "next";
import { ShopView } from "@/components/ShopView";

export const metadata: Metadata = {
  title: "Shop",
  description: "Fresh flowers, handcrafted garlands, pooja essentials and custom arrangements from Varahi Flowers.",
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ category?: string; q?: string; sort?: string }> }) {
  const { category = "", q = "", sort = "" } = await searchParams;
  // Remount when the URL changes (e.g. header search or category links).
  return <ShopView key={`${category}|${q}|${sort}`} initialCategory={category} initialQuery={q} initialSort={sort} />;
}
