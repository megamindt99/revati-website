import { colourHex, colourName } from "@/lib/colours";
import { translator, type Lang } from "@/lib/i18n";
import type { Availability } from "@/lib/types";

/** English labels (used by the admin panel) + styling. Public pages translate via the dictionary. */
export const AVAILABILITY: Record<Availability, { label: string; cls: string; dot: string }> = {
  in_stock: { label: "Available", cls: "bg-leaf-500/10 text-leaf-700", dot: "bg-leaf-500" },
  made_to_order: { label: "Made to Order", cls: "bg-gold-100 text-gold-800", dot: "bg-gold-500" },
  out_of_stock: { label: "Currently Unavailable", cls: "bg-maroon-100 text-maroon-700", dot: "bg-maroon-500" },
};

export function AvailabilityBadge({ value, lang = "en", className = "" }: { value: Availability; lang?: Lang; className?: string }) {
  const a = AVAILABILITY[value] ?? AVAILABILITY.in_stock;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${a.cls} ${className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${a.dot}`} />
      {translator(lang)(`avail.${value}`)}
    </span>
  );
}

export function Swatches({ colours, max = 8, size = "sm", lang = "en" }: { colours: string[]; max?: number; size?: "sm" | "lg"; lang?: Lang }) {
  const shown = colours.slice(0, max);
  const dim = size === "lg" ? "h-8 w-8" : "h-4 w-4";
  const names = colours.map((c) => colourName(c, lang));
  return (
    <div className={`flex flex-wrap items-center ${size === "lg" ? "gap-2.5" : "-space-x-1"}`} aria-label={`${translator(lang)("common.colours")}: ${names.join(", ")}`}>
      {shown.map((c) => (
        <span key={c} title={colourName(c, lang)} className={`${dim} rounded-full border-2 border-cream-50 shadow-sm ring-1 ring-black/10`} style={{ background: colourHex(c) }} />
      ))}
      {colours.length > max && <span className="pl-2 text-[11px] text-ink/50">+{colours.length - max}</span>}
    </div>
  );
}

export function PriceOnEnquiry({ lang = "en", className = "" }: { lang?: Lang; className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-1.5 font-display text-lg font-semibold italic text-maroon-700 ${className}`}>
      {translator(lang)("common.price")}
    </span>
  );
}
