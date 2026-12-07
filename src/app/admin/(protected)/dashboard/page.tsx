import Link from "next/link";
import { AlertTriangle, Inbox, Package, PackageCheck, PackageX, Plus } from "lucide-react";
import { adminStats } from "@/lib/admin-data";
import { getSettings } from "@/lib/data";
import { Card, EnquiryStatusBadge, PageHeader } from "@/components/admin/ui";
import { StockBadge } from "@/components/shared/StockBadge";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard" };

export default async function Dashboard() {
  const [s, settings] = await Promise.all([adminStats(), getSettings()]);
  const stats = [
    { label: "Total products", value: s.total, icon: Package, href: "/admin/products" },
    { label: "Active products", value: s.active, icon: PackageCheck, href: "/admin/products?status=active" },
    { label: "New enquiries", value: s.newEnquiries, icon: Inbox, href: "/admin/enquiries?status=new", highlight: s.newEnquiries > 0 },
    { label: "Out of stock", value: s.outOfStock, icon: PackageX, href: "/admin/products?stock=out_of_stock" },
  ];
  return (
    <>
      <PageHeader title="Dashboard" subtitle="Today at a glance" action={<Link href="/admin/products/new" className="btn-primary"><Plus className="size-4" /> Add product</Link>} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, href, highlight }) => (
          <Link key={label} href={href} className={`rounded-2xl border p-4 transition hover:shadow-card ${highlight ? "border-maroon bg-maroon text-ivory" : "border-charcoal/8 bg-white"}`}>
            <Icon className={`size-5 ${highlight ? "text-gold" : "text-charcoal/40"}`} />
            <p className="mt-3 font-serif text-3xl font-bold">{value}</p>
            <p className={`text-xs ${highlight ? "text-ivory/80" : "text-charcoal/55"}`}>{label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-bold">Recent enquiries</h2><Link href="/admin/enquiries" className="text-sm font-semibold text-maroon">All</Link></div>
          {s.recentEnquiries.length ? (
            <ul className="divide-y divide-charcoal/8">
              {s.recentEnquiries.map((e) => (
                <li key={e.id}><Link href={`/admin/enquiries/${e.id}`} className="flex items-center gap-3 py-3 hover:bg-cream/40">
                  <div className="min-w-0 flex-1"><p className="text-sm font-semibold">{e.enquiryNumber} · {e.customer.name || "Guest"}</p><p className="text-xs text-charcoal/55">{e.items.length} products · {new Date(e.createdAt).toLocaleString()}</p></div>
                  <span className="text-sm font-semibold">{formatPrice(e.estimatedTotal, e.currency, settings.locale)}</span>
                  <EnquiryStatusBadge status={e.status} />
                </Link></li>
              ))}
            </ul>
          ) : <p className="py-6 text-center text-sm text-charcoal/50">No enquiries yet.</p>}
        </Card>

        <Card className="p-5">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-bold"><AlertTriangle className="size-4 text-gold" /> Low or out of stock</h2>
          {s.lowStock.length ? (
            <ul className="divide-y divide-charcoal/8">
              {s.lowStock.map((p) => (
                <li key={p.id}><Link href={`/admin/products/${p.id}`} className="flex items-center justify-between gap-3 py-3">
                  <span className="min-w-0 truncate text-sm"><span className="font-semibold">{p.name}</span> <span className="text-charcoal/45">{p.productCode}</span></span>
                  <StockBadge status={p.stockStatus} />
                </Link></li>
              ))}
            </ul>
          ) : <p className="py-6 text-center text-sm text-charcoal/50">Everything is available.</p>}
        </Card>

        <Card className="p-5 lg:col-span-2">
          <h2 className="mb-3 text-lg font-bold">Recently updated products</h2>
          <ul className="divide-y divide-charcoal/8">
            {s.recentProducts.map((p) => (
              <li key={p.id}><Link href={`/admin/products/${p.id}`} className="flex items-center justify-between gap-3 py-3 text-sm">
                <span className="min-w-0 truncate"><span className="font-semibold">{p.name}</span> <span className="text-charcoal/45">{p.productCode}</span></span>
                <span className="shrink-0 font-semibold">{formatPrice(p.price, p.currency, settings.locale)}</span>
              </Link></li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
