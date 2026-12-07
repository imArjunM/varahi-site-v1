import { getCategories } from "@/lib/data";
import { PageHeader } from "@/components/admin/ui";
import { CategoryManager } from "@/components/admin/CategoryManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "Categories" };

export default async function CategoriesPage() {
  const categories = await getCategories(true);
  return (
    <>
      <PageHeader title="Categories" subtitle="Shown in the shop in this order" />
      <CategoryManager categories={categories} />
    </>
  );
}
