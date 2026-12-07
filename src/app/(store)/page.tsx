import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HandHeart, Leaf, Clock3, Church, PartyPopper, Sparkles, Heart } from "lucide-react";
import { getCategories, getProducts, getSettings } from "@/lib/data";
import { CategoryTiles } from "@/components/storefront/CategoryTiles";
import { SectionHeading } from "@/components/storefront/SectionHeading";
import { ProductGrid } from "@/components/product/ProductCard";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";

export const revalidate = 300;

const occasions = [
  { slug: "wedding", label: "Wedding", icon: Heart, note: "Varmala pairs & mandap" },
  { slug: "temple", label: "Temple", icon: Church, note: "Alankaram & offerings" },
  { slug: "festival", label: "Festivals", icon: PartyPopper, note: "Diwali, Navaratri & more" },
  { slug: "daily-pooja", label: "Daily Pooja", icon: Sparkles, note: "Fresh, every day" },
];

export default async function HomePage() {
  const [settings, categories, bestsellers, featured] = await Promise.all([
    getSettings(),
    getCategories(),
    getProducts({ sort: "popular", limit: 8 }),
    getProducts({ featured: true, limit: 4, sort: "newest" }),
  ]);

  return (
    <>
      {/* Hero */}
      <section className="container-x pt-4 sm:pt-8">
        <div className="overflow-hidden rounded-2xl shadow-card ring-1 ring-gold/30 sm:rounded-3xl">
          <Image
            src="/images/banner.jpg"
            alt="Varahi Flowers — divine flowers for every special moment: pooja flowers, garlands, weddings, bouquets and events"
            width={1920}
            height={640}
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="h-auto w-full"
          />
        </div>
        <div className="mx-auto max-w-3xl py-10 text-center sm:py-14">
          <p className="eyebrow">Fresh · Handcrafted · Made to order</p>
          <h1 className="mt-4 text-[2rem] font-bold leading-[1.1] text-charcoal sm:text-5xl">
            Beautifully Handcrafted Garlands for Every Sacred Moment
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-charcoal/70 sm:text-base">
            At Varahi Flowers, every garland is crafted with care using beautiful fresh flowers. From traditional wedding garlands and
            elegant jasmine creations to deity garlands and daily pooja essentials, discover floral arrangements made for your most
            meaningful occasions.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/shop" className="btn-primary px-7">Shop the collection <ArrowRight className="size-4" /></Link>
            <a href={whatsappUrl(settings.whatsappNumber)} target="_blank" rel="noopener" className="btn-outline px-7">
              <WhatsAppIcon className="size-5 text-[#1f8f4e]" /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-x py-8 sm:py-12" id="collections">
        <SectionHeading eyebrow="Collections" title="Shop by category" href="/shop" />
        <CategoryTiles categories={categories} />
      </section>

      {/* Bestsellers */}
      <section className="container-x py-8 sm:py-12">
        <SectionHeading eyebrow="Most loved" title="Bestsellers" href="/shop?sort=popular" />
        <ProductGrid products={bestsellers.items} />
      </section>

      {/* Occasions */}
      <section className="bg-cream/70 py-14 sm:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="For every moment" title="Shop by occasion" />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {occasions.map(({ slug, label, icon: Icon, note }) => (
              <Link key={slug} href={`/shop?occasion=${slug}`} className="group flex flex-col gap-3 rounded-2xl border border-gold/30 bg-ivory p-5 transition hover:border-maroon/40 hover:shadow-card">
                <span className="grid size-12 place-items-center rounded-full bg-maroon/8 text-maroon transition group-hover:bg-maroon group-hover:text-ivory"><Icon className="size-5" /></span>
                <span>
                  <span className="block font-serif text-lg font-bold">{label}</span>
                  <span className="text-xs text-charcoal/60">{note}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Varahi */}
      <section className="container-x py-14 sm:py-20">
        <div className="text-center">
          <p className="eyebrow">Why Varahi</p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Made with devotion, delivered fresh</h2>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[
            { icon: Leaf, t: "Freshness first", d: "Flowers are sourced and strung close to your date, so garlands arrive fragrant and full." },
            { icon: HandHeart, t: "Handcrafted quality", d: "Every garland is tied by hand in traditional styles, with care for each knot and bloom." },
            { icon: Clock3, t: "Made to order", d: "Tell us your occasion, colours and size — we confirm availability and pricing on WhatsApp." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="rounded-2xl bg-white p-6 text-center shadow-card">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-gold/15 text-[#8a6a2b]"><Icon className="size-6" /></span>
              <h3 className="mt-4 text-lg font-bold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      {featured.items.length > 0 && (
        <section className="container-x py-8 sm:py-12">
          <SectionHeading eyebrow="Curated" title="Featured collection" href="/shop" />
          <ProductGrid products={featured.items} />
        </section>
      )}

      {/* Enquiry CTA (replace with real testimonials once collected) */}
      <section className="container-x pt-10">
        <div className="relative overflow-hidden rounded-3xl bg-maroon px-6 py-12 text-center text-ivory sm:px-12">
          <div className="absolute inset-0 opacity-15 [background:radial-gradient(circle_at_20%_20%,#c6a15b_0,transparent_40%),radial-gradient(circle_at_80%_80%,#c6a15b_0,transparent_40%)]" />
          <div className="relative">
            <h2 className="text-2xl font-bold sm:text-4xl">Planning a wedding or festival?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-ivory/80 sm:text-base">Add everything you need to your cart and send one enquiry. We&apos;ll confirm availability, final pricing and delivery on WhatsApp.</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/shop" className="btn bg-ivory px-7 text-maroon hover:bg-white">Start your enquiry</Link>
              <a href={whatsappUrl(settings.whatsappNumber)} target="_blank" rel="noopener" className="btn-whatsapp px-7"><WhatsAppIcon /> {settings.displayPhone}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
