import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Ruler, Flower2, Info } from "lucide-react";
import { getAllProductSlugs, getProductBySlug, getRelated, getSettings } from "@/lib/data";
import { Gallery } from "@/components/product/Gallery";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { ProductGrid } from "@/components/product/ProductCard";
import { StockBadge } from "@/components/shared/StockBadge";
import { formatPrice, primaryImage, siteUrl } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 300;

export async function generateStaticParams() {
  return (await getAllProductSlugs()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProductBySlug((await params).slug);
  if (!p) return {};
  const img = primaryImage(p.images);
  return {
    title: p.seo?.title || `${p.name} (${p.productCode})`,
    description: p.seo?.description || p.description.slice(0, 160),
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: img ? { images: [{ url: img }] } : undefined,
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();
  const [related, settings] = await Promise.all([getRelated(product), getSettings()]);
  const img = primaryImage(product.images);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      sku: product.productCode,
      description: product.description,
      ...(img ? { image: product.images.map((i) => i.url) } : {}),
      brand: { "@type": "Brand", name: settings.storeName },
      offers: {
        "@type": "Offer",
        price: product.price,
        priceCurrency: product.currency,
        url: `${siteUrl}/product/${product.slug}`,
        availability:
          product.stockStatus === "out_of_stock" ? "https://schema.org/OutOfStock"
          : product.stockStatus === "made_to_order" ? "https://schema.org/PreOrder"
          : product.stockStatus === "low_stock" ? "https://schema.org/LimitedAvailability" : "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        ...(product.categorySlug ? [{ "@type": "ListItem", position: 2, name: product.categoryName, item: `${siteUrl}/categories/${product.categorySlug}` }] : []),
        { "@type": "ListItem", position: product.categorySlug ? 3 : 2, name: product.name, item: `${siteUrl}/product/${product.slug}` },
      ],
    },
  ];

  return (
    <div className="pb-28 lg:pb-0">
      <div className="lg:container-x lg:grid lg:grid-cols-2 lg:gap-12 lg:py-10">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Gallery images={product.images} name={product.name} seed={product.productCode} />
        </div>

        <div className="container-x pt-5 lg:px-0 lg:pt-0">
          <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1 text-xs text-charcoal/55">
            <Link href="/shop" className="hover:text-maroon">Shop</Link>
            {product.categorySlug && (<><ChevronRight className="size-3" /><Link href={`/categories/${product.categorySlug}`} className="hover:text-maroon">{product.categoryName}</Link></>)}
          </nav>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-charcoal/45">{product.productCode}</span>
            <StockBadge status={product.stockStatus} />
          </div>
          <h1 className="mt-2 text-[1.75rem] font-bold leading-tight sm:text-4xl">{product.name}</h1>
          <p className="mt-3 flex items-baseline gap-2">
            <span className="font-serif text-3xl font-bold text-maroon">{formatPrice(product.price, product.currency)}</span>
            <span className="text-sm text-charcoal/60">{product.unit}</span>
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-charcoal/75">{product.description}</p>

          <dl className="mt-6 divide-y divide-charcoal/10 rounded-2xl bg-white shadow-card">
            {product.composition && (
              <div className="flex gap-3 p-4"><Flower2 className="mt-0.5 size-5 shrink-0 text-leaf" /><div><dt className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">Flowers used</dt><dd className="mt-0.5 text-sm">{product.composition}</dd></div></div>
            )}
            {product.size && (
              <div className="flex gap-3 p-4"><Ruler className="mt-0.5 size-5 shrink-0 text-leaf" /><div><dt className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">Size</dt><dd className="mt-0.5 text-sm">{product.size}</dd></div></div>
            )}
            <div className="flex gap-3 p-4"><Info className="mt-0.5 size-5 shrink-0 text-leaf" /><div><dt className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">How ordering works</dt><dd className="mt-0.5 text-sm">Add to cart, then send your enquiry on WhatsApp. We confirm availability and final pricing before anything is prepared.</dd></div></div>
          </dl>

          <div className="mt-6"><ProductPurchase product={product} /></div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="container-x mt-14">
          <h2 className="mb-6 text-2xl font-bold">You may also like</h2>
          <ProductGrid products={related} />
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
