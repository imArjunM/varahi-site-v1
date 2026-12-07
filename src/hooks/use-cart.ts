"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useEffect, useState } from "react";
import type { StockStatus } from "@/types";

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  productCode: string;
  image?: string;
  price: number;
  unit: string;
  currency: string;
  stockStatus: StockStatus;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  lastAdded: { name: string; at: number } | null;
  add: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      lastAdded: null,
      add: (item, qty = 1) =>
        set((s) => {
          const existing = s.items.find((i) => i.productId === item.productId);
          const items = existing
            ? s.items.map((i) => (i.productId === item.productId ? { ...i, ...item, quantity: Math.min(500, i.quantity + qty) } : i))
            : [...s.items, { ...item, quantity: qty }];
          return { items, lastAdded: { name: item.name, at: Date.now() } };
        }),
      setQty: (productId, qty) =>
        set((s) => ({ items: s.items.map((i) => (i.productId === productId ? { ...i, quantity: Math.max(1, Math.min(500, qty)) } : i)) })),
      remove: (productId) => set((s) => ({ items: s.items.filter((i) => i.productId !== productId) })),
      clear: () => set({ items: [] }),
    }),
    { name: "varahi-cart", version: 1, partialize: (s) => ({ items: s.items }) }
  )
);

/** Avoids hydration mismatches: persisted cart is only read after mount. */
export function useHydrated() {
  const [h, setH] = useState(false);
  useEffect(() => setH(true), []);
  return h;
}

export function useCartCount() {
  const hydrated = useHydrated();
  const count = useCart((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  return hydrated ? count : 0;
}
