import { Announcement, FloatingWhatsApp } from "./SiteChrome";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { ScrollReveal } from "./ScrollReveal";
import { Toran } from "./temple";
import { CartProvider } from "@/lib/cart";
import { CatalogProvider } from "@/lib/catalog";
import { LanguageProvider } from "@/lib/language";
import { SoundProvider } from "@/lib/sound";

/** Everything around a storefront page: providers, header, toran, footer. */
export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <CatalogProvider>
      <CartProvider>
        <LanguageProvider>
          <SoundProvider>
            <div className="site-shell">
              <Announcement />
              <SiteHeader />
              <Toran />
              <main className="site-main">{children}</main>
              <SiteFooter />
              <FloatingWhatsApp />
              <ScrollReveal />
            </div>
          </SoundProvider>
        </LanguageProvider>
      </CartProvider>
    </CatalogProvider>
  );
}
