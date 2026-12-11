"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Grid2X2, List, Search, ShoppingBag } from "lucide-react";
import { ProductGrid } from "./ProductGrid";
import { formatMoney, pad2 } from "@/lib/data";
import { useCatalog } from "@/lib/catalog";
import { slugify } from "@/lib/slug";
import { useCart } from "@/lib/cart";

const sorts = {
  featured: "Featured",
  newest: "Newest first",
  name: "Name, A–Z",
  "price-asc": "Price, low to high",
  "price-desc": "Price, high to low",
} as const;
type Sort = keyof typeof sorts;

const ALL = "all";

export function ShopView({ initialCategory, initialQuery, initialSort = "" }: { initialCategory: string; initialQuery: string; initialSort?: string }) {
  const { products, categories } = useCatalog();
  // Categories come from lib/products.ts; ?category= accepts a name or slug (e.g. Wedding / fresh-flowers).
  const [category, setCategory] = useState(() => {
    const wanted = slugify(initialCategory);
    return categories.some((c) => c.slug === wanted) ? wanted : ALL;
  });
  const [query, setQuery] = useState(initialQuery);
  const [compact, setCompact] = useState(false);
  const [sort, setSort] = useState<Sort>(initialSort in sorts ? (initialSort as Sort) : "featured");
  const searchRef = useRef<HTMLInputElement>(null);
  const { itemCount, subtotal, ready } = useCart();

  const syncUrl = (nextCategory: string, nextQuery: string) => {
    const params = new URLSearchParams();
    if (nextCategory !== ALL) params.set("category", nextCategory);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    window.history.replaceState(null, "", params.size ? `/shop?${params}` : "/shop");
  };

  const chooseCategory = (item: string) => {
    setCategory(item);
    syncUrl(item, query);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((product) => (category === ALL || product.categorySlug === category) && `${product.name} ${product.type} ${product.category}`.toLowerCase().includes(q));
    if (sort === "newest") return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (sort === "name") return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, query, sort, products]);

  return (
    <div className="shop-page">
      <section className="shop-intro container-wide">
        <p className="kicker ornate">Temple vibe · A considered selection</p>
        <h1>
          Flowers for the
          <br />
          <em>moments that matter.</em>
        </h1>
        <p>Explore fresh flowers, handcrafted garlands, pooja essentials, and custom arrangements. Add what speaks to you, review your cart, and send your order to us on WhatsApp.</p>
      </section>

      <section className="shop-toolbar container-wide" aria-label="Filter the collection">
        <div className="shop-categories" role="tablist">
          {[{ slug: ALL, name: "All flowers" }, ...categories].map((item) => (
            <button key={item.slug} role="tab" aria-selected={item.slug === category} className={item.slug === category ? "active" : ""} onClick={() => chooseCategory(item.slug)}>
              {item.name}
            </button>
          ))}
        </div>
        <div className="shop-tools">
          <label className="shop-search">
            <Search size={15} />
            <input
              ref={searchRef}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                syncUrl(category, event.target.value);
              }}
              placeholder="Search flowers"
              aria-label="Search flowers"
            />
          </label>
          <button className={compact ? "view-button active" : "view-button"} onClick={() => setCompact(!compact)} aria-label={compact ? "Show portrait grid" : "Show compact grid"} aria-pressed={compact}>
            {compact ? <List size={16} /> : <Grid2X2 size={16} />}
          </button>
        </div>
      </section>

      <section className="shop-products container-wide">
        <div className="shop-result-row">
          <span>
            {pad2(filtered.length)} pieces{query.trim() ? ` matching “${query.trim()}”` : " in the collection"}
          </span>
          <label>
            Sort by
            <select value={sort} onChange={(event) => setSort(event.target.value as Sort)}>
              {Object.entries(sorts).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <ProductGrid
          className={`shop-grid ${compact ? "compact" : ""}`}
          products={filtered}
          as="h2"
          sizes={compact ? "(max-width: 900px) 50vw, 33vw" : "(max-width: 900px) 50vw, (max-width: 1180px) 33vw, 25vw"}
        />
        {filtered.length === 0 && (
          <div className="shop-empty">
            <p className="kicker">Nothing here yet</p>
            <h2>Try another search.</h2>
            <button
              className="text-link"
              onClick={() => {
                setQuery("");
                chooseCategory(ALL);
                syncUrl(ALL, "");
              }}
            >
              View all flowers <ArrowRight size={15} />
            </button>
          </div>
        )}
      </section>

      {ready && itemCount > 0 && (
        <div className="cart-bar">
          <div className="container-wide">
            <span>
              <ShoppingBag size={16} /> {itemCount} {itemCount === 1 ? "item" : "items"} · <strong>{formatMoney(subtotal)}</strong>
            </span>
            <Link className="button button-ivory" href="/cart">
              Review cart & checkout <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      )}

      <section className="shop-enquire-banner">
        <div className="temple-frieze" aria-hidden="true" />
        <div className="container-wide">
          <p className="kicker">Can’t find what you’re imagining?</p>
          <h2>
            Tell us the story.
            <br />
            <em>We’ll make the flowers.</em>
          </h2>
          <Link className="button button-ivory" href="/enquiry?type=Custom%20order">
            Start a custom enquiry <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
