import Link from "next/link";
import { Plus } from "lucide-react";
import { adminListProducts, type AdminProductQuery } from "@/lib/admin-data";
import { getCategories, getSettings } from "@/lib/data";
import { PageHeader } from "@/components/admin/ui";
import { ProductTable } from "@/components/admin/ProductTable";
import { ProductFilters } from "@/components/admin/ProductFilters";

export const dynamic = "force-dynamic";
export const metadata = { title: "Products" };

type SP = Record<string, string | undefined>;

export default async function ProductsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const query: AdminProductQuery = {
    q: sp.q?.slice(0, 60), category: sp.category, stock: sp.stock as AdminProductQuery["stock"],
    status: sp.status as AdminProductQuery["status"], sort: sp.sort, page: Number(sp.page) || 1,
  };
  const [{ items, total, page, pages }, categories, settings] = await Promise.all([adminListProducts(query), getCategories(true), getSettings()]);
  const pageHref = (p: number) => `?${new URLSearchParams({ ...Object.fromEntries(Object.entries(sp).filter(([, v]) => v)) as Record<string, string>, page: String(p) })}`;

  return (
    <>
      <PageHeader title="Products" subtitle={`${total} products · click a price to change it`} action={<Link href="/admin/products/new" className="btn-primary"><Plus className="size-4" /> Add product</Link>} />
      <ProductFilters categories={categories} />
      <ProductTable products={items} categories={categories} currency={settings.currency} locale={settings.locale} />
      {pages > 1 && (
        <div className="mt-6 flex justify-center gap-2">
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <Link key={p} href={pageHref(p)} className={`grid size-10 place-items-center rounded-full text-sm font-semibold ${p === page ? "bg-maroon text-ivory" : "bg-white"}`}>{p}</Link>
          ))}
        </div>
      )}
    </>
  );
}
