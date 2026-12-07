"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import type { CategoryDTO } from "@/types";
import { cn } from "@/components/shared/cn";

export function ShopFilters({ categories, activeCategory, total }: { categories: CategoryDTO[]; activeCategory?: string; total: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, start] = useTransition();

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value); else next.delete(key);
    next.delete("page");
    start(() => router.replace(`${pathname}?${next.toString()}`, { scroll: false }));
  };

  const qs = (() => {
    const p = new URLSearchParams(params.toString());
    p.delete("page");
    const s = p.toString();
    return s ? `?${s}` : "";
  })();

  return (
    <div className={cn("space-y-4 transition-opacity", pending && "opacity-60")}>
      {/* Category chips */}
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 no-scrollbar sm:mx-0 sm:flex-wrap sm:px-0">
        <Chip href={`/shop${qs}`} active={!activeCategory}>All</Chip>
        {categories.map((c) => (
          <Chip key={c.id} href={`/categories/${c.slug}${qs}`} active={activeCategory === c.slug}>{c.name}</Chip>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <form
          className="relative flex-1"
          onSubmit={(e) => {
            e.preventDefault();
            update("q", String(new FormData(e.currentTarget).get("q") ?? "").trim());
          }}
        >
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-charcoal/40" />
          <input name="q" defaultValue={params.get("q") ?? ""} placeholder="Search by name or code (e.g. VF-001)" className="field pl-10" aria-label="Search products" />
        </form>
        <div className="flex gap-2">
          <label className="relative flex-1 sm:flex-none">
            <span className="sr-only">Availability</span>
            <select className="field appearance-none pr-8" value={params.get("availability") ?? ""} onChange={(e) => update("availability", e.target.value)}>
              <option value="">All availability</option>
              <option value="available">Available to enquire</option>
              <option value="in_stock">In stock</option>
              <option value="made_to_order">Made to order</option>
              <option value="low_stock">Low stock</option>
            </select>
          </label>
          <label className="relative flex-1 sm:flex-none">
            <span className="sr-only">Sort</span>
            <select className="field appearance-none pr-8" value={params.get("sort") ?? "popular"} onChange={(e) => update("sort", e.target.value === "popular" ? "" : e.target.value)}>
              <option value="popular">Most popular</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="newest">Newest</option>
            </select>
          </label>
        </div>
      </div>
      <p className="flex items-center gap-2 text-xs text-charcoal/55"><SlidersHorizontal className="size-3.5" /> {total} {total === 1 ? "design" : "designs"}</p>
    </div>
  );
}

function Chip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      className={cn(
        "inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-sm font-medium transition",
        active ? "border-maroon bg-maroon text-ivory" : "border-charcoal/15 bg-white text-charcoal/75 hover:border-maroon/50"
      )}
    >
      {children}
    </Link>
  );
}
