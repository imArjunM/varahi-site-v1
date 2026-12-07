import Link from "next/link";
import { adminListEnquiries } from "@/lib/admin-data";
import { getSettings } from "@/lib/data";
import { Card, EnquiryStatusBadge, PageHeader } from "@/components/admin/ui";
import { formatPrice } from "@/lib/format";
import type { EnquiryStatus } from "@/types";

export const dynamic = "force-dynamic";
export const metadata = { title: "Enquiries" };
const STATUSES: (EnquiryStatus | "")[] = ["", "new", "contacted", "confirmed", "closed", "cancelled"];

export default async function EnquiriesPage({ searchParams }: { searchParams: Promise<{ status?: string; q?: string; page?: string }> }) {
  const sp = await searchParams;
  const status = STATUSES.includes(sp.status as EnquiryStatus) ? (sp.status as EnquiryStatus) : undefined;
  const [{ items, total, page, pages }, settings] = await Promise.all([adminListEnquiries({ status, q: sp.q?.slice(0, 60), page: Number(sp.page) || 1 }), getSettings()]);
  const f = (n: number, c: string) => formatPrice(n, c, settings.locale);

  return (
    <>
      <PageHeader title="Enquiries" subtitle={`${total} enquiries started from the website`} />
      <div className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 no-scrollbar">
        {STATUSES.map((s) => (
          <Link key={s || "all"} href={s ? `?status=${s}` : "?"} className={`inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-sm capitalize ${status === s || (!status && !s) ? "border-maroon bg-maroon text-ivory" : "border-charcoal/15 bg-white"}`}>{s || "All"}</Link>
        ))}
      </div>
      <form className="mb-4"><input name="q" defaultValue={sp.q} placeholder="Search by enquiry ID, name or phone" className="field max-w-md" /></form>
      {items.length === 0 ? (
        <Card className="p-12 text-center text-sm text-charcoal/55">No enquiries yet. They appear here as soon as a customer taps “Send WhatsApp enquiry”.</Card>
      ) : (
        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead className="hidden bg-cream/50 text-left text-xs uppercase tracking-wider text-charcoal/55 md:table-header-group">
              <tr><th className="p-3">Enquiry</th><th className="p-3">Customer</th><th className="p-3">Products</th><th className="p-3">Est. value</th><th className="p-3">Date</th><th className="p-3">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-charcoal/8">
              {items.map((e) => (
                <tr key={e.id} className="relative grid grid-cols-2 gap-1 p-3 hover:bg-cream/30 md:table-row md:p-0">
                  <td className="font-semibold md:p-3"><Link href={`/admin/enquiries/${e.id}`} className="after:absolute after:inset-0">{e.enquiryNumber}</Link></td>
                  <td className="text-right md:p-3 md:text-left">{e.customer.name || "Guest"}<span className="block text-xs text-charcoal/50">{e.customer.phone}</span></td>
                  <td className="text-charcoal/60 md:p-3">{e.items.length} products</td>
                  <td className="text-right font-semibold md:p-3 md:text-left">{f(e.estimatedTotal, e.currency)}</td>
                  <td className="text-xs text-charcoal/55 md:p-3">{new Date(e.createdAt).toLocaleDateString()}</td>
                  <td className="text-right md:p-3 md:text-left"><EnquiryStatusBadge status={e.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
      {pages > 1 && <div className="mt-6 flex justify-center gap-2">{Array.from({ length: pages }, (_, i) => i + 1).map((p) => <Link key={p} href={`?${new URLSearchParams({ ...(status ? { status } : {}), page: String(p) })}`} className={`grid size-10 place-items-center rounded-full text-sm font-semibold ${p === page ? "bg-maroon text-ivory" : "bg-white"}`}>{p}</Link>)}</div>}
    </>
  );
}
