"use client";

import Image from "next/image";
import { FitImage } from "../fit-image";
import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import type { GalleryCategory, GalleryItem } from "@/lib/types";
import { addGalleryItemsAction, deleteGalleryItemAction, updateGalleryItemAction } from "@/lib/actions";
import { GALLERY_TABS } from "../gallery-grid";
import { ImageManager } from "./image-manager";

const CATS = GALLERY_TABS.filter((t) => t.key !== "all") as { key: GalleryCategory; label: string }[];

export function GalleryManager({ items }: { items: GalleryItem[] }) {
  const [uploads, setUploads] = useState<string[]>([]);
  const [cat, setCat] = useState<GalleryCategory>("designs");
  const [alt, setAlt] = useState("");
  const [filter, setFilter] = useState<GalleryCategory | "">("");
  const [pending, start] = useTransition();

  const publish = () =>
    start(async () => {
      await addGalleryItemsAction(uploads, cat, alt);
      setUploads([]);
      setAlt("");
    });

  const shown = filter ? items.filter((g) => g.category === filter) : items;

  return (
    <div className="space-y-8">
      <section className="card space-y-4 p-6">
        <h2 className="text-2xl font-semibold">Upload new photos</h2>
        <ImageManager value={uploads} onChange={setUploads} folder="gallery" max={30} label="Photos" hint="Add several at once. They will be published together under the section you choose." />
        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            <span className="label">Section</span>
            <select value={cat} onChange={(e) => setCat(e.target.value as GalleryCategory)} className="input">
              {CATS.map((c) => (
                <option key={c.key} value={c.key}>{c.label}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Caption / alt text</span>
            <input value={alt} onChange={(e) => setAlt(e.target.value)} className="input" placeholder="e.g. Diwali rangoli at a customer's home" />
          </label>
        </div>
        <button onClick={publish} disabled={!uploads.length || pending} className="btn-primary">
          {pending ? "Publishing…" : `Publish ${uploads.length || ""} photo${uploads.length === 1 ? "" : "s"}`}
        </button>
      </section>

      <section>
        <div className="mb-4 flex flex-wrap gap-2">
          {[{ key: "" as const, label: "All" }, ...CATS].map((c) => (
            <button key={c.key} onClick={() => setFilter(c.key)} className={`rounded-full px-4 py-1.5 text-sm ${filter === c.key ? "bg-maroon-700 text-cream-50" : "bg-cream-50 ring-1 ring-gold-200"}`}>
              {c.label} ({c.key ? items.filter((g) => g.category === c.key).length : items.length})
            </button>
          ))}
        </div>
        <div className={`grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 ${pending ? "opacity-60" : ""}`}>
          {shown.map((g) => (
            <div key={g.id} className="card overflow-hidden">
              <div className="relative aspect-square bg-cream-200">
                <FitImage src={g.src} alt={g.alt} sizes="250px" />
                <button
                  onClick={() => confirm("Remove this photo from the gallery?") && start(() => deleteGalleryItemAction(g.id))}
                  className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-maroon-600 shadow"
                  aria-label="Delete photo"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-2 p-3">
                <input
                  defaultValue={g.alt}
                  onBlur={(e) => e.target.value !== g.alt && start(() => updateGalleryItemAction(g.id, { alt: e.target.value }))}
                  className="input !py-1.5 text-xs"
                  aria-label="Caption"
                />
                <div className="flex gap-2">
                  <select
                    value={g.category}
                    onChange={(e) => start(() => updateGalleryItemAction(g.id, { category: e.target.value as GalleryCategory }))}
                    className="input !py-1.5 text-xs"
                    aria-label="Section"
                  >
                    {CATS.map((c) => (
                      <option key={c.key} value={c.key}>{c.label}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    defaultValue={g.order}
                    onBlur={(e) => Number(e.target.value) !== g.order && start(() => updateGalleryItemAction(g.id, { order: Number(e.target.value) }))}
                    className="input !w-16 !py-1.5 text-xs"
                    aria-label="Order"
                    title="Display order"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
