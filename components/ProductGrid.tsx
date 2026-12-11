"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ProductCard } from "./ProductCard";
import type { Product } from "@/lib/data";

/** A grid of product cards with an "added to cart" toast. */
export function ProductGrid({ products, className, as, sizes }: { products: Product[]; className: string; as?: "h2" | "h3"; sizes?: string }) {
  const [added, setAdded] = useState<string>("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <>
      <div className={className}>
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            as={as}
            sizes={sizes}
            onAdded={(p) => {
              setAdded(p.name);
              window.clearTimeout(timer.current);
              timer.current = window.setTimeout(() => setAdded(""), 2600);
            }}
          />
        ))}
      </div>
      {added && (
        <div className="toast" role="status">
          {added} added to your cart <Link href="/cart">View cart</Link>
        </div>
      )}
    </>
  );
}
