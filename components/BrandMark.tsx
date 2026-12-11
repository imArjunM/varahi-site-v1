import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/lib/data";

export function BrandMark({ light = false, href = "/" }: { light?: boolean; href?: string }) {
  return (
    <Link href={href} className={`brand-mark ${light ? "brand-mark-light" : ""}`} aria-label="Varahi Flowers home">
      <Image src={IMAGES.logo} alt="Varahi Flowers" width={light ? 420 : 312} height={light ? 140 : 104} priority={!light} />
    </Link>
  );
}
