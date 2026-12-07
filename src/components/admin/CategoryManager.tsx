"use client";
import { useState } from "react";
import { Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { deleteCategory, saveCategory } from "@/actions/categories";
import type { CategoryDTO } from "@/types";
import { Card } from "./ui";
import { slugify } from "@/lib/format";

type Draft = { id: string | null; name: string; slug: string; description: string; seoContent: string; sortOrder: number; isActive: boolean };
const empty = (n: number): Draft => ({ id: null, name: "", slug: "", description: "", seoContent: "", sortOrder: n, isActive: true });

export function CategoryManager({ categories: initial }: { categories: CategoryDTO[] }) {
  const [categories, setCategories] = useState(initial);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    setSaving(true);
    const { id, ...input } = draft;
    const r = await saveCategory(id, input);
    setSaving(false);
    if (!r.ok) return setError(r.error);
    const saved: CategoryDTO = { id: id ?? `new-${Date.now()}`, ...input, slug: slugify(input.slug || input.name) };
    setCategories((cs) => (id ? cs.map((c) => (c.id === id ? saved : c)) : [...cs, saved]).sort((a, b) => a.sortOrder - b.sortOrder));
    setDraft(null); setError(null);
  };

  return (
    <div className="space-y-4">
      {error && <p role="alert" className="rounded-xl bg-maroon/10 p-3 text-sm text-maroon">{error}</p>}
      <Card className="divide-y divide-charcoal/8">
        {categories.map((c) => (
          <div key={c.id} className="flex items-center gap-3 p-4">
            <span className="grid size-8 place-items-center rounded-full bg-cream text-xs font-bold">{c.sortOrder}</span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{c.name} {!c.isActive && <span className="ml-1 rounded-full bg-charcoal/10 px-2 py-0.5 text-[10px] font-semibold">Hidden</span>}</p>
              <p className="truncate text-xs text-charcoal/55">/categories/{c.slug} · {c.description}</p>
            </div>
            <button aria-label={`Edit ${c.name}`} onClick={() => setDraft({ id: c.id, name: c.name, slug: c.slug, description: c.description, seoContent: c.seoContent ?? "", sortOrder: c.sortOrder, isActive: c.isActive })} className="grid size-10 place-items-center rounded-full hover:bg-cream"><Pencil className="size-4" /></button>
            <button aria-label={`Delete ${c.name}`} onClick={async () => {
              if (!confirm(`Delete category "${c.name}"?`)) return;
              const r = await deleteCategory(c.id);
              if (!r.ok) setError(r.error); else setCategories((cs) => cs.filter((x) => x.id !== c.id));
            }} className="grid size-10 place-items-center rounded-full text-maroon hover:bg-maroon/5"><Trash2 className="size-4" /></button>
          </div>
        ))}
      </Card>
      {!draft && <button onClick={() => setDraft(empty(categories.length + 1))} className="btn-outline"><Plus className="size-4" /> Add category</button>}

      {draft && (
        <Card className="p-5">
          <form onSubmit={save} className="space-y-4">
            <div className="flex items-center justify-between"><h2 className="text-lg font-bold">{draft.id ? "Edit category" : "New category"}</h2><button type="button" onClick={() => setDraft(null)} aria-label="Cancel" className="grid size-10 place-items-center rounded-full hover:bg-cream"><X className="size-5" /></button></div>
            <div className="grid gap-4 sm:grid-cols-[1fr_1fr_100px]">
              <label><span className="label">Name *</span><input required className="field" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></label>
              <label><span className="label">URL slug</span><input className="field" value={draft.slug} onChange={(e) => setDraft({ ...draft, slug: e.target.value })} /></label>
              <label><span className="label">Order</span><input type="number" min={0} className="field" value={draft.sortOrder} onChange={(e) => setDraft({ ...draft, sortOrder: Number(e.target.value) })} /></label>
            </div>
            <label className="block"><span className="label">Short description</span><input className="field" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} /></label>
            <label className="block"><span className="label">Category page intro (SEO — make it unique)</span><textarea className="field min-h-24" value={draft.seoContent} onChange={(e) => setDraft({ ...draft, seoContent: e.target.value })} /></label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={draft.isActive} onChange={(e) => setDraft({ ...draft, isActive: e.target.checked })} className="size-4 accent-maroon" /> Visible in shop</label>
            <button disabled={saving} className="btn-primary">{saving && <Loader2 className="size-4 animate-spin" />} Save category</button>
          </form>
        </Card>
      )}
    </div>
  );
}
