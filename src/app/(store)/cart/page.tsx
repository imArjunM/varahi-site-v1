import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Your enquiry cart", robots: { index: false } };

export default async function CartPage() {
  const s = await getSettings();
  return <CartView currency={s.currency} locale={s.locale} />;
}
