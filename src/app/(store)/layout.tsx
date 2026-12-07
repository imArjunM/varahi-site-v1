import { Header } from "@/components/storefront/Header";
import { Footer } from "@/components/storefront/Footer";
import { BottomNav } from "@/components/storefront/BottomNav";
import { AddedToast } from "@/components/storefront/AddedToast";
import { getCategories, getSettings } from "@/lib/data";
import { siteUrl } from "@/lib/format";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const [settings, categories] = await Promise.all([getSettings(), getCategories()]);
  const org = {
    "@context": "https://schema.org",
    "@type": "Florist",
    name: settings.storeName,
    url: siteUrl,
    logo: `${siteUrl}/images/logo.jpg`,
    image: `${siteUrl}/images/banner.jpg`,
    telephone: settings.displayPhone,
    ...(settings.address ? { address: settings.address } : {}),
  };
  return (
    <>
      <Header announcement={settings.announcement} whatsapp={settings.whatsappNumber} />
      <main className="pb-20 lg:pb-0">{children}</main>
      <Footer settings={settings} categories={categories} />
      <BottomNav />
      <AddedToast />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
    </>
  );
}
