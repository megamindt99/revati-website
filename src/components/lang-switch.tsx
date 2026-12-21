"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { motion } from "framer-motion";
import { LANG_COOKIE, type Lang } from "@/lib/i18n";
import { useSite } from "./providers";

const OPTIONS: { v: Lang; label: string; full: string }[] = [
  { v: "en", label: "EN", full: "English" },
  { v: "mr", label: "मराठी", full: "मराठी" },
];

/** English / Marathi toggle. Stores the choice in a cookie and re-renders the page in that language. */
export function LangSwitch({ id = "lang", className = "" }: { id?: string; className?: string }) {
  const { lang, t } = useSite();
  const router = useRouter();
  const [pending, start] = useTransition();

  const choose = (v: Lang) => {
    if (v === lang) return;
    document.cookie = `${LANG_COOKIE}=${v}; path=/; max-age=31536000; samesite=lax`;
    start(() => router.refresh());
  };

  return (
    <div
      role="radiogroup"
      aria-label={t("lang.label")}
      className={`relative inline-flex items-center rounded-full border border-maroon-700/15 bg-cream-50 p-1 text-sm font-semibold ${pending ? "opacity-70" : ""} ${className}`}
    >
      {OPTIONS.map((o) => {
        const active = lang === o.v;
        return (
          <button
            key={o.v}
            role="radio"
            aria-checked={active}
            aria-label={o.full}
            lang={o.v}
            onClick={() => choose(o.v)}
            className={`relative rounded-full px-3.5 py-1.5 transition-colors ${active ? "text-cream-50" : "text-maroon-700/70 hover:text-maroon-700"} ${o.v === "mr" ? "font-deva text-[0.95rem] font-normal" : ""}`}
          >
            {active && <motion.span layoutId={`${id}-pill`} className="absolute inset-0 rounded-full bg-maroon-700" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
