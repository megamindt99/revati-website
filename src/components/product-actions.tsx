"use client";

import { Check, Copy, Plus, Share2, Truck } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { useSite } from "./providers";
import { WhatsAppButton } from "./whatsapp-button";
import { locProduct } from "@/lib/i18n";

export function ProductActions({ product: p }: { product: Product }) {
  const { add, has, t, lang } = useSite();
  const L = locProduct(p, lang);
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: `${L.name} (${p.code})`, text: L.shortDescription, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {}
  };

  return (
    <div className="space-y-3">
      <WhatsAppButton intent={{ type: "product", name: p.name, nameMr: p.nameMr, code: p.code }} className="btn-wa w-full py-4 text-base">
        {t("p.enquireFor", { code: p.code })}
      </WhatsAppButton>
      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => add({ id: p.id, slug: p.slug, code: p.code, name: p.name, nameMr: p.nameMr, image: p.images[0] ?? "" })} className="btn-outline py-3">
          {has(p.id) ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {has(p.id) ? t("p.added") : t("p.addToList")}
        </button>
        <button onClick={share} className="btn-outline py-3">
          {copied ? <Copy className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
          {copied ? t("p.copied") : t("p.share")}
        </button>
      </div>
      <WhatsAppButton
        intent={{ type: "delivery", name: p.name, nameMr: p.nameMr, code: p.code }}
        className="flex w-full items-center justify-center gap-2 rounded-full py-2 text-sm font-medium text-maroon-700 hover:underline"
        iconClassName="hidden"
      >
        <Truck className="h-4 w-4" /> {t("p.delivery")}
      </WhatsAppButton>
    </div>
  );
}
