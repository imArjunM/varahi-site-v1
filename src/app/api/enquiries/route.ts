import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validations";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { getProductsByIds, getSettings } from "@/lib/data";
import { buildEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";
import { primaryImage } from "@/lib/format";
import type { EnquiryItem } from "@/types";

export async function POST(req: Request) {
  if (!rateLimit(`enq:${clientIp(req.headers)}`, 6, 60_000).ok) {
    return NextResponse.json({ error: "Too many enquiries. Please wait a minute and try again." }, { status: 429 });
  }
  const parsed = enquirySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check your details and try again.", issues: parsed.error.flatten() }, { status: 400 });
  const data = parsed.data;
  if (data.website) return NextResponse.json({ error: "Invalid request" }, { status: 400 }); // honeypot

  // Prices always come from the database, never from the browser.
  const products = await getProductsByIds(data.items.map((i) => i.productId));
  const items: EnquiryItem[] = [];
  const unavailable: string[] = [];
  for (const line of data.items) {
    const p = products.find((x) => x.id === line.productId);
    if (!p) { unavailable.push(line.productId); continue; }
    if (p.stockStatus === "out_of_stock") { unavailable.push(p.name); continue; }
    items.push({
      productId: p.id, productName: p.name, productCode: p.productCode, image: primaryImage(p.images),
      quantity: line.quantity, unit: p.unit, unitPrice: p.price, subtotal: +(p.price * line.quantity).toFixed(2),
    });
  }
  if (!items.length) return NextResponse.json({ error: "These products are no longer available.", unavailable }, { status: 409 });

  const settings = await getSettings();
  const total = +items.reduce((n, i) => n + i.subtotal, 0).toFixed(2);
  // Demo: nothing is stored. A sample reference keeps the message realistic.
  const enquiryNumber = `ENQ-DEMO-${Date.now().toString().slice(-5)}`;

  const message = buildEnquiryMessage({
    enquiryNumber, items, total, currency: settings.currency, locale: settings.locale,
    name: data.name, phone: data.phone, eventDate: data.eventDate, deliveryLocation: data.deliveryLocation, notes: data.notes,
  });
  return NextResponse.json({ enquiryNumber, url: whatsappUrl(settings.whatsappNumber, message), unavailable, prices: items.map((i) => ({ productId: i.productId, unitPrice: i.unitPrice })) });
}
