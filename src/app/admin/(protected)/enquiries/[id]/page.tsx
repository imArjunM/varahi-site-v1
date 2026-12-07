import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, MapPin, MessageSquare, Phone, User } from "lucide-react";
import { adminGetEnquiry } from "@/lib/admin-data";
import { getSettings } from "@/lib/data";
import { Card, EnquiryStatusBadge } from "@/components/admin/ui";
import { EnquiryControls } from "@/components/admin/EnquiryControls";
import { formatPrice } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

export const dynamic = "force-dynamic";
export const metadata = { title: "Enquiry" };

export default async function EnquiryPage({ params }: { params: Promise<{ id: string }> }) {
  const [e, settings] = await Promise.all([adminGetEnquiry((await params).id), getSettings()]);
  if (!e) notFound();
  const f = (n: number) => formatPrice(n, e.currency, settings.locale);
  const phoneDigits = e.customer.phone?.replace(/\D/g, "");

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Link href="/admin/enquiries" aria-label="Back" className="grid size-10 place-items-center rounded-full hover:bg-white"><ArrowLeft className="size-5" /></Link>
        <h1 className="text-2xl font-bold">{e.enquiryNumber}</h1>
        <EnquiryStatusBadge status={e.status} />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <Card className="overflow-hidden">
            <div className="border-b border-charcoal/8 px-5 py-3 text-xs text-charcoal/55">Prices as quoted when the enquiry was sent — later price changes don&apos;t affect this record.</div>
            <ul className="divide-y divide-charcoal/8">
              {e.items.map((i) => (
                <li key={i.productId + i.productCode} className="flex items-center gap-3 p-4 text-sm">
                  <div className="min-w-0 flex-1"><p className="font-semibold">{i.productName}</p><p className="text-xs text-charcoal/50">{i.productCode} · {f(i.unitPrice)} {i.unit}</p></div>
                  <span className="text-charcoal/60">× {i.quantity}</span>
                  <span className="w-20 text-right font-semibold">{f(i.subtotal)}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between bg-cream/40 px-5 py-4"><span className="font-semibold">Estimated total</span><span className="font-serif text-xl font-bold text-maroon">{f(e.estimatedTotal)}</span></div>
          </Card>
          {e.notes && <Card className="p-5"><h2 className="mb-2 flex items-center gap-2 text-sm font-bold"><MessageSquare className="size-4" /> Customer notes</h2><p className="whitespace-pre-wrap text-sm text-charcoal/75">{e.notes}</p></Card>}
        </div>
        <div className="space-y-6">
          <Card className="space-y-3 p-5 text-sm">
            <p className="flex items-center gap-2"><User className="size-4 text-charcoal/40" /> {e.customer.name || "Name not given"}</p>
            <p className="flex items-center gap-2"><Phone className="size-4 text-charcoal/40" /> {e.customer.phone || "Phone not given"}</p>
            <p className="flex items-center gap-2"><Calendar className="size-4 text-charcoal/40" /> {e.eventDate ? new Date(e.eventDate).toLocaleDateString(settings.locale, { timeZone: "UTC", dateStyle: "long" }) : "No event date"}</p>
            <p className="flex items-center gap-2"><MapPin className="size-4 text-charcoal/40" /> {e.deliveryLocation || "No location"}</p>
            <p className="border-t border-charcoal/8 pt-3 text-xs text-charcoal/50">Created {new Date(e.createdAt).toLocaleString()}<br />WhatsApp opened by customer {e.whatsappInitiatedAt ? new Date(e.whatsappInitiatedAt).toLocaleString() : "—"} (sending isn&apos;t confirmed)</p>
            {phoneDigits && <a href={whatsappUrl(phoneDigits, `Hello${e.customer.name ? ` ${e.customer.name}` : ""}, this is Varahi Flowers about your enquiry ${e.enquiryNumber}.`)} target="_blank" rel="noopener" className="btn-whatsapp w-full"><WhatsAppIcon /> Open WhatsApp chat</a>}
          </Card>
          <EnquiryControls id={e.id} status={e.status} adminNotes={e.adminNotes ?? ""} />
        </div>
      </div>
    </>
  );
}
