import type { Metadata } from "next";
import { Catalogue, type SearchParams } from "@/components/storefront/Catalogue";

export const metadata: Metadata = {
  title: "Shop Garlands & Pooja Flowers",
  description: "Browse wedding garlands, deity garlands, rose and marigold garlands and fresh pooja flowers. Add designs to your cart and send one WhatsApp enquiry.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return (
    <div className="container-x py-8 sm:py-12">
      <header className="mb-6 sm:mb-8">
        <p className="eyebrow">The collection</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Shop all designs</h1>
      </header>
      <Catalogue searchParams={await searchParams} />
    </div>
  );
}
