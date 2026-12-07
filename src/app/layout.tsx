import type { Metadata, Viewport } from "next";
import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/800.css";
import "@fontsource/playfair-display/900.css";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import { siteUrl } from "@/lib/format";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Varahi Flowers | Fresh Handcrafted Garlands & Pooja Flowers", template: "%s | Varahi Flowers" },
  description:
    "Explore beautifully handcrafted wedding garlands, deity garlands, jasmine flowers and pooja essentials at Varahi Flowers. Discover fresh floral creations made to order.",
  openGraph: { type: "website", siteName: "Varahi Flowers", images: [{ url: "/images/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#651f32", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
