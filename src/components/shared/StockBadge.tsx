import { STOCK_LABEL, STOCK_TONE } from "@/lib/format";
import type { StockStatus } from "@/types";
import { cn } from "./cn";

export function StockBadge({ status, className }: { status: StockStatus; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold", STOCK_TONE[status], className)}>
      <span className="size-1.5 rounded-full bg-current" />
      {STOCK_LABEL[status]}
    </span>
  );
}
