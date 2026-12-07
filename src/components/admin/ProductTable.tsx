"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useTransition } from "react";
import { Copy, Flower2, MoreHorizontal, Pencil, Trash2, Percent } from "lucide-react";
import { deleteProduct, duplicateProduct, setActive, updateStock } from "@/actions/products";
import { InlinePrice } from "./InlinePrice";
import { BulkPriceDialog } from "./BulkPriceDialog";
import { primaryImage, STOCK_LABEL, STOCK_TONE } from "@/lib/format";
import type { CategoryDTO, ProductDTO, StockStatus } from "@/types";
import { cn } from "@/components/shared/cn";

const STOCK: StockStatus[] = ["in_stock", "low_stock", "out_of_stock", "made_to_order"];

export function ProductTable({ products: initial, categories, currency, locale }: { products: ProductDTO[]; categories: CategoryDTO[]; currency: string; locale: string }) {
  // Demo: rows live in local state so edits, duplicates and deletes show immediately (reset on reload).
  const [products, setProducts] = useState(initial);
  const [notice, setNotice] = useState<string | null>(null);
  const showNotice = (m: string) => { setNotice(m); setTimeout(() => setNotice(null), 3000); };
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [error, setError] = useState<string | null>(null);
  const [bulk, setBulk] = useState(false);
  const catName = (id: string) => categories.find((c) => c.id === id)?.name ?? "—";
  const toggle = (id: string) => setSelected((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const allOn = products.length > 0 && selected.size === products.length;
  const showError = (m: string) => { setError(m); setTimeout(() => setError(null), 5000); };

  if (!products.length) return <div className="rounded-2xl border border-dashed border-charcoal/20 bg-white p-12 text-center text-sm text-charcoal/60">No products match these filters.</div>;

  return (
    <>
      {notice && <div role="status" className="fixed inset-x-4 bottom-20 z-50 mx-auto max-w-md rounded-xl bg-charcoal px-4 py-3 text-sm text-ivory shadow-xl lg:bottom-6">{notice}</div>}
      {error && <div role="alert" className="fixed inset-x-4 top-4 z-50 mx-auto max-w-md rounded-xl bg-maroon px-4 py-3 text-sm text-ivory shadow-xl">{error}</div>}

      {selected.size > 0 && (
        <div className="sticky top-14 z-20 mb-3 flex items-center justify-between rounded-xl bg-charcoal px-4 py-2.5 text-sm text-ivory lg:top-2">
          <span>{selected.size} selected</span>
          <div className="flex gap-2">
            <button onClick={() => setBulk(true)} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-gold px-4 font-semibold text-charcoal"><Percent className="size-4" /> Update prices</button>
            <button onClick={() => setSelected(new Set())} className="min-h-9 rounded-full px-3 text-ivory/70">Clear</button>
          </div>
        </div>
      )}

      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-2xl border border-charcoal/8 bg-white md:block">
        <table className="w-full text-sm">
          <thead className="bg-cream/50 text-left text-xs uppercase tracking-wider text-charcoal/55">
            <tr>
              <th className="w-10 p-3"><input type="checkbox" aria-label="Select all" checked={allOn} onChange={() => setSelected(allOn ? new Set() : new Set(products.map((p) => p.id)))} className="size-4 accent-maroon" /></th>
              <th className="p-3">Product</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Status</th>
              <th className="w-12 p-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-charcoal/8">
            {products.map((p) => (
              <tr key={p.id} className={cn("hover:bg-cream/30", selected.has(p.id) && "bg-gold/5")}>
                <td className="p-3"><input type="checkbox" aria-label={`Select ${p.name}`} checked={selected.has(p.id)} onChange={() => toggle(p.id)} className="size-4 accent-maroon" /></td>
                <td className="p-3">
                  <Link href={`/admin/products/${p.id}`} className="flex items-center gap-3">
                    <Thumb product={p} />
                    <span className="min-w-0"><span className="block truncate font-semibold hover:text-maroon">{p.name}</span><span className="text-xs text-charcoal/50">{p.productCode}</span></span>
                  </Link>
                </td>
                <td className="p-3 text-charcoal/70">{catName(p.categoryId)}</td>
                <td className="p-3"><InlinePrice id={p.id} price={p.price} currency={currency} locale={locale} onError={showError} /><span className="block pl-2 text-[11px] text-charcoal/45">{p.unit}</span></td>
                <td className="p-3"><StockSelect id={p.id} value={p.stockStatus} onError={showError} /></td>
                <td className="p-3"><ActiveToggle id={p.id} value={p.isActive} onError={showError} /></td>
                <td className="p-3"><RowMenu product={p} onError={showError} onDuplicate={(copy) => { setProducts((rows) => { const i = rows.findIndex((r) => r.id === p.id); const next = [...rows]; next.splice(i + 1, 0, copy); return next; }); showNotice(`Duplicated as draft: ${copy.name}`); }} onDelete={() => { setProducts((rows) => rows.filter((r) => r.id !== p.id)); showNotice(`Deleted ${p.name}`); }} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="space-y-3 md:hidden">
        {products.map((p) => (
          <li key={p.id} className="rounded-2xl border border-charcoal/8 bg-white p-3">
            <div className="flex gap-3">
              <input type="checkbox" aria-label={`Select ${p.name}`} checked={selected.has(p.id)} onChange={() => toggle(p.id)} className="mt-1 size-5 accent-maroon" />
              <Link href={`/admin/products/${p.id}`}><Thumb product={p} size="lg" /></Link>
              <div className="min-w-0 flex-1">
                <Link href={`/admin/products/${p.id}`} className="block truncate font-semibold">{p.name}</Link>
                <p className="text-xs text-charcoal/50">{p.productCode} · {catName(p.categoryId)}</p>
                <div className="mt-1 -ml-2"><InlinePrice id={p.id} price={p.price} currency={currency} locale={locale} onError={showError} /></div>
              </div>
              <RowMenu product={p} onError={showError} onDuplicate={(copy) => { setProducts((rows) => { const i = rows.findIndex((r) => r.id === p.id); const next = [...rows]; next.splice(i + 1, 0, copy); return next; }); showNotice(`Duplicated as draft: ${copy.name}`); }} onDelete={() => { setProducts((rows) => rows.filter((r) => r.id !== p.id)); showNotice(`Deleted ${p.name}`); }} />
            </div>
            <div className="mt-3 flex items-center justify-between gap-2 border-t border-charcoal/8 pt-3">
              <StockSelect id={p.id} value={p.stockStatus} onError={showError} />
              <ActiveToggle id={p.id} value={p.isActive} onError={showError} />
            </div>
          </li>
        ))}
      </ul>

      {bulk && <BulkPriceDialog products={products.filter((p) => selected.has(p.id))} currency={currency} locale={locale}
        onApply={(prices) => { setProducts((rows) => rows.map((r) => (prices[r.id] !== undefined ? { ...r, price: prices[r.id] } : r))); showNotice(`Updated ${Object.keys(prices).length} prices`); }}
        onClose={(done) => { setBulk(false); if (done) setSelected(new Set()); }} />}
    </>
  );
}

function Thumb({ product, size = "md" }: { product: ProductDTO; size?: "md" | "lg" }) {
  const src = primaryImage(product.images);
  const cls = size === "lg" ? "size-16" : "size-11";
  return (
    <span className={cn("relative grid shrink-0 place-items-center overflow-hidden rounded-lg bg-cream", cls)}>
      {src ? <Image src={src} alt="" fill sizes="64px" className="object-cover" /> : <Flower2 className="size-5 text-maroon/30" />}
    </span>
  );
}

/** One-click availability change. */
function StockSelect({ id, value, onError }: { id: string; value: StockStatus; onError: (m: string) => void }) {
  const [v, setV] = useState(value);
  return (
    <select
      aria-label="Stock status"
      value={v}
      onChange={async (e) => {
        const next = e.target.value as StockStatus, prev = v;
        setV(next);
        const r = await updateStock(id, next);
        if (!r.ok) { setV(prev); onError(r.error); }
      }}
      className={cn("min-h-9 cursor-pointer appearance-none rounded-full border-0 px-3 text-xs font-semibold", STOCK_TONE[v])}
    >
      {STOCK.map((s) => <option key={s} value={s}>{STOCK_LABEL[s]}</option>)}
    </select>
  );
}

function ActiveToggle({ id, value, onError }: { id: string; value: boolean; onError: (m: string) => void }) {
  const [on, setOn] = useState(value);
  return (
    <button
      role="switch"
      aria-checked={on}
      onClick={async () => { setOn(!on); const r = await setActive(id, !on); if (!r.ok) { setOn(on); onError(r.error); } }}
      className="inline-flex min-h-9 items-center gap-2 text-xs font-semibold"
    >
      <span className={cn("relative h-5 w-9 rounded-full transition", on ? "bg-leaf" : "bg-charcoal/20")}>
        <span className={cn("absolute top-0.5 size-4 rounded-full bg-white shadow transition-all", on ? "left-[18px]" : "left-0.5")} />
      </span>
      {on ? "Published" : "Draft"}
    </button>
  );
}

function RowMenu({ product, onError, onDuplicate, onDelete }: { product: ProductDTO; onError: (m: string) => void; onDuplicate: (p: ProductDTO) => void; onDelete: () => void }) {
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} aria-label="More actions" aria-expanded={open} className="grid size-10 place-items-center rounded-full hover:bg-cream"><MoreHorizontal className="size-5" /></button>
      {open && (
        <>
          <button aria-hidden tabIndex={-1} className="fixed inset-0 z-10 cursor-default" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-20 mt-1 w-44 overflow-hidden rounded-xl border border-charcoal/10 bg-white py-1 shadow-xl">
            <Link href={`/admin/products/${product.id}`} className="flex min-h-10 items-center gap-2 px-3 text-sm hover:bg-cream"><Pencil className="size-4" /> Edit</Link>
            <button disabled={pending} onClick={() => start(async () => {
              const r = await duplicateProduct(product.id);
              setOpen(false);
              if (!r.ok) onError(r.error);
              else onDuplicate({ ...product, id: `${product.id}-copy-${Date.now()}`, name: `${product.name} (copy)`, productCode: `${product.productCode}-COPY`, images: [], isActive: false });
            })} className="flex min-h-10 w-full items-center gap-2 px-3 text-sm hover:bg-cream"><Copy className="size-4" /> Duplicate</button>
            <button disabled={pending} onClick={() => start(async () => {
              if (!confirm(`Delete "${product.name}"? This also removes its images.`)) return;
              const r = await deleteProduct(product.id);
              setOpen(false);
              if (!r.ok) onError(r.error); else onDelete();
            })} className="flex min-h-10 w-full items-center gap-2 px-3 text-sm text-maroon hover:bg-maroon/5"><Trash2 className="size-4" /> Delete</button>
          </div>
        </>
      )}
    </div>
  );
}
