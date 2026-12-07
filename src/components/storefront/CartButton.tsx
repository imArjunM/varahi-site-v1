"use client";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCartCount } from "@/hooks/use-cart";

export function CartButton() {
  const count = useCartCount();
  return (
    <Link href="/cart" aria-label={`Cart, ${count} items`} className="relative grid size-11 place-items-center rounded-full hover:bg-cream">
      <ShoppingBag className="size-5" />
      {count > 0 && (
        <span key={count} className="absolute right-0.5 top-0.5 grid min-w-5 place-items-center rounded-full bg-maroon px-1 text-[10px] font-bold text-ivory animate-pop">
          {count}
        </span>
      )}
    </Link>
  );
}
