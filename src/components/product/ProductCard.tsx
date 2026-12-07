import Link from "next/link";
import { ProductImage } from "@/components/shared/ProductImage";
import { StockBadge } from "@/components/shared/StockBadge";
import { QuickAddButton } from "./AddToCartButton";
import { formatPrice, primaryImage } from "@/lib/format";
import type { ProductDTO } from "@/types";

export function ProductCard({ product, priority }: { product: ProductDTO; priority?: boolean }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card transition hover:-translate-y-0.5">
      <Link href={`/product/${product.slug}`} className="relative block">
        <ProductImage
          src={primaryImage(product.images)}
          alt={product.name}
          seed={product.productCode}
          priority={priority}
          className="transition duration-500 group-hover:scale-[1.03]"
        />
        <StockBadge status={product.stockStatus} className="absolute left-2.5 top-2.5 bg-white/90 backdrop-blur" />
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-charcoal/45">{product.productCode}</p>
        <h3 className="line-clamp-2 font-sans text-sm font-semibold leading-snug sm:text-[15px]">
          <Link href={`/product/${product.slug}`} className="hover:text-maroon">{product.name}</Link>
        </h3>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <p className="leading-tight">
            <span className="block font-serif text-lg font-bold text-maroon">{formatPrice(product.price, product.currency)}</span>
            <span className="text-[11px] text-charcoal/55">{product.unit}</span>
          </p>
          <QuickAddButton product={product} />
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: ProductDTO[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
      {products.map((p, i) => <ProductCard key={p.id} product={p} priority={i < 2} />)}
    </div>
  );
}
