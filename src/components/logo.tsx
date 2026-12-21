import Image from "next/image";
import Link from "next/link";
import badge from "../../public/logo-badge.webp";

/** The Revati Art and Crafts badge, used exactly as supplied (background removed only). */
export function Logo({ light = false, className = "", imgClassName }: { light?: boolean; className?: string; imgClassName?: string }) {
  return (
    <Link href="/" className={`group inline-flex shrink-0 items-center ${className}`} aria-label="Revati Art and Crafts, home">
      <Image
        src={badge}
        alt="Revati Art and Crafts"
        priority
        sizes="240px"
        className={`w-auto transition-transform duration-500 group-hover:scale-[1.03] ${imgClassName ?? (light ? "h-24 drop-shadow-[0_6px_18px_rgba(0,0,0,.35)]" : "h-14 sm:h-[60px]")}`}
      />
    </Link>
  );
}
