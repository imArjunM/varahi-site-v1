"use client";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { updateEnquiry } from "@/actions/enquiries";
import type { EnquiryStatus } from "@/types";
import { Card } from "./ui";
import { cn } from "@/components/shared/cn";

const STATUSES: EnquiryStatus[] = ["new", "contacted", "confirmed", "closed", "cancelled"];

export function EnquiryControls({ id, status, adminNotes }: { id: string; status: EnquiryStatus; adminNotes: string }) {
  const [s, setS] = useState(status);
  const [notes, setNotes] = useState(adminNotes);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const save = async (patch: { status?: EnquiryStatus; adminNotes?: string }) => {
    setSaving(true);
    const r = await updateEnquiry(id, patch);
    setSaving(false);
    setMsg(r.ok ? "Saved (demo — not stored)" : r.error);
  };

  return (
    <Card className="space-y-4 p-5">
      <div>
        <span className="label">Status</span>
        <div className="grid grid-cols-2 gap-2">
          {STATUSES.map((x) => (
            <button key={x} onClick={() => { setS(x); save({ status: x }); }} className={cn("min-h-10 rounded-xl border text-sm font-medium capitalize", s === x ? "border-maroon bg-maroon text-ivory" : "border-charcoal/15")}>{x}</button>
          ))}
        </div>
      </div>
      <label className="block"><span className="label">Admin notes</span><textarea className="field min-h-28" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Private notes — not visible to the customer" /></label>
      <button disabled={saving} onClick={() => save({ adminNotes: notes })} className="btn-outline w-full">{saving && <Loader2 className="size-4 animate-spin" />} Save notes</button>
      {msg && <p role="status" className="text-center text-sm text-charcoal/60">{msg}</p>}
    </Card>
  );
}
