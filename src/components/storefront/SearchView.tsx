"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Loader2, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { ProductGrid } from "@/components/product/ProductCard";
import type { CategoryDTO, ProductDTO } from "@/types";

/** Full-screen, app-style search with instant results. */
export function SearchView({ categories, popular }: { categories: CategoryDTO[]; popular: ProductDTO[] }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [results, setResults] = useState<ProductDTO[] | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => input.current?.focus(), []);
  useEffect(() => {
    const term = q.trim();
    if (term.length < 2) { setResults(null); return; }
    setLoading(true);
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const r = await fetch(`/api/products?q=${encodeURIComponent(term)}&limit=24`, { signal: ctrl.signal });
        setResults((await r.json()).items ?? []);
      } catch { /* aborted */ } finally { setLoading(false); }
    }, 220);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [q]);

  return (
    <div className="container-x min-h-[70vh] py-4 sm:py-8">
      <div className="sticky top-16 z-30 -mx-4 bg-ivory px-4 py-2 lg:top-20">
        <div className="flex items-center gap-2">
          <button onClick={() => router.back()} aria-label="Back" className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-cream lg:hidden"><ArrowLeft className="size-5" /></button>
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-charcoal/40" />
            <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} type="search" enterKeyHint="search"
              placeholder="Search garlands, flowers or code…" aria-label="Search products"
              className="field min-h-12 rounded-full pl-12 pr-12 text-base" />
            {loading ? <Loader2 className="absolute right-4 top-1/2 size-5 -translate-y-1/2 animate-spin text-charcoal/40" />
              : q && <button onClick={() => setQ("")} aria-label="Clear" className="absolute right-1 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full"><X className="size-4" /></button>}
          </div>
        </div>
      </div>

      {results === null ? (
        <div className="mt-6 space-y-8">
          <div>
            <h2 className="mb-3 font-sans text-xs font-semibold uppercase tracking-widest text-charcoal/50">Browse categories</h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => <Link key={c.id} href={`/categories/${c.slug}`} className="inline-flex min-h-10 items-center rounded-full border border-charcoal/15 bg-white px-4 text-sm hover:border-maroon">{c.name}</Link>)}
            </div>
          </div>
          <div>
            <h2 className="mb-3 font-sans text-xs font-semibold uppercase tracking-widest text-charcoal/50">Popular right now</h2>
            <ProductGrid products={popular} />
          </div>
        </div>
      ) : results.length ? (
        <div className="mt-6"><p className="mb-3 text-sm text-charcoal/60">{results.length} results for “{q.trim()}”</p><ProductGrid products={results} /></div>
      ) : (
        <p className="mt-16 text-center text-charcoal/60">No designs found for “{q.trim()}”. Try a flower name like jasmine or rose.</p>
      )}
    </div>
  );
}
