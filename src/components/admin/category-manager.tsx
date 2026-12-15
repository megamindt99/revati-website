"use client";

import Image from "next/image";
import { FitImage } from "../fit-image";
import { useActionState, useEffect, useState, useTransition } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import type { Category } from "@/lib/types";
import { deleteCategoryAction, saveCategoryAction } from "@/lib/actions";
import { ImageManager } from "./image-manager";

function CategoryForm({ cat, onDone }: { cat?: Category; onDone: () => void }) {
  const [state, action, pending] = useActionState(saveCategoryAction, undefined);
  const [img, setImg] = useState<string[]>(cat?.image ? [cat.image] : []);
  useEffect(() => {
    if (state?.ok) onDone();
  }, [state, onDone]);
  return (
    <form action={action} className="card space-y-4 p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">{cat ? `Edit ${cat.name}` : "New category"}</h2>
        <button type="button" onClick={onDone} className="rounded-full p-1.5 hover:bg-gold-100" aria-label="Close">
          <X className="h-5 w-5" />
        </button>
      </div>
      <input type="hidden" name="id" value={cat?.id ?? ""} />
      <input type="hidden" name="image" value={img[0] ?? ""} />
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className="label">Name *</span>
          <input name="name" defaultValue={cat?.name} required className="input" />
        </label>
        <label>
          <span className="label">Name in Marathi</span>
          <input name="nameMr" defaultValue={cat?.nameMr} className="input font-deva" />
        </label>
        <label>
          <span className="label">URL slug</span>
          <input name="slug" defaultValue={cat?.slug} className="input" placeholder="auto from name" />
        </label>
        <label>
          <span className="label">Display order</span>
          <input name="order" type="number" defaultValue={cat?.order} className="input" />
        </label>
      </div>
      <label className="block">
        <span className="label">Description</span>
        <textarea name="description" rows={3} defaultValue={cat?.description} className="input" />
      </label>
      <label className="block">
        <span className="label">Description (Marathi)</span>
        <textarea name="descriptionMr" rows={3} defaultValue={cat?.descriptionMr} className="input font-deva" />
      </label>
      <ImageManager value={img} onChange={(v) => setImg(v.slice(-1))} folder="categories" max={1} label="Cover image" hint="Shown on the homepage and Our Collection page." />
      {state?.error && <p className="text-sm font-medium text-maroon-600">{state.error}</p>}
      <button disabled={pending} className="btn-primary">{pending ? "Saving…" : "Save category"}</button>
    </form>
  );
}

export function CategoryManager({ categories, counts }: { categories: Category[]; counts: Record<string, number> }) {
  const [editing, setEditing] = useState<Category | "new" | null>(null);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  return (
    <div className="space-y-6">
      {editing ? (
        <CategoryForm key={editing === "new" ? "new" : editing.id} cat={editing === "new" ? undefined : editing} onDone={() => setEditing(null)} />
      ) : (
        <button onClick={() => setEditing("new")} className="btn-primary">
          <Plus className="h-4 w-4" /> Add category
        </button>
      )}
      {error && <p className="rounded-xl bg-maroon-50 px-4 py-3 text-sm text-maroon-700">{error}</p>}
      <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${pending ? "opacity-60" : ""}`}>
        {categories.map((c) => (
          <div key={c.id} className="card overflow-hidden">
            <div className="relative aspect-[16/9] bg-cream-200">{c.image && <FitImage src={c.image} alt="" sizes="400px" />}</div>
            <div className="p-5">
              <p className="text-xs text-ink/50">#{c.order} · /{c.slug}</p>
              <h3 className="text-2xl font-semibold">{c.name}</h3>
              <p className="font-deva text-sm text-gold-600">{c.nameMr}</p>
              <p className="mt-2 line-clamp-2 text-sm text-ink/60">{c.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm font-medium text-maroon-700">{counts[c.id] ?? 0} products</span>
                <div className="flex gap-1">
                  <button onClick={() => (setEditing(c), window.scrollTo({ top: 0, behavior: "smooth" }))} className="rounded-lg p-2 text-ink/50 hover:bg-gold-100" aria-label={`Edit ${c.name}`}>
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() =>
                      confirm(`Delete category "${c.name}"?`) &&
                      start(async () => {
                        const r = await deleteCategoryAction(c.id);
                        setError(r.error ?? "");
                      })
                    }
                    className="rounded-lg p-2 text-ink/50 hover:bg-maroon-50 hover:text-maroon-600"
                    aria-label={`Delete ${c.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
