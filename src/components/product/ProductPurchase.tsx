"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ShoppingBag, X } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { canEnquire, formatPrice } from "@/lib/format";
import { QtyStepper } from "./QtyStepper";
import { toCartItem } from "./AddToCartButton";
import type { ProductDTO } from "@/types";

export function ProductPurchase({ product }: { product: ProductDTO }) {
  const add = useCart((s) => s.add);
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [sheet, setSheet] = useState(false);
  const ok = canEnquire(product.stockStatus);
  const price = (n: number) => formatPrice(n, product.currency);

  useEffect(() => {
    document.body.style.overflow = sheet ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [sheet]);

  const addToCart = () => { add(toCartItem(product), qty); setSheet(false); };

  return (
    <>
      {/* Desktop / tablet */}
      <div className="hidden space-y-3 lg:block">
        <div className="flex items-center gap-3">
          <QtyStepper value={qty} onChange={setQty} />
          <button disabled={!ok} onClick={addToCart} className="btn-primary flex-1 text-base">
            <ShoppingBag className="size-5" /> {ok ? "Add to cart" : "Out of stock"}
          </button>
        </div>
        {ok && (
          <button onClick={() => { add(toCartItem(product), qty); router.push("/cart"); }} className="btn-outline w-full">
            Add &amp; review enquiry
          </button>
        )}
      </div>

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-charcoal/10 bg-ivory/95 backdrop-blur-md pb-safe lg:hidden">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="min-w-0">
            <p className="font-serif text-xl font-bold leading-none text-maroon">{price(product.price)}</p>
            <p className="mt-1 truncate text-[11px] text-charcoal/55">{product.unit}</p>
          </div>
          <button disabled={!ok} onClick={() => setSheet(true)} className="btn-primary ml-auto min-h-12 flex-1 text-base">
            <ShoppingBag className="size-5" /> {ok ? "Add to cart" : "Out of stock"}
          </button>
        </div>
      </div>

      {/* Bottom-sheet quantity selector */}
      {sheet && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Choose quantity">
          <button aria-label="Close" className="absolute inset-0 bg-charcoal/40 animate-fade" onClick={() => setSheet(false)} />
          <div className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-ivory p-5 pb-safe shadow-2xl animate-slide-up">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-charcoal/20" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-charcoal/45">{product.productCode}</p>
                <h2 className="mt-1 text-lg font-bold leading-snug">{product.name}</h2>
                <p className="text-sm text-charcoal/60">{price(product.price)} {product.unit}</p>
              </div>
              <button onClick={() => setSheet(false)} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full bg-cream"><X className="size-5" /></button>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-sm font-semibold">Quantity</span>
              <QtyStepper value={qty} onChange={setQty} />
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-charcoal/10 pt-4 text-sm">
              <span className="text-charcoal/60">Estimated subtotal</span>
              <span className="font-serif text-xl font-bold text-maroon">{price(product.price * qty)}</span>
            </div>
            <button onClick={addToCart} className="btn-primary mt-5 mb-3 min-h-13 w-full text-base">Add {qty} to cart</button>
          </div>
        </div>
      )}
    </>
  );
}
