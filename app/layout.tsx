import type { Metadata, Viewport } from "next";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-mono/400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/500-italic.css";
import "@fontsource/playfair-display/600-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Varahi Flowers — Where Tradition Blooms Beautifully",
    template: "%s · Varahi Flowers",
  },
  description: "Varahi Flowers — fresh flowers, sacred traditions, and timeless moments. Traditional garlands, wedding garlands, pooja essentials and custom arrangements across the USA.",
  icons: { icon: "/images/varahi-flowers-logo.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#542d35",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
