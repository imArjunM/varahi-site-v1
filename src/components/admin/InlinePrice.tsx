"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Loader2, Pencil } from "lucide-react";
import { updatePrice } from "@/actions/products";
import { formatPrice } from "@/lib/format";
import { cn } from "@/components/shared/cn";

/** Click → type → Enter. Saves optimistically; reverts if the save fails. */
export function InlinePrice({ id, price, currency, locale, onError }: { id: string; price: number; currency: string; locale: string; onError: (m: string) => void }) {
  const [value, setValue] = useState(price);
  const [draft, setDraft] = useState(String(price));
  const [editing, setEditing] = useState(false);
  const [state, setState] = useState<"idle" | "saving" | "saved">("idle");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => setValue(price), [price]);
  useEffect(() => { if (editing) input.current?.select(); }, [editing]);

  const commit = async () => {
    setEditing(false);
    const next = Math.round(parseFloat(draft) * 100) / 100;
    if (!Number.isFinite(next) || next < 0 || next === value) { setDraft(String(value)); return; }
    const prev = value;
    setValue(next);
    setState("saving");
    const res = await updatePrice(id, next);
    if (!res.ok) { setValue(prev); setDraft(String(prev)); setState("idle"); onError(res.error); return; }
    setState("saved");
    setTimeout(() => setState("idle"), 1500);
  };

  if (editing) {
    return (
      <input
        ref={input}
        inputMode="decimal"
        aria-label="Price"
        value={draft}
        onChange={(e) => setDraft(e.target.value.replace(/[^\d.]/g, ""))}
        onBlur={commit}
        onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") { setDraft(String(value)); setEditing(false); } }}
        className="field w-24 py-1.5 font-semibold"
      />
    );
  }
  return (
    <button onClick={() => { setDraft(String(value)); setEditing(true); }} className={cn("group inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 font-semibold hover:bg-cream", state === "saved" && "bg-leaf/10 text-leaf")} title="Click to edit price">
      {formatPrice(value, currency, locale)}
      {state === "saving" ? <Loader2 className="size-3.5 animate-spin" /> : state === "saved" ? <Check className="size-3.5" /> : <Pencil className="size-3 opacity-0 group-hover:opacity-50" />}
    </button>
  );
}
