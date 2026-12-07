"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { useCart } from "@/hooks/use-cart";

/** Immediate visual confirmation after Add to cart. */
export function AddedToast() {
  const last = useCart((s) => s.lastAdded);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!last || Date.now() - last.at > 2000) return;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 2600);
    return () => clearTimeout(t);
  }, [last]);
  if (!visible || !last) return null;
  return (
    <div role="status" className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-md animate-fade lg:bottom-6">
      <div className="flex items-center gap-3 rounded-2xl bg-charcoal px-4 py-3 text-ivory shadow-2xl">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-leaf"><Check className="size-4" /></span>
        <p className="min-w-0 flex-1 truncate text-sm"><span className="font-semibold">{last.name}</span> added</p>
        <Link href="/cart" className="shrink-0 text-sm font-semibold text-gold">View cart</Link>
      </div>
    </div>
  );
}
