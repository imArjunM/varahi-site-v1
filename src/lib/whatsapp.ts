import { formatPrice } from "./format";
import type { EnquiryItem } from "@/types";

export function buildEnquiryMessage(opts: {
  enquiryNumber?: string;
  items: EnquiryItem[];
  total: number;
  currency: string;
  locale?: string;
  name?: string;
  phone?: string;
  eventDate?: string;
  deliveryLocation?: string;
  notes?: string;
}) {
  const f = (n: number) => formatPrice(n, opts.currency, opts.locale);
  const lines = [
    "Hello Varahi Flowers!",
    "",
    "I would like to enquire about the following products:",
    "",
    ...opts.items.map((i, n) => `${n + 1}. ${i.productName} (${i.productCode}) — ${i.quantity} × ${f(i.unitPrice)} ${i.unit} = ${f(i.subtotal)}`),
    "",
    `Estimated total: ${f(opts.total)}`,
  ];
  if (opts.name) lines.push(`Name: ${opts.name}`);
  if (opts.phone) lines.push(`Phone: ${opts.phone}`);
  if (opts.eventDate) {
    const d = new Date(opts.eventDate + "T00:00:00");
    lines.push(`Event date: ${d.toLocaleDateString(opts.locale ?? "en-US", { day: "numeric", month: "long", year: "numeric" })}`);
  }
  if (opts.deliveryLocation) lines.push(`Delivery location: ${opts.deliveryLocation}`);
  if (opts.notes) lines.push(`Notes: ${opts.notes}`);
  if (opts.enquiryNumber) lines.push(`Reference: ${opts.enquiryNumber}`);
  lines.push("", "Please confirm availability and final pricing.", "", "Thank you!");
  return lines.join("\n");
}

export function whatsappUrl(number: string, text?: string) {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
