import { cn } from "./cn";

/** Text-only logo: "Varahi Flowers" in the logo's bold serif and colours. */
export function Wordmark({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "text-xl", md: "text-2xl sm:text-[1.7rem]", lg: "text-4xl sm:text-5xl" };
  return (
    <span className={cn("font-serif font-black leading-none tracking-tight whitespace-nowrap", sizes[size], className)}>
      <span className="text-brand-red">Varahi</span> <span className="text-brand-green">Flowers</span>
    </span>
  );
}
