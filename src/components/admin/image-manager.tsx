"use client";

import Image from "next/image";
import { FitImage } from "../fit-image";
import { useRef, useState, useTransition } from "react";
import { ArrowLeft, ArrowRight, ImagePlus, Loader2, Star, X } from "lucide-react";
import { uploadImagesAction } from "@/lib/actions";

/** Multi-image uploader with reorder/remove. The first image is the cover. */
export function ImageManager({
  value,
  onChange,
  folder,
  max = 12,
  label = "Images",
  hint = "JPG, PNG or WebP photos. They are resized and optimised automatically. The first image is used as the cover.",
}: {
  value: string[];
  onChange: (v: string[]) => void;
  folder: string;
  max?: number;
  label?: string;
  hint?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const [drag, setDrag] = useState(false);

  const upload = (files: FileList | File[]) => {
    const list = Array.from(files).slice(0, max - value.length);
    if (!list.length) return;
    setError("");
    start(async () => {
      // One image per request, shrunk in the browser first: keeps every request well under
      // hosting limits (Netlify/Vercel functions accept ~4.5–6 MB) even for large phone photos.
      const urls: string[] = [];
      for (const f of list) {
        const fd = new FormData();
        fd.set("folder", folder);
        fd.append("files", await shrink(f));
        const res = await uploadImagesAction(fd);
        urls.push(...res.urls);
        if (res.error) {
          setError(res.error);
          break;
        }
      }
      if (urls.length) onChange([...value, ...urls]);
    });
  };

  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <div>
      <p className="label">{label}</p>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5">
        {value.map((src, i) => (
          <div key={src + i} className="group relative aspect-square overflow-hidden rounded-xl border border-gold-200 bg-cream-100">
            <FitImage src={src} alt="" sizes="160px" />
            {i === 0 && (
              <span className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded-full bg-maroon-700 px-2 py-0.5 text-[10px] font-semibold text-gold-200">
                <Star className="h-3 w-3" /> Cover
              </span>
            )}
            <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-black/60 to-transparent p-1.5 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
              <div className="flex gap-1">
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-ink disabled:opacity-30" aria-label="Move left">
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === value.length - 1} className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-ink disabled:opacity-30" aria-label="Move right">
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <button type="button" onClick={() => onChange(value.filter((_, k) => k !== i))} className="grid h-7 w-7 place-items-center rounded-full bg-maroon-600 text-white" aria-label="Remove image">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
        {value.length < max && (
          <button
            type="button"
            onClick={() => input.current?.click()}
            onDragOver={(e) => (e.preventDefault(), setDrag(true))}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);
              upload(e.dataTransfer.files);
            }}
            disabled={pending}
            className={`flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed text-xs font-medium transition ${
              drag ? "border-maroon-500 bg-maroon-50 text-maroon-700" : "border-gold-300 text-ink/55 hover:border-maroon-400 hover:text-maroon-700"
            }`}
          >
            {pending ? <Loader2 className="h-6 w-6 animate-spin" /> : <ImagePlus className="h-6 w-6" />}
            {pending ? "Uploading…" : "Add images"}
          </button>
        )}
      </div>
      <input ref={input} type="file" accept="image/*" multiple hidden onChange={(e) => (e.target.files && upload(e.target.files), (e.target.value = ""))} />
      <p className="mt-2 text-xs text-ink/50">{hint}</p>
      {error && <p className="mt-1 text-xs font-medium text-maroon-600">{error}</p>}
    </div>
  );
}

/** Downscales an image in the browser to at most 2000px (JPEG, high quality). Falls back to the original file. */
async function shrink(file: File): Promise<File> {
  const LIMIT = 2000;
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, LIMIT / Math.max(bmp.width, bmp.height));
    if (scale === 1 && file.size < 3 * 1024 * 1024) return file;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.9));
    return blob ? new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }) : file;
  } catch {
    return file;
  }
}
