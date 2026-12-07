import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "@/components/shared/Wordmark";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import type { CategoryDTO, SettingsDTO } from "@/types";

export function Footer({ settings, categories }: { settings: SettingsDTO; categories: CategoryDTO[] }) {
  return (
    <footer className="mt-20 border-t border-gold/30 bg-cream/60 pb-24 lg:pb-0">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <Image src="/images/logo.jpg" alt="Varahi Flowers emblem" width={72} height={72} className="rounded-full ring-2 ring-gold/50" />
            <Wordmark size="sm" />
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-charcoal/70">Divine flowers for every special moment. Fresh garlands and pooja flowers, handcrafted to order.</p>
        </div>
        <div>
          <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-widest text-charcoal/50">Shop</h3>
          <ul className="space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.id}><Link className="hover:text-maroon" href={`/categories/${c.slug}`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-widest text-charcoal/50">Varahi</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link className="hover:text-maroon" href="/about">About us</Link></li>
            <li><Link className="hover:text-maroon" href="/contact">Contact</Link></li>
            <li><Link className="hover:text-maroon" href="/cart">Your enquiry cart</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-widest text-charcoal/50">Order on WhatsApp</h3>
          <a href={whatsappUrl(settings.whatsappNumber)} target="_blank" rel="noopener" className="btn-whatsapp">
            <WhatsAppIcon /> {settings.displayPhone}
          </a>
          <p className="mt-3 text-xs leading-relaxed text-charcoal/60">{settings.deliveryInfo}</p>
        </div>
      </div>
      <div className="border-t border-charcoal/10">
        <p className="container-x py-5 text-xs text-charcoal/50">© {new Date().getFullYear()} {settings.storeName}. Prices are estimates; final pricing is confirmed on WhatsApp.</p>
      </div>
    </footer>
  );
}
