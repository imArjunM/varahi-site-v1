import Image from "next/image";
import { Flower2 } from "lucide-react";
import { cn } from "./cn";

const tints = [
  "from-[#f6e3e3] to-[#efd2cf]",
  "from-[#f2ecd9] to-[#e7dbb9]",
  "from-[#e4ecdf] to-[#d3e0cc]",
  "from-[#f7e6d6] to-[#f0d3b4]",
  "from-[#efe3ec] to-[#e2cfe0]",
];

/** Consistent 4:5 product image. Falls back to a soft illustrated placeholder until a photo is uploaded. */
export function ProductImage({
  src, alt, sizes = "(max-width: 640px) 50vw, 25vw", priority, className, seed = "",
}: { src?: string; alt: string; sizes?: string; priority?: boolean; className?: string; seed?: string }) {
  const tint = tints[[...seed].reduce((n, ch) => n + ch.charCodeAt(0), 0) % tints.length];
  return (
    <div className={cn("relative aspect-[4/5] overflow-hidden bg-cream", className)}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div className={cn("absolute inset-0 grid place-items-center bg-gradient-to-br", tint)} role="img" aria-label={alt}>
          <div className="flex flex-col items-center gap-2 text-maroon/35">
            <Flower2 className="size-12" strokeWidth={1.2} />
            <span className="px-4 text-center font-serif text-xs italic text-maroon/50">Photo coming soon</span>
          </div>
        </div>
      )}
    </div>
  );
}
