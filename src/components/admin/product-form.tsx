"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Save } from "lucide-react";
import type { Category, Product } from "@/lib/types";
import { saveProductAction } from "@/lib/actions";
import { COLOUR_NAMES, WOOL_COLOURS } from "@/lib/colours";
import { AVAILABILITY } from "../product-bits";
import { ImageManager } from "./image-manager";

const DEFAULT_CARE =
  "Store flat in a dry place, away from moisture and direct sunlight. To clean, gently shake or dust with a soft brush. Do not wash, iron or keep near open flames.";

export function ProductForm({ product, categories, nextCode }: { product?: Product; categories: Category[]; nextCode?: string }) {
  const [state, action, pending] = useActionState(saveProductAction, undefined);
  const [images, setImages] = useState<string[]>(product?.images ?? []);
  const [colours, setColours] = useState<string[]>(product?.colours ?? []);
  const toggle = (c: string) => setColours((v) => (v.includes(c) ? v.filter((x) => x !== c) : [...v, c]));

  return (
    <form action={action} className="space-y-6">
      <input type="hidden" name="id" value={product?.id ?? ""} />
      <input type="hidden" name="images" value={JSON.stringify(images)} />
      {colours.map((c) => (
        <input key={c} type="hidden" name="colours" value={c} />
      ))}

      <section className="card space-y-5 p-6">
        <h2 className="text-2xl font-semibold">Basic details</h2>
        <div className="grid gap-5 sm:grid-cols-[10rem_1fr]">
          <label>
            <span className="label">Product code *</span>
            <input name="code" required defaultValue={product?.code ?? nextCode} className="input font-semibold uppercase" placeholder="R-26" />
          </label>
          <label>
            <span className="label">Product name *</span>
            <input name="name" required defaultValue={product?.name} className="input" placeholder="e.g. Grand Festive Rangoli Set" />
          </label>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label>
            <span className="label">Name in Marathi (optional)</span>
            <input name="nameMr" defaultValue={product?.nameMr} className="input font-deva" />
          </label>
          <label>
            <span className="label">Category</span>
            <select name="categoryId" defaultValue={product?.categoryId ?? categories[0]?.id} className="input">
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </label>
        </div>
        <label className="block">
          <span className="label">Short description (shown on cards)</span>
          <input name="shortDescription" defaultValue={product?.shortDescription} maxLength={160} className="input" />
        </label>
        <label className="block">
          <span className="label">Detailed description</span>
          <textarea name="description" defaultValue={product?.description} rows={6} className="input" placeholder="Leave a blank line between paragraphs." />
        </label>
        <div className="rounded-2xl border border-gold-200 bg-cream-100/60 p-4">
          <p className="mb-3 text-sm font-semibold text-maroon-800">मराठी (Marathi version) <span className="font-normal text-ink/50">: shown when visitors switch the site to मराठी. Leave empty to fall back to English.</span></p>
          <div className="space-y-4">
            <label className="block">
              <span className="label">Short description (Marathi)</span>
              <input name="shortDescriptionMr" defaultValue={product?.shortDescriptionMr} maxLength={200} className="input font-deva" />
            </label>
            <label className="block">
              <span className="label">Detailed description (Marathi)</span>
              <textarea name="descriptionMr" defaultValue={product?.descriptionMr} rows={5} className="input font-deva" />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                <span className="label">Material (Marathi)</span>
                <input name="materialMr" defaultValue={product?.materialMr} className="input font-deva" />
              </label>
              <label>
                <span className="label">Key features (Marathi, one per line)</span>
                <textarea name="featuresMr" rows={4} defaultValue={product?.featuresMr?.join("\n")} className="input font-deva" />
              </label>
            </div>
            <label className="block">
              <span className="label">Care instructions (Marathi)</span>
              <textarea name="careMr" defaultValue={product?.careMr} rows={3} className="input font-deva" />
            </label>
          </div>
        </div>
      </section>

      <section className="card p-6">
        <ImageManager value={images} onChange={setImages} folder={`products/${product?.code ?? "new"}`} label="Product images" />
      </section>

      <section className="card space-y-5 p-6">
        <h2 className="text-2xl font-semibold">Colours, material &amp; care</h2>
        <div>
          <p className="label">Available colours</p>
          <div className="flex flex-wrap gap-2">
            {COLOUR_NAMES.map((c) => {
              const on = colours.includes(c);
              return (
                <button
                  type="button"
                  key={c}
                  onClick={() => toggle(c)}
                  aria-pressed={on}
                  className={`flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-xs transition ${on ? "border-maroon-600 bg-maroon-50 font-semibold" : "border-gold-200 bg-white text-ink/60"}`}
                >
                  <span className="h-5 w-5 rounded-full ring-1 ring-black/10" style={{ background: WOOL_COLOURS[c] }} />
                  {c}
                </button>
              );
            })}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label>
            <span className="label">Material</span>
            <input name="material" defaultValue={product?.material ?? "Soft, vibrant fur wool yarn, hand-fixed strand by strand on a durable backing."} className="input" />
          </label>
          <label>
            <span className="label">Dimensions (optional)</span>
            <input name="dimensions" defaultValue={product?.dimensions} className="input" placeholder="e.g. 45 cm × 45 cm" />
          </label>
        </div>
        <label className="block">
          <span className="label">Care instructions</span>
          <textarea name="care" defaultValue={product?.care ?? DEFAULT_CARE} rows={3} className="input" />
        </label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label>
            <span className="label">Key features (one per line)</span>
            <textarea
              name="features"
              rows={5}
              defaultValue={(product?.features ?? ["100% handmade", "Reusable & long lasting", "Perfect for pooja & festivals", "Ideal gift option"]).join("\n")}
              className="input"
            />
          </label>
          <label>
            <span className="label">Search tags (comma separated)</span>
            <textarea name="tags" rows={5} defaultValue={product?.tags.join(", ")} className="input" placeholder="peacock, diwali, set" />
          </label>
        </div>
      </section>

      <section className="card grid gap-5 p-6 sm:grid-cols-2">
        <label>
          <span className="label">Availability</span>
          <select name="availability" defaultValue={product?.availability ?? "in_stock"} className="input">
            {Object.entries(AVAILABILITY).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-3 self-end rounded-xl border border-gold-200 bg-white px-4 py-2.5">
          <input type="checkbox" name="featured" defaultChecked={product?.featured} className="h-4 w-4 accent-maroon-700" />
          <span className="text-sm">Feature on the homepage</span>
        </label>
        <p className="text-xs text-ink/50 sm:col-span-2">Prices are never shown publicly. Every product displays &ldquo;Price on Enquiry&rdquo;.</p>
      </section>

      {state?.error && <p className="rounded-xl bg-maroon-50 px-4 py-3 text-sm font-medium text-maroon-700" role="alert">{state.error}</p>}

      <div className="sticky bottom-0 -mx-5 flex justify-end gap-3 border-t border-gold-200 bg-cream-100/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8">
        <Link href="/admin/products" className="btn-outline">Cancel</Link>
        <button disabled={pending} className="btn-primary">
          <Save className="h-4 w-4" /> {pending ? "Saving…" : "Save product"}
        </button>
      </div>
    </form>
  );
}
