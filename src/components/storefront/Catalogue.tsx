import Link from "next/link";
import { Suspense } from "react";
import { getCategories, getProducts, type ProductQuery } from "@/lib/data";
import { ProductGrid } from "@/components/product/ProductCard";
import { ShopFilters } from "./ShopFilters";

export type SearchParams = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

export async function Catalogue({ searchParams, category }: { searchParams: SearchParams; category?: string }) {
  const query: ProductQuery = {
    q: one(searchParams.q)?.slice(0, 60),
    category,
    sort: one(searchParams.sort) as ProductQuery["sort"],
    availability: one(searchParams.availability) as ProductQuery["availability"],
    occasion: one(searchParams.occasion),
    page: Number(one(searchParams.page)) || 1,
    limit: 24,
  };
  const [categories, result] = await Promise.all([getCategories(), getProducts(query)]);

  const pageHref = (p: number) => {
    const sp = new URLSearchParams(Object.entries(searchParams).flatMap(([k, v]) => (v ? [[k, String(one(v))]] : [])));
    sp.set("page", String(p));
    return `?${sp.toString()}`;
  };

  return (
    <div className="space-y-6">
      <Suspense>
        <ShopFilters categories={categories} activeCategory={category} total={result.total} />
      </Suspense>
      {result.items.length ? (
        <ProductGrid products={result.items} />
      ) : (
        <div className="rounded-2xl border border-dashed border-charcoal/20 p-12 text-center">
          <p className="font-serif text-xl font-bold">No designs match those filters</p>
          <p className="mt-2 text-sm text-charcoal/60">Try a different search, or ask us on WhatsApp — many designs are made to order.</p>
          <Link href="/shop" className="btn-outline mt-5">Clear filters</Link>
        </div>
      )}
      {result.pages > 1 && (
        <nav aria-label="Pagination" className="flex justify-center gap-2 pt-4">
          {Array.from({ length: result.pages }, (_, i) => i + 1).map((p) => (
            <Link key={p} href={pageHref(p)} aria-current={p === result.page ? "page" : undefined}
              className={`grid size-11 place-items-center rounded-full text-sm font-semibold ${p === result.page ? "bg-maroon text-ivory" : "bg-white hover:bg-cream"}`}>
              {p}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
