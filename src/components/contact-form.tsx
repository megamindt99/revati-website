"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useWhatsApp } from "./whatsapp-button";
import { WhatsAppIcon } from "./icons";
import type { EnquiryType } from "@/lib/types";
import type { TKey } from "@/lib/i18n";
import { useSite } from "./providers";

const TOPICS: { v: EnquiryType; k: TKey }[] = [
  { v: "general", k: "float.general" },
  { v: "custom", k: "float.custom" },
  { v: "delivery", k: "float.delivery" },
  { v: "product", k: "form.topic.product" },
];

export function ContactForm({ products }: { products: { code: string; name: string }[] }) {
  const { href } = useWhatsApp();
  const { t } = useSite();
  const [topic, setTopic] = useState<EnquiryType>("general");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    const city = String(f.get("city") || "").trim();
    const message = String(f.get("message") || "").trim();
    const code = String(f.get("product") || "");
    const product = products.find((p) => p.code === code);
    if (!name) return setError(t("form.errName"));
    if (phone && !/^[+\d\s-]{8,16}$/.test(phone)) return setError(t("form.errPhone"));

    const tp = TOPICS.find((x) => x.v === topic);
    const topicLabel = tp ? t(tp.k) : "";
    const fullMessage = [
      `${t("form.lineType")}: ${topicLabel}`,
      product ? `${t("form.product")}: ${product.name} (${product.code})` : "",
      phone ? `${t("form.linePhone")}: ${phone}` : "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    // open the window synchronously so mobile browsers don't block it as a popup
    const win = window.open("", "_blank");
    setBusy(true);
    try {
      await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: topic === "product" ? "product" : "contact", name, phone, city, message: fullMessage, productCode: product?.code, productName: product?.name, source: "/contact" }),
      });
    } catch {}
    setBusy(false);
    const url = href({ type: "contact", name, city, message: fullMessage });
    if (win) win.location.href = url;
    else window.location.href = url;
    setSent(true);
  }

  if (sent)
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="card p-10 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-leaf-500" />
        <h3 className="mt-4 text-3xl font-semibold">{t("form.thanks")}</h3>
        <p className="mt-2 text-ink/65">{t("form.thanksText")}</p>
        <button onClick={() => setSent(false)} className="btn-outline mt-6">
          {t("form.another")}
        </button>
      </motion.div>
    );

  return (
    <form onSubmit={submit} className="card space-y-5 p-6 sm:p-9" noValidate>
      <div>
        <p className="label">{t("form.interested")}</p>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((x) => (
            <button
              type="button"
              key={x.v}
              onClick={() => setTopic(x.v)}
              aria-pressed={topic === x.v}
              className={`rounded-full px-4 py-2 text-sm transition ${topic === x.v ? "bg-maroon-700 text-cream-50" : "bg-cream-100 text-ink/70 ring-1 ring-gold-200 hover:text-maroon-700"}`}
            >
              {t(x.k)}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label>
          <span className="label">{t("form.name")}</span>
          <input name="name" className="input" autoComplete="name" required maxLength={80} />
        </label>
        <label>
          <span className="label">{t("form.phone")}</span>
          <input name="phone" className="input" autoComplete="tel" inputMode="tel" maxLength={16} placeholder="+91" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label>
          <span className="label">{t("form.city")}</span>
          <input name="city" className="input" autoComplete="address-level2" maxLength={60} />
        </label>
        {topic === "product" && (
          <label>
            <span className="label">{t("form.product")}</span>
            <select name="product" className="input">
              {products.map((p) => (
                <option key={p.code} value={p.code}>
                  {p.code}: {p.name}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <label className="block">
        <span className="label">{t("form.message")}</span>
        <textarea
          name="message"
          rows={4}
          className="input resize-none"
          maxLength={1500}
          placeholder={topic === "custom" ? t("form.phCustom") : t("form.phDefault")}
        />
      </label>
      {error && <p className="text-sm font-medium text-maroon-600" role="alert">{error}</p>}
      <button type="submit" disabled={busy} className="btn-wa w-full py-4 text-base">
        <WhatsAppIcon className="h-5 w-5" /> {busy ? t("form.opening") : t("form.send")}
      </button>
      <p className="text-center text-xs text-ink/50">{t("form.note")}</p>
    </form>
  );
}
