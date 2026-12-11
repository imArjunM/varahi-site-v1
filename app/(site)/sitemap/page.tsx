import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { INFO_LINKS, festivals } from "@/lib/data";
import { ALL_CATEGORIES as categories, ALL_PRODUCTS as products } from "@/lib/catalog-data";

export const metadata: Metadata = { title: "Sitemap", description: "Every page on the Varahi Flowers website." };

export default function SitemapPage() {
  return (
    <InfoPage
      current="/sitemap"
      kicker="Information · Sitemap"
      title="Find your"
      titleEm="way around."
      showUpdated={false}
      intro={<p>Every page on our website in one place.</p>}
      sections={[
        {
          id: "main",
          title: "Main pages",
          body: (
            <ul className="sitemap-list">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/shop">Shop all flowers</Link></li>
              <li><Link href="/festivals">Festival calendar</Link></li>
              <li><Link href="/cart">Your cart</Link></li>
              <li><Link href="/enquiry">Make an enquiry</Link></li>
            </ul>
          ),
        },
        {
          id: "shop",
          title: "Shop by collection",
          body: (
            <ul className="sitemap-list">
              {categories.map((category) => (
                <li key={category.slug}><Link href={`/shop?category=${category.slug}`}>{category.name}</Link></li>
              ))}
            </ul>
          ),
        },
        {
          id: "flowers",
          title: "Flowers & garlands",
          body: (
            <ul className="sitemap-list">
              {products.map((product) => (
                <li key={product.id}><Link href={`/shop?q=${encodeURIComponent(product.name)}`}>{product.name}</Link></li>
              ))}
            </ul>
          ),
        },
        {
          id: "festivals",
          title: "Festivals",
          body: (
            <ul className="sitemap-list">
              {festivals.map((festival) => (
                <li key={festival.name}><Link href={`/festivals#${festival.date}`}>{festival.name}</Link></li>
              ))}
            </ul>
          ),
        },
        {
          id: "information",
          title: "Information",
          body: (
            <ul className="sitemap-list">
              {INFO_LINKS.map((link) => (
                <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
              ))}
            </ul>
          ),
        },
      ]}
    />
  );
}
