"use client";

import Image from "next/image";
import { FitImage } from "./fit-image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, ZoomIn } from "lucide-react";
import { Lightbox } from "./lightbox";
import { useSite } from "./providers";

export function ProductGallery({ images, name, code }: { images: string[]; name: string; code: string }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const list = images.length ? images : ["/og-image.jpg"];
  const { t } = useSite();
  // label each image by what it shows (file name), not by its position
  const labels = list.map((src) => t(/scene-/.test(src) ? "p.imgScene" : /closeup/.test(src) ? "p.img1" : /poster/.test(src) ? "p.img2" : "p.img0"));
  const alt = (i: number) => `${name} (${code}), ${labels[i]}`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  return (
    <div className="lg:sticky lg:top-24">
      <div
        className="group relative aspect-square cursor-zoom-in overflow-hidden rounded-[2rem] border border-gold-200 bg-cream-50 shadow-soft"
        onMouseMove={onMove}
        onMouseLeave={() => setZoom(null)}
        onClick={() => setLightbox(active)}
        role="button"
        tabIndex={0}
        aria-label={t("p.openViewer")}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setLightbox(active)}
      >
        <AnimatePresence mode="wait">
          <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
            <Image src={list[active]} alt="" aria-hidden fill sizes="96px" className={`scale-125 object-cover blur-2xl saturate-150 transition-opacity ${zoom ? "opacity-0" : "opacity-70"}`} />
            <Image
              src={list[active]}
              alt={alt(active)}
              fill
              priority
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-contain transition-transform duration-200 ease-out"
              style={zoom ? { transform: "scale(2.1)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
            />
          </motion.div>
        </AnimatePresence>
        <span className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-cream-50/90 px-3 py-1.5 text-xs font-medium text-maroon-700 shadow transition-opacity group-hover:opacity-0">
          <ZoomIn className="h-3.5 w-3.5" /> <span className="hidden sm:inline">{t("p.hoverZoom")}</span> {t("p.tapExpand")}
        </span>
        <span className="pointer-events-none absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-cream-50/90 text-maroon-700 opacity-0 shadow transition-opacity group-hover:opacity-100">
          <Expand className="h-4 w-4" />
        </span>
      </div>

      {list.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {list.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setActive(i)}
              className={`relative aspect-square overflow-hidden rounded-2xl border-2 transition ${
                i === active ? "border-maroon-600 shadow-soft" : "border-transparent opacity-70 hover:opacity-100"
              }`}
              aria-label={t("p.show", { label: labels[i] })}
              aria-current={i === active}
            >
              <FitImage src={src} alt="" sizes="120px" />
            </button>
          ))}
        </div>
      )}

      <Lightbox images={list.map((src, i) => ({ src, alt: alt(i) }))} index={lightbox} onClose={() => setLightbox(null)} onIndex={setLightbox} />
    </div>
  );
}
