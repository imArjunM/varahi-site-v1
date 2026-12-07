"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import type { CategoryDTO } from "@/types";

export function ProductFilters({ categories }: { categories: CategoryDTO[] }) {
  const router = useRouter();
  const path = usePathname();
  const params = useSearchParams();
  const set = (k: string, v: string) => {
    const n = new URLSearchParams(params.toString());
    if (v) n.set(k, v); else n.delete(k);
    n.delete("page");
    router.replace(`${path}?${n}`);
  };
  return (
    <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_auto_auto_auto_auto]">
      <form onSubmit={(e) => { e.preventDefault(); set("q", String(new FormData(e.currentTarget).get("q") ?? "").trim()); }} className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-charcoal/40" />
        <input name="q" defaultValue={params.get("q") ?? ""} placeholder="Search name or code" className="field pl-9" />
      </form>
      <select className="field" value={params.get("category") ?? ""} onChange={(e) => set("category", e.target.value)} aria-label="Category">
        <option value="">All categories</option>
        {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      <select className="field" value={params.get("stock") ?? ""} onChange={(e) => set("stock", e.target.value)} aria-label="Availability">
        <option value="">All availability</option>
        <option value="in_stock">In stock</option>
        <option value="low_stock">Low stock</option>
        <option value="out_of_stock">Out of stock</option>
        <option value="made_to_order">Made to order</option>
      </select>
      <select className="field" value={params.get("status") ?? ""} onChange={(e) => set("status", e.target.value)} aria-label="Status">
        <option value="">Published &amp; draft</option>
        <option value="active">Published</option>
        <option value="draft">Draft</option>
      </select>
      <select className="field" value={params.get("sort") ?? ""} onChange={(e) => set("sort", e.target.value)} aria-label="Sort">
        <option value="">Recently updated</option>
        <option value="price-asc">Price: low → high</option>
        <option value="price-desc">Price: high → low</option>
        <option value="name">Name</option>
      </select>
    </div>
  );
}
