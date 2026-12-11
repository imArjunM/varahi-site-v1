/**
 * Banner board (advertisement carousel) — the hero of the main landing page (/).
 *
 * Recommended artwork sizes — the board keeps these exact shapes, so banners
 * made at these sizes are shown edge to edge with nothing cropped:
 *   Desktop  1920 × 800 px  (12:5)
 *   Mobile   1080 × 1350 px (4:5)   optional, used on phones
 * Banners in any other shape are still shown in full (never cropped), framed
 * on a soft blurred copy of themselves.
 */

export const BANNER_SIZES = {
  desktop: { width: 1920, height: 800, label: "1920 × 800 px" },
  mobile: { width: 1080, height: 1350, label: "1080 × 1350 px" },
  maxBytes: 5 * 1024 * 1024,
  types: ["image/jpeg", "image/png", "image/webp"],
} as const;

export const DESKTOP_RATIO = BANNER_SIZES.desktop.width / BANNER_SIZES.desktop.height;
export const MOBILE_RATIO = BANNER_SIZES.mobile.width / BANNER_SIZES.mobile.height;

/** How long each banner stays before advancing (ms). */
export const BANNER_INTERVAL = 6000;

export type BannerImage = { src: string; width: number; height: number };
export type BannerSlide = { id: string; title: string; href: string | null; desktop: BannerImage; mobile: BannerImage | null };

/** True when the image is close enough to the board's shape to fill it edge to edge. */
export const fitsShape = (image: BannerImage, ratio: number) => Math.abs(image.width / image.height - ratio) / ratio < 0.04;

export const today = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  THE BANNERS
 * ─────────────────────────────────────────────────────────────────────────
 * Put the artwork in /public/banners and list it here, in the order it should
 * play. Made at the recommended sizes above, a banner only needs `desktop`
 * (and optionally `mobile`). For any other size, add `desktopSize` /
 * `mobileSize` so it is framed correctly.
 *
 *  • `href`      where a click goes ("/shop", "/festivals", or a full https:// link)
 *  • `startsOn`  / `endsOn`  optional yyyy-mm-dd dates for seasonal offers
 *  • `hidden`    true to pause a banner without deleting it
 */
export type BannerEntry = {
  title: string;
  href?: string;
  desktop: string;
  mobile?: string;
  desktopSize?: { width: number; height: number };
  mobileSize?: { width: number; height: number };
  startsOn?: string;
  endsOn?: string;
  hidden?: boolean;
};

export const BANNERS: BannerEntry[] = [
  { title: "Wedding season garlands — book your kalyana maalai", href: "/shop?category=Wedding", desktop: "/banners/sample-1-desktop.webp", mobile: "/banners/sample-1-mobile.webp" },
  { title: "Thai Pongal festival flowers — order early", href: "/festivals", desktop: "/banners/sample-2-desktop.webp", mobile: "/banners/sample-2-mobile.webp" },
  { title: "Wholesale flowers across the USA", href: "/enquiry?type=Wholesale%20%2F%20bulk%20order", desktop: "/banners/sample-3-desktop.webp", mobile: "/banners/sample-3-mobile.webp" },
];

/** Not hidden and inside its start / end dates (inclusive). */
export const isLive = (banner: BannerEntry, on = today()) => !banner.hidden && (!banner.startsOn || banner.startsOn <= on) && (!banner.endsOn || banner.endsOn >= on);

/** The banners showing today, ready for the banner board. */
export function liveSlides(on = today()): BannerSlide[] {
  return BANNERS.filter((banner) => isLive(banner, on)).map((banner, i) => ({
    id: `banner-${i + 1}`,
    title: banner.title,
    href: banner.href ?? null,
    desktop: { src: banner.desktop, ...(banner.desktopSize ?? { width: BANNER_SIZES.desktop.width, height: BANNER_SIZES.desktop.height }) },
    mobile: banner.mobile ? { src: banner.mobile, ...(banner.mobileSize ?? { width: BANNER_SIZES.mobile.width, height: BANNER_SIZES.mobile.height }) } : null,
  }));
}
