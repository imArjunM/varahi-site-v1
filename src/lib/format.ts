import type { StockStatus } from "@/types";

export function formatPrice(amount: number, currency = "USD", locale = "en-US") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export const STOCK_LABEL: Record<StockStatus, string> = {
  in_stock: "In stock",
  low_stock: "Low stock",
  out_of_stock: "Out of stock",
  made_to_order: "Made to order",
};

export const STOCK_TONE: Record<StockStatus, string> = {
  in_stock: "bg-leaf/10 text-leaf",
  low_stock: "bg-gold/15 text-[#8a6a2b]",
  out_of_stock: "bg-charcoal/10 text-charcoal/60",
  made_to_order: "bg-maroon/10 text-maroon",
};

export function canEnquire(s: StockStatus) {
  return s !== "out_of_stock";
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function primaryImage(images: { url: string; isPrimary: boolean }[] = []) {
  return images.find((i) => i.isPrimary)?.url ?? images[0]?.url;
}

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
