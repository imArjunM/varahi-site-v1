"use client";
import { Plus, Check } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { canEnquire, primaryImage } from "@/lib/format";
import type { ProductDTO } from "@/types";
import { cn } from "@/components/shared/cn";

export function toCartItem(p: ProductDTO) {
  return {
    productId: p.id, slug: p.slug, name: p.name, productCode: p.productCode, image: primaryImage(p.images),
    price: p.price, unit: p.unit, currency: p.currency, stockStatus: p.stockStatus,
  };
}

export function QuickAddButton({ product }: { product: ProductDTO }) {
  const add = useCart((s) => s.add);
  const [done, setDone] = useState(false);
  const ok = canEnquire(product.stockStatus);
  return (
    <button
      type="button"
      disabled={!ok}
      onClick={() => {
        add(toCartItem(product));
        setDone(true);
        setTimeout(() => setDone(false), 1200);
      }}
      aria-label={ok ? `Add ${product.name} to cart` : `${product.name} is out of stock`}
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full transition active:scale-90 disabled:bg-charcoal/10 disabled:text-charcoal/30",
        done ? "bg-leaf text-white" : "bg-maroon text-ivory hover:bg-maroon-dark"
      )}
    >
      {done ? <Check className="size-5" /> : <Plus className="size-5" />}
    </button>
  );
}
