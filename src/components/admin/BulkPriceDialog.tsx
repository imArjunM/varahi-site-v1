"use client";
import { useState } from "react";
import { Loader2, X } from "lucide-react";
import { bulkUpdatePrices } from "@/actions/products";
import { formatPrice } from "@/lib/format";
import type { ProductDTO } from "@/types";
import { cn } from "@/components/shared/cn";

type Mode = "percent" | "amount" | "set";

export function BulkPriceDialog({ products, currency, locale, onClose, onApply }: { products: ProductDTO[]; currency: string; locale: string; onClose: (done: boolean) => void; onApply: (prices: Record<string, number>) => void }) {
  const [mode, setMode] = useState<Mode>("percent");
  const [value, setValue] = useState("10");
  const [round, setRound] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const n = parseFloat(value);
  const valid = Number.isFinite(n) && (mode !== "set" || n >= 0);
  const f = (x: number) => formatPrice(x, currency, locale);
  const next = (p: number) => {
    let x = mode === "percent" ? p * (1 + n / 100) : mode === "amount" ? p + n : n;
    x = Math.max(0, round ? Math.round(x) : Math.round(x * 100) / 100);
    return x;
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-end sm:place-items-center" role="dialog" aria-modal="true" aria-label="Bulk price update">
      <button aria-label="Close" className="absolute inset-0 bg-charcoal/40" onClick={() => onClose(false)} />
      <div className="relative flex max-h-[90dvh] w-full max-w-lg flex-col rounded-t-3xl bg-white sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-charcoal/8 p-5">
          <h2 className="text-xl font-bold">Update {products.length} prices</h2>
          <button onClick={() => onClose(false)} aria-label="Close" className="grid size-10 place-items-center rounded-full hover:bg-cream"><X className="size-5" /></button>
        </div>
        <div className="space-y-4 p-5">
          <div className="grid grid-cols-3 gap-1 rounded-full bg-cream p-1 text-sm font-semibold">
            {([["percent", "By %"], ["amount", "By amount"], ["set", "Set to"]] as [Mode, string][]).map(([m, l]) => (
              <button key={m} onClick={() => setMode(m)} className={cn("min-h-10 rounded-full", mode === m && "bg-white shadow")}>{l}</button>
            ))}
          </div>
          <label className="block">
            <span className="label">{mode === "percent" ? "Change by % (use − to decrease)" : mode === "amount" ? `Change by ${currency} (use − to decrease)` : `New price (${currency})`}</span>
            <input inputMode="decimal" value={value} onChange={(e) => setValue(e.target.value)} className="field text-lg font-semibold" />
          </label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={round} onChange={(e) => setRound(e.target.checked)} className="size-4 accent-maroon" /> Round to whole numbers</label>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto border-y border-charcoal/8 px-5">
          <p className="sticky top-0 bg-white py-2 text-xs font-semibold uppercase tracking-wider text-charcoal/50">Preview</p>
          <ul className="divide-y divide-charcoal/8 pb-2 text-sm">
            {products.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 py-2">
                <span className="min-w-0 truncate">{p.name}</span>
                <span className="shrink-0 tabular-nums"><span className="text-charcoal/45 line-through">{f(p.price)}</span> → <span className="font-semibold">{valid ? f(next(p.price)) : "—"}</span></span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-2 p-5 pb-safe">
          {error && <p role="alert" className="text-sm text-maroon">{error}</p>}
          <button disabled={!valid || saving} className="btn-primary w-full" onClick={async () => {
            setSaving(true);
            const r = await bulkUpdatePrices({ ids: products.map((p) => p.id), mode, value: n, round });
            setSaving(false);
            if (!r.ok) { setError(r.error); return; }
            onApply(Object.fromEntries(products.map((p) => [p.id, next(p.price)])));
            onClose(true);
          }}>{saving && <Loader2 className="size-4 animate-spin" />} Confirm &amp; save</button>
        </div>
      </div>
    </div>
  );
}
