import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";

/**
 * A copy of the landing page with the original photo-slideshow hero
 * (hero slides are in lib/data.ts). The main landing page (/) uses the
 * advertisement banner board.
 */
export const metadata: Metadata = {
  title: { absolute: "Varahi Flowers — Where Tradition Blooms Beautifully" },
  // Duplicate of the home page — keep it out of search results.
  robots: { index: false, follow: true },
};

export default function HomeWithPhotoHero() {
  return <HomePage />;
}
