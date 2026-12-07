import { ProductForm } from "@/components/admin/ProductForm";
import { getCategories, getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata = { title: "New product" };

export default async function NewProductPage() {
  const [categories, settings] = await Promise.all([getCategories(true), getSettings()]);
  return <ProductForm categories={categories} currency={settings.currency} />;
}
