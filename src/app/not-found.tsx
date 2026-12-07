import Link from "next/link";
import { Wordmark } from "@/components/shared/Wordmark";

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <Wordmark size="lg" />
        <h1 className="mt-8 text-2xl font-bold">This page has wilted</h1>
        <p className="mt-2 text-charcoal/60">The page you&apos;re looking for isn&apos;t here.</p>
        <Link href="/shop" className="btn-primary mt-6 px-8">Back to the shop</Link>
      </div>
    </div>
  );
}
