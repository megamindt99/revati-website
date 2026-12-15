import Image from "next/image";

/**
 * Shows the whole photo inside any frame (never cropped). The empty space around it is filled
 * with a soft, blurred copy of the same photo so the frame always looks full.
 * The parent must be `relative` with a size (e.g. an aspect-ratio box).
 */
export function FitImage({
  src,
  alt,
  sizes,
  priority,
  className = "",
  backdrop = true,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Classes for the photo itself (hover zoom, opacity transitions…). */
  className?: string;
  /** Set false for very small thumbnails where a plain background is enough. */
  backdrop?: boolean;
}) {
  return (
    <>
      {backdrop && (
        <Image src={src} alt="" aria-hidden fill sizes="96px" className="scale-125 object-cover opacity-70 blur-2xl saturate-150" />
      )}
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-contain ${className}`} />
    </>
  );
}
