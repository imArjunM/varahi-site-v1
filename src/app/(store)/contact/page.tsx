import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { getSettings } from "@/lib/data";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

export const metadata: Metadata = { title: "Contact", description: "Contact Varahi Flowers on WhatsApp for garland and pooja flower orders.", alternates: { canonical: "/contact" } };

export default async function ContactPage() {
  const s = await getSettings();
  return (
    <div className="container-x max-w-2xl py-12 sm:py-20">
      <p className="eyebrow">Get in touch</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-5xl">We&apos;d love to make your garlands</h1>
      <p className="mt-4 text-charcoal/70">The fastest way to reach us is WhatsApp. Share your occasion, date and the designs you like.</p>
      <a href={whatsappUrl(s.whatsappNumber, "Hello Varahi Flowers! I have a question about an order.")} target="_blank" rel="noopener" className="btn-whatsapp mt-6 min-h-12 px-8 text-base"><WhatsAppIcon /> Chat on WhatsApp</a>
      <ul className="mt-10 space-y-4 rounded-2xl bg-white p-6 shadow-card">
        <li className="flex items-center gap-3"><Phone className="size-5 text-leaf" /><a href={`tel:+${s.whatsappNumber}`} className="font-medium hover:text-maroon">{s.displayPhone}</a></li>
        {s.email && <li className="flex items-center gap-3"><Mail className="size-5 text-leaf" /><a href={`mailto:${s.email}`} className="font-medium hover:text-maroon">{s.email}</a></li>}
        {s.address && <li className="flex items-center gap-3"><MapPin className="size-5 text-leaf" /><span>{s.address}</span></li>}
        <li className="text-sm text-charcoal/60">{s.deliveryInfo}</li>
      </ul>
    </div>
  );
}
