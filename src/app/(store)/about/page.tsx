import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Varahi Flowers",
  description: "Varahi Flowers handcrafts fresh garlands and pooja flowers to order for weddings, temples, festivals and daily worship.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="container-x grid items-center gap-10 py-12 md:grid-cols-[360px_1fr] md:py-20">
      <Image src="/images/logo.jpg" alt="Varahi Flowers emblem with Goddess Varahi, jasmine, roses, marigolds and lotus" width={720} height={720} className="mx-auto w-64 rounded-full shadow-card ring-4 ring-gold/40 md:w-full" />
      <div className="max-w-2xl">
        <p className="eyebrow">Our story</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-5xl">Divine flowers for every special moment</h1>
        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-charcoal/75">
          <p>Varahi Flowers makes fresh garlands and pooja flowers by hand, to order. From the garlands exchanged at a wedding to the jasmine string offered at a home shrine each morning, every piece is strung with care and devotion.</p>
          <p>Because our flowers are fresh and made for your date, we don&apos;t take payment online. Build your enquiry, send it on WhatsApp, and we&apos;ll personally confirm availability, final pricing and delivery.</p>
        </div>
        <Link href="/shop" className="btn-primary mt-8 px-8">Explore the collection</Link>
      </div>
    </div>
  );
}
