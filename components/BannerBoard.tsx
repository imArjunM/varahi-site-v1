"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getImageProps } from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { BANNER_INTERVAL, DESKTOP_RATIO, MOBILE_RATIO, fitsShape, type BannerSlide } from "@/lib/banners";
import { pad2 } from "@/lib/data";
import { HangingBell } from "./temple";

/** Gold kolam corner ornament for the banner frame. */
function Corner({ className }: { className: string }) {
  return (
    <svg className={`banner-corner ${className}`} width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M2 32 V2 H32" />
        <path d="M7 27 V7 H27" opacity=".6" />
        <path d="M7 7 C12 9 12 14 7 16 M7 7 C9 12 14 12 16 7" />
      </g>
      <circle cx="2" cy="2" r="2" fill="currentColor" />
      <circle cx="14" cy="14" r="1.4" fill="currentColor" />
    </svg>
  );
}

function SlideArt({ slide, priority }: { slide: BannerSlide; priority: boolean }) {
  const common = { alt: slide.title, sizes: "(max-width: 760px) 100vw, min(1400px, 100vw)", priority, quality: 85 } as const;
  const desktop = getImageProps({ ...common, src: slide.desktop.src, width: slide.desktop.width, height: slide.desktop.height }).props;
  const mobileSource = slide.mobile ?? slide.desktop;
  const mobile = getImageProps({ ...common, src: mobileSource.src, width: mobileSource.width, height: mobileSource.height, sizes: "100vw" }).props;

  // "cover" when the artwork matches the board's shape, otherwise show it whole.
  const fitDesktop = fitsShape(slide.desktop, DESKTOP_RATIO) ? "cover" : "contain";
  const fitMobile = fitsShape(mobileSource, MOBILE_RATIO) ? "cover" : "contain";

  return (
    <div className="banner-art" data-fit-desktop={fitDesktop} data-fit-mobile={fitMobile}>
      {/* Blurred backdrop, only visible behind artwork in another shape. */}
      <picture className="banner-backdrop" aria-hidden="true">
        <source media="(max-width: 760px)" srcSet={mobile.srcSet} sizes="40vw" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...desktop} alt="" sizes="40vw" fetchPriority="low" />
      </picture>
      <picture className="banner-picture">
        <source media="(max-width: 760px)" srcSet={mobile.srcSet} sizes={mobile.sizes} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...desktop} alt={slide.title} />
      </picture>
    </div>
  );
}

export function BannerBoard({ slides }: { slides: BannerSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const count = slides.length;
  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);
  const running = count > 1 && !paused && !hovered && !reduced && !hidden;

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => go(index + 1), BANNER_INTERVAL);
    return () => window.clearTimeout(timer);
  }, [running, index, go]);

  if (!count) return null;
  const active = slides[index];

  return (
    <section
      className="banner-board"
      aria-roledescription="carousel"
      aria-label="Offers and announcements"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") go(index - 1);
        if (event.key === "ArrowRight") go(index + 1);
      }}
    >
      {/* The page's main heading for search engines and screen readers (the banners are images). */}
      <h1 className="sr-only">Varahi Flowers — South Indian garlands, pooja flowers and festival florals</h1>
      <HangingBell className="hero-bell banner-bell" />
      <div className="banner-board-inner">
        <div
          className="banner-frame"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          onPointerDown={(event) => {
            pointer.current = { x: event.clientX, y: event.clientY };
            swiped.current = false;
          }}
          onClickCapture={(event) => {
            // A swipe shouldn't also open the banner's link.
            if (swiped.current) event.preventDefault();
          }}
          onPointerUp={(event) => {
            const start = pointer.current;
            pointer.current = null;
            if (!start || count < 2) return;
            const dx = event.clientX - start.x;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(event.clientY - start.y)) {
              swiped.current = true;
              go(index + (dx < 0 ? 1 : -1));
            }
          }}
        >
          {slides.map((slide, i) => {
            const isActive = i === index;
            const art = <SlideArt slide={slide} priority={i === 0} />;
            const props = {
              className: `banner-slide ${isActive ? "is-active" : ""}`,
              "aria-hidden": !isActive,
              role: "group",
              "aria-roledescription": "slide",
              "aria-label": `${i + 1} of ${count}: ${slide.title}`,
            } as const;
            if (!slide.href) return <div key={slide.id} {...props}>{art}</div>;
            const external = /^https?:\/\//.test(slide.href);
            return external ? (
              <a key={slide.id} {...props} href={slide.href} target="_blank" rel="noreferrer" tabIndex={isActive ? 0 : -1} draggable={false}>
                {art}
              </a>
            ) : (
              <Link key={slide.id} {...props} href={slide.href} tabIndex={isActive ? 0 : -1} draggable={false}>
                {art}
              </Link>
            );
          })}
          <Corner className="tl" />
          <Corner className="tr" />
          <Corner className="bl" />
          <Corner className="br" />
        </div>

        {count > 1 && (
          <div className="banner-controls">
            <div className="banner-nav">
              <button onClick={() => go(index - 1)} aria-label="Previous banner">
                <ChevronLeft size={17} />
              </button>
              <div className="banner-dots" role="tablist" aria-label="Choose a banner">
                {slides.map((slide, i) => (
                  <button key={slide.id} role="tab" aria-selected={i === index} aria-label={`Banner ${i + 1}: ${slide.title}`} className={i === index ? "active" : ""} onClick={() => go(i)}>
                    {i === index && <i key={`${index}-${running}`} className={running ? "is-running" : ""} style={{ animationDuration: `${BANNER_INTERVAL}ms` }} />}
                  </button>
                ))}
              </div>
              <button onClick={() => go(index + 1)} aria-label="Next banner">
                <ChevronRight size={17} />
              </button>
            </div>
            <p className="banner-title" aria-live="polite">
              {active.title}
            </p>
            <div className="banner-meta">
              <span>
                {pad2(index + 1)} <i>/</i> {pad2(count)}
              </span>
              <button onClick={() => setPaused(!paused)} aria-label={paused ? "Play banners" : "Pause banners"} aria-pressed={paused}>
                {paused ? <Play size={14} /> : <Pause size={14} />}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
