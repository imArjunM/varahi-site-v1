"use client";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ImagePlus, Loader2, Star, Trash2, UploadCloud } from "lucide-react";
import type { ProductImage } from "@/types";
import { cn } from "@/components/shared/cn";

type Uploading = { key: string; preview: string; error?: string };

const MAX_MB = 15;

/** Drag-and-drop gallery: upload, replace, reorder, set primary, remove. Saved with the product form. */
export function ImageManager({ images, onChange }: { images: ProductImage[]; onChange: (imgs: ProductImage[]) => void }) {
  const [uploading, setUploading] = useState<Uploading[]>([]);
  const [over, setOver] = useState(false);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const replaceIdx = useRef<number | null>(null);
  const latest = useRef(images);
  latest.current = images;

  /** Demo: photos stay in the browser as local previews (no upload service). */
  async function upload(file: File): Promise<ProductImage> {
    await new Promise((r) => setTimeout(r, 500));
    return { url: URL.createObjectURL(file), publicId: crypto.randomUUID(), isPrimary: false };
  }

  async function handleFiles(files: FileList | File[]) {
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    const replacing = replaceIdx.current;
    replaceIdx.current = null;
    for (const file of list) {
      const key = crypto.randomUUID();
      const preview = URL.createObjectURL(file);
      if (file.size > MAX_MB * 1024 * 1024) { setUploading((u) => [...u, { key, preview, error: `Over ${MAX_MB} MB` }]); continue; }
      setUploading((u) => [...u, { key, preview }]);
      try {
        const img = await upload(file);
        const cur = latest.current;
        if (replacing !== null && list.length === 1) {
          onChange(cur.map((x, i) => (i === replacing ? { ...img, isPrimary: x.isPrimary } : x)));
        } else {
          onChange([...cur, { ...img, isPrimary: cur.length === 0 }]);
        }
        setUploading((u) => u.filter((x) => x.key !== key));
        URL.revokeObjectURL(preview);
      } catch (e) {
        setUploading((u) => u.map((x) => (x.key === key ? { ...x, error: (e as Error).message } : x)));
      }
    }
  }

  const move = (from: number, to: number) => {
    if (to < 0 || to >= images.length) return;
    const next = [...images];
    const [m] = next.splice(from, 1);
    next.splice(to, 0, m);
    onChange(next);
  };
  const setPrimary = (i: number) => onChange(images.map((x, n) => ({ ...x, isPrimary: n === i })));
  const remove = (i: number) => {
    const next = images.filter((_, n) => n !== i);
    if (next.length && !next.some((x) => x.isPrimary)) next[0] = { ...next[0], isPrimary: true };
    onChange(next);
  };

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => { e.preventDefault(); if (dragIdx === null) setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); if (dragIdx === null && e.dataTransfer.files.length) handleFiles(e.dataTransfer.files); }}
        onClick={() => { replaceIdx.current = null; fileInput.current?.click(); }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && fileInput.current?.click()}
        className={cn("flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center transition", over ? "border-maroon bg-maroon/5" : "border-charcoal/15 hover:border-maroon/50 hover:bg-cream/40")}
      >
        <UploadCloud className="size-8 text-maroon/60" />
        <p className="text-sm font-semibold">Drop photos here or tap to upload</p>
        <p className="text-xs text-charcoal/50">JPG, PNG or WebP · demo: previews only, not uploaded</p>
      </div>
      <input ref={fileInput} type="file" accept="image/*" multiple className="hidden" onChange={(e) => { if (e.target.files) handleFiles(e.target.files); e.target.value = ""; }} />

      {(images.length > 0 || uploading.length > 0) && (
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {images.map((img, i) => (
            <li
              key={img.publicId || img.url}
              draggable
              onDragStart={() => setDragIdx(i)}
              onDragEnd={() => setDragIdx(null)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); e.stopPropagation(); if (dragIdx !== null && dragIdx !== i) move(dragIdx, i); setDragIdx(null); }}
              className={cn("group relative aspect-[4/5] overflow-hidden rounded-xl bg-cream ring-2", img.isPrimary ? "ring-gold" : "ring-transparent", dragIdx === i && "opacity-40")}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.url.replace("/upload/", "/upload/c_fill,w_300,h_375,f_auto,q_auto/")} alt="" className="size-full object-cover" />
              {img.isPrimary && <span className="absolute left-1.5 top-1.5 rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold text-charcoal">Primary</span>}
              <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-black/70 to-transparent p-1.5 pt-6">
                <div className="flex">
                  <IconBtn label="Move left" onClick={() => move(i, i - 1)}><ArrowLeft className="size-3.5" /></IconBtn>
                  <IconBtn label="Move right" onClick={() => move(i, i + 1)}><ArrowRight className="size-3.5" /></IconBtn>
                </div>
                <div className="flex">
                  {!img.isPrimary && <IconBtn label="Set as primary" onClick={() => setPrimary(i)}><Star className="size-3.5" /></IconBtn>}
                  <IconBtn label="Replace image" onClick={() => { replaceIdx.current = i; fileInput.current?.click(); }}><ImagePlus className="size-3.5" /></IconBtn>
                  <IconBtn label="Remove image" onClick={() => remove(i)}><Trash2 className="size-3.5" /></IconBtn>
                </div>
              </div>
            </li>
          ))}
          {uploading.map((u) => (
            <li key={u.key} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-cream">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={u.preview} alt="" className="size-full object-cover opacity-50" />
              <div className="absolute inset-0 grid place-items-center p-2 text-center">
                {u.error ? (
                  <button onClick={() => setUploading((x) => x.filter((y) => y.key !== u.key))} className="rounded-lg bg-maroon px-2 py-1 text-[11px] font-semibold text-ivory">{u.error} · dismiss</button>
                ) : <Loader2 className="size-6 animate-spin text-maroon" />}
              </div>
            </li>
          ))}
        </ul>
      )}
      {images.length > 1 && <p className="text-xs text-charcoal/50">Drag to reorder. The gold-outlined photo is shown first in the shop.</p>}
    </div>
  );
}

function IconBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-label={label} title={label} onClick={(e) => { e.stopPropagation(); onClick(); }} className="grid size-7 place-items-center rounded-full text-white hover:bg-white/20">
      {children}
    </button>
  );
}
