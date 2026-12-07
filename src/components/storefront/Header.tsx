import Link from "next/link";
import { Wordmark } from "@/components/shared/Wordmark";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { CartButton } from "./CartButton";
import { whatsappUrl } from "@/lib/whatsapp";
import { Search } from "lucide-react";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/categories/wedding-garlands", label: "Wedding" },
  { href: "/categories/deity-garlands", label: "Deity" },
  { href: "/categories/pooja-flowers", label: "Pooja Flowers" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header({ announcement, whatsapp }: { announcement: string; whatsapp: string }) {
  return (
    <>
      <div className="bg-maroon text-ivory">
        <p className="container-x py-2 text-center text-[11px] font-medium tracking-wide sm:text-xs">{announcement}</p>
      </div>
      <header className="sticky top-0 z-40 border-b border-charcoal/8 bg-ivory/90 backdrop-blur-md">
        <div className="container-x flex h-16 items-center justify-between gap-6 lg:h-20">
          <Link href="/" aria-label="Varahi Flowers home" className="shrink-0">
            <Wordmark />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="text-sm font-medium text-charcoal/75 transition hover:text-maroon">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <Link href="/search" aria-label="Search" className="hidden size-11 place-items-center rounded-full hover:bg-cream lg:grid">
              <Search className="size-5" />
            </Link>
            <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" className="grid size-11 place-items-center rounded-full text-[#1f8f4e] hover:bg-cream">
              <WhatsAppIcon className="size-[22px]" />
            </a>
            <div className="hidden lg:block">
              <CartButton />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
