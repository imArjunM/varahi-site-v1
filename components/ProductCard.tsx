"use client";

import Image from "next/image";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { formatPrice, pad2, type Product } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { useOptionalSound } from "@/lib/sound";

type Props = {
  product: Product;
  index: number;
  /** Heading level: h3 inside homepage sections, h2 on the shop page. */
  as?: "h2" | "h3";
  sizes?: string;
  onAdded?: (product: Product) => void;
};

export function ProductCard({ product, index, as: Heading = "h3", sizes = "(max-width: 900px) 50vw, 25vw", onAdded }: Props) {
  const { quantityOf, addItem, updateQuantity } = useCart();
  const sound = useOptionalSound();
  const quantity = quantityOf(product.id);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Image src={product.image} alt={product.name} width={800} height={1000} sizes={sizes} />
        <span className="product-index">{pad2(index + 1)}</span>
        {quantity > 0 && <span className="product-in-cart">In cart · {quantity}</span>}
        <button
          className="product-cta"
          onClick={() => {
            addItem(product.id);
            sound?.ring("chime");
            onAdded?.(product);
          }}
        >
          {quantity > 0 ? "Add one more" : "Add to cart"} <ShoppingBag size={14} />
        </button>
      </div>
      <div className="product-meta">
        <div>
          <p className="product-type">{product.type}</p>
          <Heading>{product.name}</Heading>
        </div>
        <span className="product-price">{formatPrice(product.price)}</span>
      </div>
      <div className="product-foot">
        <p className="product-variation">{product.size}</p>
        {quantity > 0 && (
          <div className="mini-stepper" aria-label={`${product.name} quantity`}>
            <button onClick={() => updateQuantity(product.id, quantity - 1)} aria-label={`Remove one ${product.name}`}>
              <Minus size={12} />
            </button>
            <span aria-live="polite">{quantity}</span>
            <button onClick={() => updateQuantity(product.id, quantity + 1)} aria-label={`Add one ${product.name}`}>
              <Plus size={12} />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
