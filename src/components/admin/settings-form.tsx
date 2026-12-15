"use client";

import { useActionState, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import type { SiteSettings, Testimonial } from "@/lib/types";
import { saveSettingsAction } from "@/lib/actions";
import { ImageManager } from "./image-manager";

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const [state, action, pending] = useActionState(saveSettingsAction, undefined);
  const [hero, setHero] = useState(settings.heroImages);
  const [tests, setTests] = useState<Testimonial[]>(settings.testimonials);
  const upd = (i: number, k: keyof Testimonial, v: string) => setTests((t) => t.map((x, n) => (n === i ? { ...x, [k]: v } : x)));

  return (
    <form action={action} className="space-y-6">
      <input type="hidden" name="heroImages" value={JSON.stringify(hero)} />
      <input type="hidden" name="testimonials" value={JSON.stringify(tests)} />

      <section className="card space-y-5 p-6">
        <h2 className="text-2xl font-semibold">Homepage banner</h2>
        <label className="block">
          <span className="label">Announcement bar text</span>
          <input name="announcement" defaultValue={settings.announcement} className="input" placeholder="Leave empty to hide" />
        </label>
        <label className="block">
          <span className="label">Announcement bar text (Marathi)</span>
          <input name="announcementMr" defaultValue={settings.announcementMr} className="input font-deva" placeholder="Leave empty to use the English text" />
        </label>
        <ImageManager value={hero} onChange={setHero} folder="banners" max={6} label="Hero slideshow images" hint="Shown in the arch on the homepage hero. Portrait images (4:5) look best." />
      </section>

      <section className="card grid gap-5 p-6 sm:grid-cols-2">
        <h2 className="text-2xl font-semibold sm:col-span-2">Contact &amp; WhatsApp</h2>
        <label>
          <span className="label">WhatsApp number (with country code) *</span>
          <input name="whatsappNumber" defaultValue={settings.whatsappNumber} className="input" placeholder="919637930252" />
        </label>
        <label>
          <span className="label">Phone (display format)</span>
          <input name="phoneDisplay" defaultValue={settings.phoneDisplay} className="input" />
        </label>
        <label>
          <span className="label">Email</span>
          <input name="email" type="email" defaultValue={settings.email} className="input" />
        </label>
        <label>
          <span className="label">Address / service area</span>
          <input name="address" defaultValue={settings.address} className="input" />
        </label>
        <label>
          <span className="label">Instagram URL</span>
          <input name="instagram" defaultValue={settings.instagram} className="input" placeholder="https://instagram.com/yourpage" />
        </label>
        <label>
          <span className="label">Facebook URL</span>
          <input name="facebook" defaultValue={settings.facebook} className="input" placeholder="https://facebook.com/yourpage" />
        </label>
      </section>

      <section className="card space-y-4 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Customer testimonials</h2>
            <p className="text-sm text-ink/55">Add only genuine reviews. The section stays hidden on the homepage until at least one is added.</p>
          </div>
          <button type="button" onClick={() => setTests((t) => [...t, { id: crypto.randomUUID().slice(0, 8), name: "", place: "", text: "" }])} className="btn-outline !py-2">
            <Plus className="h-4 w-4" /> Add
          </button>
        </div>
        {tests.map((t, i) => (
          <div key={t.id} className="grid gap-3 rounded-2xl border border-gold-200 p-4 sm:grid-cols-[1fr_1fr_auto]">
            <input value={t.name} onChange={(e) => upd(i, "name", e.target.value)} placeholder="Customer name" className="input" />
            <input value={t.place ?? ""} onChange={(e) => upd(i, "place", e.target.value)} placeholder="City (optional)" className="input" />
            <button type="button" onClick={() => setTests((x) => x.filter((_, n) => n !== i))} className="rounded-lg p-2 text-ink/40 hover:text-maroon-600" aria-label="Remove testimonial">
              <Trash2 className="h-4 w-4" />
            </button>
            <textarea value={t.text} onChange={(e) => upd(i, "text", e.target.value)} placeholder="What they said" rows={2} className="input sm:col-span-3" />
          </div>
        ))}
      </section>

      {state?.error && <p className="rounded-xl bg-maroon-50 px-4 py-3 text-sm text-maroon-700">{state.error}</p>}
      {state?.ok && <p className="rounded-xl bg-leaf-500/10 px-4 py-3 text-sm font-medium text-leaf-700">Settings saved and live on the website.</p>}
      <button disabled={pending} className="btn-primary">
        <Save className="h-4 w-4" /> {pending ? "Saving…" : "Save settings"}
      </button>
    </form>
  );
}
