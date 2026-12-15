"use client";

import { useMemo, useState, useTransition } from "react";
import { Download, Trash2 } from "lucide-react";
import type { Enquiry, EnquiryStatus } from "@/lib/types";
import { deleteEnquiryAction, updateEnquiryAction } from "@/lib/actions";
import { WhatsAppIcon } from "../icons";

const STATUSES: { v: EnquiryStatus; label: string; cls: string }[] = [
  { v: "new", label: "New", cls: "bg-rani-500/10 text-rani-600" },
  { v: "contacted", label: "Contacted", cls: "bg-gold-100 text-gold-800" },
  { v: "converted", label: "Order placed", cls: "bg-leaf-500/10 text-leaf-700" },
  { v: "closed", label: "Closed", cls: "bg-cream-200 text-ink/60" },
];

const TYPE_LABEL: Record<string, string> = {
  product: "Product",
  general: "General",
  custom: "Custom order",
  delivery: "Delivery & pricing",
  cart: "Enquiry list",
  contact: "Contact form",
};

export function EnquiryTable({ enquiries, initialStatus }: { enquiries: Enquiry[]; initialStatus?: string }) {
  const [status, setStatus] = useState(initialStatus ?? "");
  const [type, setType] = useState("");
  const [pending, start] = useTransition();

  const list = useMemo(() => enquiries.filter((e) => (!status || e.status === status) && (!type || e.type === type)), [enquiries, status, type]);

  const exportCsv = () => {
    const rows = [["Date", "Type", "Status", "Product code", "Product", "Items", "Name", "Phone", "City", "Message", "Page", "Notes"]];
    for (const e of list)
      rows.push([
        new Date(e.createdAt).toLocaleString("en-IN"),
        TYPE_LABEL[e.type] ?? e.type,
        e.status,
        e.productCode ?? "",
        e.productName ?? "",
        (e.items ?? []).map((i) => `${i.code} x${i.qty}`).join("; "),
        e.name ?? "",
        e.phone ?? "",
        e.city ?? "",
        e.message,
        e.source,
        e.notes ?? "",
      ]);
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv" }));
    a.download = `revati-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <div className={pending ? "opacity-70" : ""}>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {[{ v: "", label: "All" }, ...STATUSES].map((s) => (
          <button
            key={s.v}
            onClick={() => setStatus(s.v)}
            className={`rounded-full px-4 py-1.5 text-sm ${status === s.v ? "bg-maroon-700 text-cream-50" : "bg-cream-50 ring-1 ring-gold-200"}`}
          >
            {s.label} ({s.v ? enquiries.filter((e) => e.status === s.v).length : enquiries.length})
          </button>
        ))}
        <select value={type} onChange={(e) => setType(e.target.value)} className="input !w-auto !py-1.5" aria-label="Filter by type">
          <option value="">All types</option>
          {Object.entries(TYPE_LABEL).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
        <button onClick={exportCsv} className="btn-outline ml-auto !py-1.5">
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>

      {list.length === 0 ? (
        <div className="card p-10 text-center text-ink/55">No enquiries here yet.</div>
      ) : (
        <ul className="space-y-3">
          {list.map((e) => {
            const st = STATUSES.find((s) => s.v === e.status) ?? STATUSES[0];
            const phoneDigits = e.phone?.replace(/\D/g, "");
            const waTo = phoneDigits ? (phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits) : "";
            return (
              <li key={e.id} className="card p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${st.cls}`}>{st.label}</span>
                      <span className="rounded-full bg-cream-200 px-2.5 py-0.5 text-[11px] font-medium">{TYPE_LABEL[e.type] ?? e.type}</span>
                      <span className="text-xs text-ink/50">{new Date(e.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</span>
                    </div>
                    <p className="mt-2 font-semibold text-maroon-800">
                      {e.productName ? `${e.productName} (${e.productCode})` : e.items?.length ? "Enquiry list" : e.name || "WhatsApp click from website"}
                    </p>
                    {e.items?.length ? (
                      <ul className="mt-1 text-sm text-ink/70">
                        {e.items.map((i) => (
                          <li key={i.code}>
                            {i.code} {i.name} × {i.qty}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {(e.name || e.phone || e.city) && (
                      <p className="mt-1 text-sm text-ink/70">{[e.name, e.phone, e.city].filter(Boolean).join(" · ")}</p>
                    )}
                    {e.message && <p className="mt-2 whitespace-pre-line rounded-xl bg-cream-100 p-3 text-sm text-ink/75">{e.message}</p>}
                    <p className="mt-2 text-xs text-ink/40">From page: {e.source || "n/a"}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {waTo && (
                      <a href={`https://wa.me/${waTo}`} target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full bg-[#1faa53] text-white" aria-label="Reply on WhatsApp">
                        <WhatsAppIcon className="h-4 w-4" />
                      </a>
                    )}
                    <select
                      value={e.status}
                      onChange={(ev) => start(() => updateEnquiryAction(e.id, { status: ev.target.value as EnquiryStatus }))}
                      className="rounded-lg border border-gold-200 bg-white px-2 py-1.5 text-sm"
                      aria-label="Update status"
                    >
                      {STATUSES.map((s) => (
                        <option key={s.v} value={s.v}>{s.label}</option>
                      ))}
                    </select>
                    <button
                      onClick={() => confirm("Delete this enquiry?") && start(() => deleteEnquiryAction(e.id))}
                      className="rounded-lg p-2 text-ink/40 hover:bg-maroon-50 hover:text-maroon-600"
                      aria-label="Delete enquiry"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <input
                  defaultValue={e.notes}
                  placeholder="Add a private note (press Enter to save)…"
                  onKeyDown={(ev) => {
                    if (ev.key === "Enter") start(() => updateEnquiryAction(e.id, { notes: ev.currentTarget.value }));
                  }}
                  onBlur={(ev) => ev.currentTarget.value !== (e.notes ?? "") && start(() => updateEnquiryAction(e.id, { notes: ev.currentTarget.value }))}
                  className="input mt-3 !py-2 text-xs"
                  aria-label="Private note"
                />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
