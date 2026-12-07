"use client";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/components/shared/cn";

export function QtyStepper({ value, onChange, size = "md", className }: { value: number; onChange: (n: number) => void; size?: "sm" | "md"; className?: string }) {
  const btn = size === "sm" ? "size-9" : "size-11";
  return (
    <div className={cn("inline-flex items-center rounded-full border border-charcoal/15 bg-white", className)}>
      <button type="button" aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)} className={cn("grid place-items-center rounded-full disabled:opacity-30", btn)}>
        <Minus className="size-4" />
      </button>
      <input
        aria-label="Quantity"
        inputMode="numeric"
        value={value}
        onChange={(e) => {
          const n = parseInt(e.target.value.replace(/\D/g, ""), 10);
          onChange(Number.isFinite(n) ? Math.max(1, Math.min(500, n)) : 1);
        }}
        className="w-10 bg-transparent text-center font-semibold tabular-nums focus:outline-none"
      />
      <button type="button" aria-label="Increase quantity" onClick={() => onChange(Math.min(500, value + 1))} className={cn("grid place-items-center rounded-full", btn)}>
        <Plus className="size-4" />
      </button>
    </div>
  );
}
