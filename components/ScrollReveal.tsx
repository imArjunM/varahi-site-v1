"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Lightweight scroll animation for text.
 *
 * - One IntersectionObserver for the whole page (no scroll listeners).
 * - Only opacity + transform are animated, which the browser composites on
 *   the GPU, so scrolling stays smooth.
 * - Each element animates once, then is no longer observed.
 * - Uses data attributes (not classes) so React re-renders never undo it.
 * - Skipped entirely for visitors who prefer reduced motion, and content is
 *   never hidden if JavaScript doesn't run.
 */
const TARGETS = [
  "main .kicker",
  "main h1",
  "main h2:not(.product-card *):not(.cart-item *)",
  "main h3:not(.product-card *)",
  ".intro-body > p",
  ".section-note",
  ".craft-copy > p:not(.kicker)",
  ".pooja-copy > p:not(.kicker)",
  ".festival-top-aside > p",
  ".story-content > p",
  ".story-stats > div",
  ".value-row",
  ".shop-intro > p:last-child",
  ".cart-heading > p",
  ".enquiry-heading > p",
  ".festival-hero-aside > p",
  ".festival-entry-body > p:not(.festival-region)",
  ".info-intro",
  ".info-prose",
  ".kolam-divider",
  ".temple-frieze",
  ".site-footer .footer-brand > p",
  ".site-footer .footer-label",
].join(",");

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("rv");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.dataset.rv = "in";
          observer.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    // Wait a frame so the new page has rendered.
    const frame = requestAnimationFrame(() => {
      const viewportBottom = window.innerHeight;
      const seen = new Map<Element, number>();
      document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
        if (el.dataset.rv || el.closest(".hero-section, .search-panel, .mobile-nav")) return;
        // Anything already on screen shows immediately — no flash on load.
        if (el.getBoundingClientRect().top < viewportBottom * 0.92) {
          el.dataset.rv = "in";
          return;
        }
        // Small stagger between siblings in the same block.
        const parent = el.parentElement!;
        const index = seen.get(parent) ?? 0;
        seen.set(parent, index + 1);
        el.style.setProperty("--rv-delay", `${Math.min(index, 4) * 70}ms`);
        el.dataset.rv = "";
        observer.observe(el);
      });
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      // Reveal anything still waiting so nothing stays hidden after navigation.
      document.querySelectorAll<HTMLElement>('[data-rv=""]').forEach((el) => (el.dataset.rv = "in"));
    };
  }, [pathname]);

  return null;
}
