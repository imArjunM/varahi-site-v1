import { BannerBoard } from "@/components/BannerBoard";
import { HomePage } from "@/components/HomePage";
import { liveSlides } from "@/lib/banners";

/**
 * The landing page. Its hero is the advertisement banner board — banners are
 * listed in lib/banners.ts. The photo-slideshow version of this page is at
 * /home-banners.
 */

// Re-check banner start / end dates every hour.
export const revalidate = 3600;

export default function Page() {
  const slides = liveSlides();
  // No banners showing today → fall back to the photo hero.
  return <HomePage hero={slides.length ? <BannerBoard slides={slides} /> : undefined} />;
}
