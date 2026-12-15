import Link from "next/link";
import { LotusIcon } from "./icons";

export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="Revati Art and Crafts, home">
      <span
        className={`relative grid h-11 w-11 place-items-center rounded-full border transition-transform duration-500 group-hover:rotate-[20deg] ${
          light ? "border-gold-300/50 bg-maroon-700 text-gold-300" : "border-gold-300 bg-gradient-to-br from-maroon-600 to-maroon-800 text-gold-300"
        }`}
      >
        <LotusIcon className="h-6 w-7" />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-[1.6rem] font-bold tracking-tight ${light ? "text-cream-50" : "text-maroon-700"}`}>Revati</span>
        <span className={`block text-[0.62rem] font-medium uppercase tracking-[0.28em] ${light ? "text-gold-300" : "text-gold-600"}`}>Art and Crafts</span>
      </span>
    </Link>
  );
}
