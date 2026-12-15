import { OrnamentDivider } from "./icons";
import { Reveal } from "./motion";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  const center = align === "center";
  return (
    <Reveal className={`mb-10 sm:mb-14 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && <p className={`eyebrow mb-2 ${light ? "text-gold-300" : ""}`}>{eyebrow}</p>}
      <h2 className={`text-4xl font-semibold leading-[1.05] sm:text-5xl ${light ? "text-cream-50" : ""}`}>{title}</h2>
      <OrnamentDivider className={`mt-5 ${center ? "" : "!justify-start"}`} />
      {subtitle && <p className={`mt-5 text-base leading-relaxed ${light ? "text-cream-200/80" : "text-ink/70"}`}>{subtitle}</p>}
    </Reveal>
  );
}
