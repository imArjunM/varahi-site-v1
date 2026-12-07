import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getCategories, getCategoryBySlug } from "@/lib/data";
import { Catalogue, type SearchParams } from "@/components/storefront/Catalogue";
import { siteUrl } from "@/lib/format";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<SearchParams> };

export async function generateStaticParams() {
  return (await getCategories()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getCategoryBySlug((await params).slug);
  if (!c) return {};
  return {
    title: `${c.name} — Fresh & Handcrafted`,
    description: (c.seoContent || c.description).slice(0, 160),
    alternates: { canonical: `/categories/${c.slug}` },
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const category = await getCategoryBySlug((await params).slug);
  if (!category) notFound();
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${siteUrl}/shop` },
      { "@type": "ListItem", position: 3, name: category.name, item: `${siteUrl}/categories/${category.slug}` },
    ],
  };
  return (
    <div className="container-x py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1 text-xs text-charcoal/55">
        <Link href="/" className="hover:text-maroon">Home</Link><ChevronRight className="size-3" />
        <Link href="/shop" className="hover:text-maroon">Shop</Link><ChevronRight className="size-3" />
        <span className="text-charcoal">{category.name}</span>
      </nav>
      <header className="mb-6 max-w-3xl sm:mb-8">
        <h1 className="text-3xl font-bold sm:text-4xl">{category.name}</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-charcoal/70">{category.seoContent || category.description}</p>
      </header>
      <Catalogue searchParams={await searchParams} category={category.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </div>
  );
}
