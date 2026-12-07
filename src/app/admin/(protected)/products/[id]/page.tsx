import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { adminGetProduct } from "@/lib/admin-data";
import { getCategories, getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit product" };

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, categories, settings] = await Promise.all([adminGetProduct(id), getCategories(true), getSettings()]);
  if (!product) notFound();
  return <ProductForm key={product.updatedAt} product={product} categories={categories} currency={settings.currency} />;
}
