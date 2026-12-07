"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, Flower2, Loader2, ShoppingBag, Trash2 } from "lucide-react";
import { useCart, useHydrated } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/format";
import { QtyStepper } from "@/components/product/QtyStepper";
import { StockBadge } from "@/components/shared/StockBadge";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

export function CartView({ currency, locale }: { currency: string; locale: string }) {
  const hydrated = useHydrated();
  const { items, setQty, remove, clear } = useCart();
  const [form, setForm] = useState({ name: "", phone: "", eventDate: "", deliveryLocation: "", notes: "", website: "" });
  const [state, setState] = useState<{ status: "idle" | "sending" | "done" | "error"; message?: string; url?: string; ref?: string }>({ status: "idle" });
  const f = (n: number) => formatPrice(n, currency, locale);
  const total = items.reduce((n, i) => n + i.price * i.quantity, 0);
  const count = items.reduce((n, i) => n + i.quantity, 0);

  async function send() {
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })), ...form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setState({ status: "done", url: data.url, ref: data.enquiryNumber });
      clear();
      window.location.href = data.url;
    } catch (e) {
      setState({ status: "error", message: (e as Error).message });
    }
  }

  if (!hydrated) return <div className="container-x py-16"><div className="h-40 animate-pulse rounded-2xl bg-cream" /></div>;

  if (state.status === "done") {
    return (
      <div className="container-x max-w-lg py-16 text-center">
        <CheckCircle2 className="mx-auto size-14 text-leaf" strokeWidth={1.5} />
        <h1 className="mt-4 text-3xl font-bold">Enquiry ready on WhatsApp</h1>
        {state.ref && <p className="mt-2 text-sm text-charcoal/60">Reference <span className="font-semibold text-charcoal">{state.ref}</span></p>}
        <p className="mt-4 text-[15px] text-charcoal/70">Press <strong>Send</strong> in WhatsApp to reach us. We&apos;ll reply to confirm availability and final pricing.</p>
        <a href={state.url} className="btn-whatsapp mt-6 w-full sm:w-auto"><WhatsAppIcon /> Open WhatsApp again</a>
        <Link href="/shop" className="btn-outline mt-3 w-full sm:ml-3 sm:w-auto">Continue shopping</Link>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="container-x max-w-lg py-20 text-center">
        <span className="mx-auto grid size-20 place-items-center rounded-full bg-cream text-maroon"><ShoppingBag className="size-8" strokeWidth={1.5} /></span>
        <h1 className="mt-5 text-3xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-charcoal/65">Add garlands and flowers, then send them all in one WhatsApp enquiry.</p>
        <Link href="/shop" className="btn-primary mt-6 px-8">Browse the collection</Link>
      </div>
    );
  }

  return (
    <div className="container-x py-6 sm:py-10">
      <Link href="/shop" className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-charcoal/65 hover:text-maroon"><ArrowLeft className="size-4" /> Continue shopping</Link>
      <h1 className="text-3xl font-bold sm:text-4xl">Your enquiry</h1>
      <p className="mt-1 text-sm text-charcoal/60">{count} {count === 1 ? "item" : "items"} · No payment needed — we confirm everything on WhatsApp.</p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_400px]">
        <ul className="space-y-3">
          {items.map((i) => (
            <li key={i.productId} className="flex gap-3 rounded-2xl bg-white p-3 shadow-card sm:gap-4 sm:p-4">
              <Link href={`/product/${i.slug}`} className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-xl bg-cream sm:w-24">
                {i.image ? <Image src={i.image} alt={i.name} fill sizes="96px" className="object-cover" /> : <Flower2 className="absolute inset-0 m-auto size-8 text-maroon/30" />}
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-charcoal/45">{i.productCode}</p>
                    <Link href={`/product/${i.slug}`} className="line-clamp-2 text-sm font-semibold leading-snug hover:text-maroon sm:text-base">{i.name}</Link>
                    <p className="mt-0.5 text-xs text-charcoal/55">{f(i.price)} {i.unit}</p>
                  </div>
                  <button onClick={() => remove(i.productId)} aria-label={`Remove ${i.name}`} className="-mr-1 -mt-1 grid size-11 shrink-0 place-items-center rounded-full text-charcoal/40 hover:bg-cream hover:text-maroon"><Trash2 className="size-4" /></button>
                </div>
                {i.stockStatus === "low_stock" && <StockBadge status="low_stock" className="mt-1 self-start" />}
                <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                  <QtyStepper size="sm" value={i.quantity} onChange={(n) => setQty(i.productId, n)} />
                  <span className="font-serif text-lg font-bold text-maroon">{f(i.price * i.quantity)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <form
            id="enquiry-form"
            onSubmit={(e) => { e.preventDefault(); send(); }}
            className="space-y-4 rounded-2xl bg-white p-5 shadow-card"
          >
            <div>
              <h2 className="text-xl font-bold">Enquiry details</h2>
              <p className="text-xs text-charcoal/55">Optional — helps us reply faster.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <label><span className="label">Name</span><input className="field" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
              <label><span className="label">Phone</span><input className="field" type="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
              <label><span className="label">Event date</span><input className="field" type="date" min={new Date().toISOString().slice(0, 10)} value={form.eventDate} onChange={(e) => setForm({ ...form, eventDate: e.target.value })} /></label>
              <label><span className="label">Delivery location</span><input className="field" placeholder="City or area" value={form.deliveryLocation} onChange={(e) => setForm({ ...form, deliveryLocation: e.target.value })} /></label>
            </div>
            <label className="block"><span className="label">Notes</span><textarea className="field min-h-20" placeholder="Colours, sizes, timing…" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></label>
            <input tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
            {state.status === "error" && <p role="alert" className="rounded-xl bg-maroon/10 p-3 text-sm text-maroon">{state.message}</p>}
            <div className="hidden lg:block">
              <Summary total={f(total)} />
              <SendButton sending={state.status === "sending"} />
            </div>
          </form>
        </aside>
      </div>

      {/* Mobile sticky enquiry summary (above the bottom nav) */}
      <div className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 border-t border-charcoal/10 bg-ivory/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-3">
          <div>
            <p className="text-[11px] text-charcoal/55">Estimated total</p>
            <p className="font-serif text-xl font-bold leading-none text-maroon">{f(total)}</p>
          </div>
          <div className="flex-1"><SendButton sending={state.status === "sending"} /></div>
        </div>
      </div>
      <div className="h-20 lg:hidden" />
    </div>
  );
}

function Summary({ total }: { total: string }) {
  return (
    <div className="mb-4 flex items-baseline justify-between border-t border-charcoal/10 pt-4">
      <span className="text-sm text-charcoal/60">Estimated total</span>
      <span className="font-serif text-2xl font-bold text-maroon">{total}</span>
    </div>
  );
}

function SendButton({ sending }: { sending: boolean }) {
  return (
    <button form="enquiry-form" type="submit" disabled={sending} className="btn-whatsapp min-h-12 w-full text-base">
      {sending ? <Loader2 className="size-5 animate-spin" /> : <WhatsAppIcon />} Send WhatsApp enquiry
    </button>
  );
}
