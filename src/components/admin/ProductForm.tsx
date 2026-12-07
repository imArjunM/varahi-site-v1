"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ExternalLink, Loader2 } from "lucide-react";
import { createProduct, updateProduct } from "@/actions/products";
import { ImageManager } from "./ImageManager";
import { Card } from "./ui";
import { STOCK_LABEL, slugify } from "@/lib/format";
import type { ProductInput } from "@/lib/validations";
import type { CategoryDTO, ProductDTO, StockStatus } from "@/types";
import { cn } from "@/components/shared/cn";

const OCCASIONS = [["wedding", "Wedding"], ["temple", "Temple"], ["festival", "Festivals"], ["daily-pooja", "Daily pooja"]];
const UNITS = ["per garland", "per pair", "per strand", "per ft", "per string", "per box", "per kg", "per dozen"];

export function ProductForm({ product, categories, currency }: { product?: ProductDTO; categories: CategoryDTO[]; currency: string }) {
  const router = useRouter();
  const [v, setV] = useState<ProductInput>({
    name: product?.name ?? "",
    slug: product?.slug ?? "",
    productCode: product?.productCode ?? "",
    categoryId: product?.categoryId ?? categories[0]?.id ?? "",
    description: product?.description ?? "",
    composition: product?.composition ?? "",
    size: product?.size ?? "",
    price: product?.price ?? 0,
    unit: product?.unit ?? "per garland",
    stockStatus: product?.stockStatus ?? "made_to_order",
    isFeatured: product?.isFeatured ?? false,
    isActive: product?.isActive ?? true,
    occasions: product?.occasions ?? [],
    images: product?.images ?? [],
    seoTitle: product?.seo?.title ?? "",
    seoDescription: product?.seo?.description ?? "",
  });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const set = <K extends keyof ProductInput>(k: K, val: ProductInput[K]) => setV((s) => ({ ...s, [k]: val }));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    const r = product ? await updateProduct(product.id, v) : await createProduct(v);
    setSaving(false);
    if (!r.ok) { setMsg({ ok: false, text: r.error }); return; }
    setMsg({ ok: true, text: product ? "Saved (demo — not stored)" : "Product created (demo — not stored)" });
    if (!product) setTimeout(() => router.push("/admin/products"), 1200);
  }

  return (
    <form onSubmit={save} className="pb-24 lg:pb-0">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Link href="/admin/products" aria-label="Back" className="grid size-10 place-items-center rounded-full hover:bg-white"><ArrowLeft className="size-5" /></Link>
          <h1 className="text-2xl font-bold">{product ? "Edit product" : "New product"}</h1>
        </div>
        {product && <Link href={`/product/${product.slug}`} target="_blank" className="inline-flex items-center gap-1 text-sm font-semibold text-maroon">View in shop <ExternalLink className="size-3.5" /></Link>}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <Card className="p-5">
            <h2 className="mb-4 font-sans text-sm font-bold uppercase tracking-wider text-charcoal/60">Photos</h2>
            <ImageManager images={v.images} onChange={(imgs) => set("images", imgs)} />
          </Card>

          <Card className="space-y-4 p-5">
            <label className="block"><span className="label">Product name *</span><input required className="field" value={v.name} onChange={(e) => set("name", e.target.value)} /></label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block"><span className="label">Product code *</span><input required className="field uppercase" placeholder="VF-001" value={v.productCode} onChange={(e) => set("productCode", e.target.value)} /></label>
              <label className="block"><span className="label">Category *</span>
                <select className="field" value={v.categoryId} onChange={(e) => set("categoryId", e.target.value)}>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
              </label>
            </div>
            <label className="block"><span className="label">Short description</span><textarea className="field min-h-24" value={v.description} onChange={(e) => set("description", e.target.value)} /></label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block"><span className="label">Flowers used</span><input className="field" placeholder="Jasmine, red rose" value={v.composition} onChange={(e) => set("composition", e.target.value)} /></label>
              <label className="block"><span className="label">Size / length</span><input className="field" placeholder="About 5 ft" value={v.size} onChange={(e) => set("size", e.target.value)} /></label>
            </div>
            <fieldset>
              <legend className="label">Occasions</legend>
              <div className="flex flex-wrap gap-2">
                {OCCASIONS.map(([k, l]) => {
                  const on = v.occasions.includes(k);
                  return <button type="button" key={k} onClick={() => set("occasions", on ? v.occasions.filter((x) => x !== k) : [...v.occasions, k])} className={cn("min-h-10 rounded-full border px-4 text-sm", on ? "border-maroon bg-maroon text-ivory" : "border-charcoal/15")}>{l}</button>;
                })}
              </div>
            </fieldset>
          </Card>

          <Card className="space-y-4 p-5">
            <h2 className="font-sans text-sm font-bold uppercase tracking-wider text-charcoal/60">Search engine listing</h2>
            <label className="block"><span className="label">URL slug</span><div className="flex items-center gap-1 text-sm text-charcoal/50">/product/<input className="field" placeholder={slugify(v.name)} value={v.slug} onChange={(e) => set("slug", e.target.value)} /></div></label>
            <label className="block"><span className="label">SEO title <span className="normal-case">({(v.seoTitle ?? "").length}/70)</span></span><input maxLength={70} className="field" placeholder={v.name} value={v.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} /></label>
            <label className="block"><span className="label">SEO description <span className="normal-case">({(v.seoDescription ?? "").length}/170)</span></span><textarea maxLength={170} className="field" placeholder={v.description.slice(0, 160)} value={v.seoDescription} onChange={(e) => set("seoDescription", e.target.value)} /></label>
          </Card>
        </div>

        <div className="space-y-6 lg:sticky lg:top-6 lg:self-start">
          <Card className="space-y-4 p-5">
            <label className="block"><span className="label">Price ({currency}) *</span><input required inputMode="decimal" className="field text-2xl font-bold" value={v.price} onChange={(e) => set("price", (e.target.value.replace(/[^\d.]/g, "") as unknown as number))} /></label>
            <label className="block"><span className="label">Pricing unit *</span>
              <input list="units" className="field" value={v.unit} onChange={(e) => set("unit", e.target.value)} />
              <datalist id="units">{UNITS.map((u) => <option key={u} value={u} />)}</datalist>
            </label>
          </Card>
          <Card className="space-y-3 p-5">
            <span className="label">Availability</span>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(STOCK_LABEL) as StockStatus[]).map((s) => (
                <button type="button" key={s} onClick={() => set("stockStatus", s)} className={cn("min-h-11 rounded-xl border text-sm font-medium", v.stockStatus === s ? "border-maroon bg-maroon/5 text-maroon" : "border-charcoal/15")}>{STOCK_LABEL[s]}</button>
              ))}
            </div>
            <label className="flex min-h-11 items-center justify-between gap-3 border-t border-charcoal/8 pt-3 text-sm font-medium">Published in shop<input type="checkbox" checked={v.isActive} onChange={(e) => set("isActive", e.target.checked)} className="size-5 accent-maroon" /></label>
            <label className="flex min-h-11 items-center justify-between gap-3 text-sm font-medium">Featured on homepage<input type="checkbox" checked={v.isFeatured} onChange={(e) => set("isFeatured", e.target.checked)} className="size-5 accent-maroon" /></label>
          </Card>
          <div className="fixed inset-x-0 bottom-16 z-20 border-t border-charcoal/10 bg-white p-3 pb-safe lg:static lg:border-0 lg:bg-transparent lg:p-0">
            {msg && <p role="status" className={cn("mb-2 text-center text-sm font-medium", msg.ok ? "text-leaf" : "text-maroon")}>{msg.text}</p>}
            <button disabled={saving} className="btn-primary w-full">{saving && <Loader2 className="size-4 animate-spin" />} {product ? "Save changes" : "Create product"}</button>
          </div>
        </div>
      </div>
    </form>
  );
}
