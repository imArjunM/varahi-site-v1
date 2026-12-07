"use client";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { saveSettings } from "@/actions/settings";
import type { SettingsDTO } from "@/types";
import { Card } from "./ui";

export function SettingsForm({ settings }: { settings: SettingsDTO }) {
  const [v, setV] = useState({ ...settings, email: settings.email ?? "", address: settings.address ?? "" });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const field = (k: keyof typeof v, label: string, hint?: string) => (
    <label className="block"><span className="label">{label}</span><input className="field" value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} />{hint && <span className="mt-1 block text-xs text-charcoal/50">{hint}</span>}</label>
  );
  return (
    <form onSubmit={async (e) => { e.preventDefault(); setSaving(true); const r = await saveSettings(v); setSaving(false); setMsg(r.ok ? { ok: true, t: "Settings saved (demo — not stored)" } : { ok: false, t: r.error }); }} className="max-w-2xl space-y-6">
      <Card className="space-y-4 p-5">
        <h2 className="font-sans text-sm font-bold uppercase tracking-wider text-charcoal/60">WhatsApp &amp; contact</h2>
        {field("whatsappNumber", "WhatsApp number", "Digits only, with country code — e.g. 19473025736 (US) or 919876543210 (India)")}
        {field("displayPhone", "Phone as shown on site")}
        {field("email", "Email (optional)")}
        {field("address", "Address (optional)")}
      </Card>
      <Card className="space-y-4 p-5">
        <h2 className="font-sans text-sm font-bold uppercase tracking-wider text-charcoal/60">Store</h2>
        {field("storeName", "Store name")}
        <div className="grid gap-4 sm:grid-cols-2">
          {field("currency", "Currency code", "USD, INR …")}
          {field("locale", "Number format", "en-US, en-IN …")}
        </div>
        {field("announcement", "Announcement bar")}
        <label className="block"><span className="label">Delivery information</span><textarea className="field" value={v.deliveryInfo} onChange={(e) => setV({ ...v, deliveryInfo: e.target.value })} /></label>
      </Card>
      {msg && <p role="status" className={msg.ok ? "text-leaf" : "text-maroon"}>{msg.t}</p>}
      <button disabled={saving} className="btn-primary">{saving && <Loader2 className="size-4 animate-spin" />} Save settings</button>
    </form>
  );
}
