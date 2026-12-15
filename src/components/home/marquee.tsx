import { LotusIcon } from "../icons";

const ITEMS = [
  "Handmade Fur Wool Rangoli",
  "हाताने बनवलेली फर वूल रांगोळी",
  "Reusable & Long Lasting",
  "Perfect for Pooja & Festivals",
  "पुन्हा वापरता येणारी",
  "Ideal Gift Option",
  "Crafted at Home with Love",
  "प्रेमाने तयार केलेली",
];

export function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-gold-400/40 bg-maroon-800 py-4 text-cream-100" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className={`text-lg ${/[ऀ-ॿ]/.test(t) ? "font-deva text-gold-300" : "font-display italic"}`}>{t}</span>
            <LotusIcon className="h-4 w-6 text-gold-400" />
          </span>
        ))}
      </div>
    </div>
  );
}
