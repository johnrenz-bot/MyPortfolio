"use client";

import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { mediaIndex, type MediaItem } from "../data";
import styles from "../gdg.module.css";

export default function PhotoTile({
  photo,
  ratio,
  sizes,
  onOpen,
  indexed = true,
  priority = false,
  className = "",
}: {
  photo: MediaItem;
  ratio: string;
  sizes: string;
  onOpen: (id: string) => void;
  indexed?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const number = mediaIndex(photo.id);

  return (
    <figure className={`reveal ${className}`}>
      <button
        type="button"
        onClick={() => onOpen(photo.id)}
        aria-label={`Open image: ${photo.caption}`}
        className={`group relative block w-full overflow-hidden border border-line bg-surface text-left transition-[border-color,transform] duration-500 hover:border-line-strong focus-visible:border-ink ${styles.frame} ${styles.grainFrame}`}
      >
        <span className={`relative block w-full ${ratio}`}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            priority={priority}
            loading={priority ? "eager" : undefined}
            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.035]"
          />
        </span>
        <span
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />
        <span
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-white/25 bg-black/35 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          aria-hidden="true"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </span>
      </button>
      <figcaption className="flex items-start gap-3 pt-3">
        {indexed ? (
          <span className="mt-0.5 shrink-0 font-mono text-[10px] tracking-wider text-muted">
            {String(number + 1).padStart(2, "0")}
          </span>
        ) : null}
        <span>
          <span className="block text-sm font-semibold leading-snug text-ink">{photo.caption}</span>
          <span className="mt-0.5 block text-xs leading-snug text-muted">{photo.note}</span>
        </span>
      </figcaption>
    </figure>
  );
}
