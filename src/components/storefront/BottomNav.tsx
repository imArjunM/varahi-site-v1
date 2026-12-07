"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, Search, ShoppingBag } from "lucide-react";
import { useCartCount } from "@/hooks/use-cart";
import { cn } from "@/components/shared/cn";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/shop", label: "Shop", icon: LayoutGrid },
  { href: "/search", label: "Search", icon: Search },
  { href: "/cart", label: "Cart", icon: ShoppingBag },
];

export function BottomNav() {
  const path = usePathname();
  const count = useCartCount();
  // Product pages show their own sticky Add to Cart bar instead.
  if (path.startsWith("/product/")) return null;
  return (
    <nav aria-label="Mobile" className="fixed inset-x-0 bottom-0 z-40 border-t border-charcoal/10 bg-ivory/95 backdrop-blur-md pb-safe lg:hidden">
      <ul className="grid grid-cols-4">
        {items.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? path === "/" : path.startsWith(href) || (href === "/shop" && path.startsWith("/categories"));
          return (
            <li key={href}>
              <Link href={href} className={cn("relative flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium", active ? "text-maroon" : "text-charcoal/55")}>
                <span className="relative">
                  <Icon className="size-[22px]" strokeWidth={active ? 2.2 : 1.8} />
                  {href === "/cart" && count > 0 && (
                    <span key={count} className="absolute -right-2.5 -top-1.5 grid min-w-[18px] place-items-center rounded-full bg-maroon px-1 text-[10px] font-bold text-ivory animate-pop">
                      {count}
                    </span>
                  )}
                </span>
                {label}
                {active && <span className="absolute top-0 h-0.5 w-8 rounded-full bg-maroon" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
