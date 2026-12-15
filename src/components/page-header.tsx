import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Mandala } from "./icons";
import { Reveal } from "./motion";
import { getT } from "@/lib/lang";

export async function PageHeader({
  eyebrow,
  title,
  subtitle,
  crumbs = [],
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  crumbs?: { href?: string; label: string }[];
}) {
  const { t } = await getT();
  return (
    <section className="relative overflow-hidden">
      <div className="container-x relative py-14 text-center sm:py-20">
        <Mandala className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 animate-spin-slower text-gold-400/15" />
        <Reveal className="relative">
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-5 flex items-center justify-center gap-1 text-xs text-ink/50">
              <Link href="/" className="hover:text-maroon-700">
                {t("common.home")}
              </Link>
              {crumbs.map((c) => (
                <span key={c.label} className="flex items-center gap-1">
                  <ChevronRight className="h-3 w-3" />
                  {c.href ? (
                    <Link href={c.href} className="hover:text-maroon-700">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-maroon-700">{c.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          <h1 className="text-5xl font-bold leading-[1.02] sm:text-6xl">{title}</h1>
          {subtitle && <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink/65">{subtitle}</p>}
        </Reveal>
      </div>
      <div className="motif-border opacity-60" />
    </section>
  );
}
