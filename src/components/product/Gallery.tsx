"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ProductImage } from "@/components/shared/ProductImage";
import type { ProductImage as Img } from "@/types";
import { cn } from "@/components/shared/cn";

export function Gallery({ images, name, seed }: { images: Img[]; name: string; seed: string }) {
  const sorted = [...images].sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary));
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  if (!sorted.length) return <ProductImage alt={name} seed={seed} priority className="rounded-none sm:rounded-3xl" />;

  const go = (i: number) => {
    setActive(i);
    track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="space-y-3">
      <div className="relative">
        <div
          ref={track}
          onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="flex snap-x snap-mandatory overflow-x-auto no-scrollbar sm:rounded-3xl"
        >
          {sorted.map((img, i) => (
            <div key={img.url} className="relative aspect-[4/5] w-full shrink-0 snap-center bg-cream">
              <Image src={img.url} alt={img.alt || `${name} — photo ${i + 1}`} fill priority={i === 0} sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
        {sorted.length > 1 && (
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5 sm:hidden">
            {sorted.map((_, i) => <span key={i} className={cn("h-1.5 rounded-full bg-white transition-all", i === active ? "w-5" : "w-1.5 opacity-60")} />)}
          </div>
        )}
      </div>
      {sorted.length > 1 && (
        <div className="hidden gap-3 sm:flex">
          {sorted.map((img, i) => (
            <button key={img.url} onClick={() => go(i)} aria-label={`Show photo ${i + 1}`}
              className={cn("relative size-20 overflow-hidden rounded-xl ring-2 transition", i === active ? "ring-maroon" : "ring-transparent opacity-70 hover:opacity-100")}>
              <Image src={img.url} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
