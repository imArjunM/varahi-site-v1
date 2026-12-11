"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "./data";
import { useCatalog } from "./catalog";

export type CartLine = Product & { quantity: number; lineTotal: number };
type Stored = { id: string; quantity: number };

type CartContextValue = {
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  /** False until the saved cart has been read from the browser. */
  ready: boolean;
  quantityOf: (id: string) => number;
  addItem: (id: string, quantity?: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "varahi-cart-v4";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { byId: productById } = useCatalog();
  const [items, setItems] = useState<Stored[]>([]);
  const [ready, setReady] = useState(false);

  // Read the saved cart after mount so server and client render the same HTML.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved)) setItems(saved.filter((item) => typeof item?.id === "string" && item.quantity > 0));
    } catch {
      /* storage unavailable */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable */
    }
  }, [items, ready]);

  const value = useMemo<CartContextValue>(() => {
    const lines = items.flatMap((item) => {
      const product = productById(item.id);
      return product ? [{ ...product, quantity: item.quantity, lineTotal: product.price * item.quantity }] : [];
    });
    return {
      lines,
      ready,
      itemCount: lines.reduce((total, line) => total + line.quantity, 0),
      subtotal: lines.reduce((total, line) => total + line.lineTotal, 0),
      quantityOf: (id) => items.find((item) => item.id === id)?.quantity ?? 0,
      addItem: (id, quantity = 1) =>
        setItems((current) =>
          current.some((item) => item.id === id) ? current.map((item) => (item.id === id ? { ...item, quantity: item.quantity + quantity } : item)) : [...current, { id, quantity }],
        ),
      updateQuantity: (id, quantity) =>
        setItems((current) => (quantity < 1 ? current.filter((item) => item.id !== id) : current.map((item) => (item.id === id ? { ...item, quantity: Math.min(quantity, 999) } : item)))),
      removeItem: (id) => setItems((current) => current.filter((item) => item.id !== id)),
      clearCart: () => setItems([]),
    };
  }, [items, ready, productById]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
