"use client";

import { FitImage } from "../fit-image";
import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { ExternalLink, Pencil, Search, Star, Trash2 } from "lucide-react";
import type { Availability, Category, Product } from "@/lib/types";
import { deleteProductAction, quickUpdateProductAction } from "@/lib/actions";
import { AVAILABILITY } from "../product-bits";

export function ProductTable({ products, categories }: { products: Product[]; categories: Category[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [pending, start] = useTransition();
  const catName = Object.fromEntries(categories.map((c) => [c.id, c.name]));

  const list = useMemo(
    () =>
      products.filter(
        (p) => (!cat || p.categoryId === cat) && (!q || `${p.code} ${p.name} ${p.tags.join(" ")}`.toLowerCase().includes(q.toLowerCase()))
      ),
    [products, q, cat]
  );

  return (
    <div className={`mt-6 ${pending ? "opacity-70" : ""}`}>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by code or name" className="input !pl-9" aria-label="Search products" />
        </label>
        <select value={cat} onChange={(e) => setCat(e.target.value)} className="input sm:w-64" aria-label="Filter by category">
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="border-b border-gold-200 text-left text-xs uppercase tracking-wider text-ink/50">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">Category</th>
              <th className="p-4">Availability</th>
              <th className="p-4 text-center">Featured</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gold-200/50">
            {list.map((p) => (
              <tr key={p.id} className="hover:bg-gold-50/50">
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-cream-200">
                      {p.images[0] && <FitImage src={p.images[0]} alt="" sizes="48px" />}
                    </span>
                    <span>
                      <span className="block text-xs font-bold text-gold-600">{p.code}</span>
                      <span className="block font-medium text-maroon-800">{p.name}</span>
                    </span>
                  </div>
                </td>
                <td className="p-3 text-ink/70">{catName[p.categoryId] ?? <em className="text-maroon-500">Uncategorised</em>}</td>
                <td className="p-3">
                  <select
                    value={p.availability}
                    onChange={(e) => start(() => quickUpdateProductAction(p.id, { availability: e.target.value as Availability }))}
                    className="rounded-lg border border-gold-200 bg-white px-2 py-1.5 text-xs"
                    aria-label={`Availability of ${p.name}`}
                  >
                    {Object.entries(AVAILABILITY).map(([k, v]) => (
                      <option key={k} value={k}>{v.label}</option>
                    ))}
                  </select>
                </td>
                <td className="p-3 text-center">
                  <button
                    onClick={() => start(() => quickUpdateProductAction(p.id, { featured: !p.featured }))}
                    className={`rounded-full p-2 ${p.featured ? "text-gold-500" : "text-ink/25 hover:text-gold-400"}`}
                    aria-label={p.featured ? "Unfeature" : "Feature on homepage"}
                    aria-pressed={p.featured}
                  >
                    <Star className="h-5 w-5" fill={p.featured ? "currentColor" : "none"} />
                  </button>
                </td>
                <td className="p-3">
                  <div className="flex justify-end gap-1">
                    <a href={`/shop/${p.slug}`} target="_blank" className="rounded-lg p-2 text-ink/50 hover:bg-gold-100 hover:text-maroon-700" aria-label="View on website">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <Link href={`/admin/products/${p.id}`} className="rounded-lg p-2 text-ink/50 hover:bg-gold-100 hover:text-maroon-700" aria-label={`Edit ${p.name}`}>
                      <Pencil className="h-4 w-4" />
                    </Link>
                    <button
                      onClick={() => confirm(`Delete ${p.code} ${p.name}? This cannot be undone.`) && start(() => deleteProductAction(p.id))}
                      className="rounded-lg p-2 text-ink/50 hover:bg-maroon-50 hover:text-maroon-600"
                      aria-label={`Delete ${p.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-ink/50">No products found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
