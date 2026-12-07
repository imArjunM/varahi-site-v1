import "server-only";
import { MOCK_ENQUIRIES, SEED_PRODUCTS } from "@/data/mock-data";
import type { EnquiryStatus, ProductDTO, StockStatus } from "@/types";

export type AdminProductQuery = { q?: string; category?: string; stock?: StockStatus; status?: "active" | "draft"; sort?: string; page?: number };
const PAGE = 25;

export async function adminListProducts(query: AdminProductQuery) {
  const page = Math.max(1, query.page ?? 1);
  let items = SEED_PRODUCTS;
  if (query.q) items = items.filter((p) => `${p.name} ${p.productCode}`.toLowerCase().includes(query.q!.toLowerCase()));
  if (query.category) items = items.filter((p) => p.categoryId === query.category);
  if (query.stock) items = items.filter((p) => p.stockStatus === query.stock);
  if (query.status) items = items.filter((p) => p.isActive === (query.status === "active"));
  if (query.sort === "price-asc") items = [...items].sort((a, b) => a.price - b.price);
  if (query.sort === "price-desc") items = [...items].sort((a, b) => b.price - a.price);
  if (query.sort === "name") items = [...items].sort((a, b) => a.name.localeCompare(b.name));
  return { items: items.slice((page - 1) * PAGE, page * PAGE), total: items.length, page, pages: Math.ceil(items.length / PAGE) || 1 };
}

export async function adminGetProduct(id: string): Promise<ProductDTO | null> {
  const [baseId, isCopy] = id.split("-copy-");
  const p = SEED_PRODUCTS.find((x) => x.id === baseId);
  if (!p) return null;
  // Demo duplicates only exist on screen; open them as an editable copy.
  return isCopy ? { ...p, id, name: `${p.name} (copy)`, productCode: `${p.productCode}-COPY`, images: [], isActive: false } : p;
}

export async function adminStats() {
  return {
    total: SEED_PRODUCTS.length,
    active: SEED_PRODUCTS.filter((p) => p.isActive).length,
    outOfStock: SEED_PRODUCTS.filter((p) => p.stockStatus === "out_of_stock").length,
    newEnquiries: MOCK_ENQUIRIES.filter((e) => e.status === "new").length,
    recentEnquiries: MOCK_ENQUIRIES.slice(0, 5),
    recentProducts: SEED_PRODUCTS.slice(0, 5),
    lowStock: SEED_PRODUCTS.filter((p) => p.stockStatus === "low_stock" || p.stockStatus === "out_of_stock"),
  };
}

export async function adminListEnquiries(opts: { status?: EnquiryStatus; q?: string; page?: number }) {
  const page = Math.max(1, opts.page ?? 1);
  let items = MOCK_ENQUIRIES;
  if (opts.status) items = items.filter((e) => e.status === opts.status);
  if (opts.q) {
    const q = opts.q.toLowerCase();
    items = items.filter((e) => `${e.enquiryNumber} ${e.customer.name ?? ""} ${e.customer.phone ?? ""}`.toLowerCase().includes(q));
  }
  return { items: items.slice((page - 1) * PAGE, page * PAGE), total: items.length, page, pages: Math.ceil(items.length / PAGE) || 1 };
}

export async function adminGetEnquiry(id: string) {
  return MOCK_ENQUIRIES.find((e) => e.id === id) ?? null;
}
