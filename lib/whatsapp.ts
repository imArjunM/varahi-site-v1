import { WHATSAPP_NUMBER, formatMoney } from "./data";
import type { CartLine } from "./cart";

export const whatsappLink = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export type CheckoutDetails = { name?: string; date?: string; location?: string; zip?: string; note?: string };

const prettyDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
};

/** The WhatsApp order message sent from the cart. */
export function orderMessage(lines: CartLine[], subtotal: number, details: CheckoutDetails) {
  const items = lines.map((line, index) => `${index + 1}. ${line.name} (${line.size}) × ${line.quantity} — ${formatMoney(line.lineTotal)}`);
  const count = lines.reduce((total, line) => total + line.quantity, 0);
  const extra = [
    details.name && `Name: ${details.name}`,
    details.date && `Needed by: ${prettyDate(details.date)}`,
    (details.location || details.zip) && `Delivery: ${[details.location, details.zip].filter(Boolean).join(" · ")}`,
    details.note && `Note: ${details.note}`,
  ].filter(Boolean);
  return [
    "Hello Varahi Flowers! I'd like to order:",
    "",
    ...items,
    "",
    `Items: ${count}`,
    `Order total: ${formatMoney(subtotal)}`,
    ...(extra.length ? ["", ...extra] : []),
    "",
    "Please confirm availability and delivery. Thank you!",
  ].join("\n");
}
