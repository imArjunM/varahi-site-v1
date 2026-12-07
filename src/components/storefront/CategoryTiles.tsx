import Link from "next/link";
import Image from "next/image";
import { Flower, Flower2, HeartHandshake, Landmark, Sun, Sparkles } from "lucide-react";
import type { CategoryDTO } from "@/types";

const style: Record<string, { icon: typeof Flower; bg: string }> = {
  "wedding-garlands": { icon: HeartHandshake, bg: "from-[#7a1420] to-[#4a1524]" },
  "deity-garlands": { icon: Landmark, bg: "from-[#a77a2f] to-[#6d4f1d]" },
  "rose-garlands": { icon: Flower2, bg: "from-[#b13a52] to-[#7a1d33]" },
  "marigold-garlands": { icon: Sun, bg: "from-[#d68a1d] to-[#a35f0e]" },
  "pooja-flowers": { icon: Flower, bg: "from-[#2f6b45] to-[#12512e]" },
};

export function CategoryTiles({ categories }: { categories: CategoryDTO[] }) {
  return (
    <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-5">
      {categories.map((c) => {
        const s = style[c.slug] ?? { icon: Sparkles, bg: "from-maroon to-maroon-dark" };
        const Icon = s.icon;
        return (
          <Link
            key={c.id}
            href={`/categories/${c.slug}`}
            className={`group relative flex aspect-[4/5] w-40 shrink-0 snap-start flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br p-4 text-ivory shadow-card sm:w-auto ${s.bg}`}
          >
            {c.image && <Image src={c.image} alt="" fill sizes="(max-width:640px) 160px, 20vw" className="object-cover opacity-80 transition duration-500 group-hover:scale-105" />}
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            {!c.image && <Icon className="absolute right-4 top-4 size-10 text-gold/90" strokeWidth={1.3} />}
            <div className="relative">
              <h3 className="text-lg font-bold leading-tight">{c.name}</h3>
              <p className="mt-1 line-clamp-2 text-xs text-ivory/80">{c.description}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
