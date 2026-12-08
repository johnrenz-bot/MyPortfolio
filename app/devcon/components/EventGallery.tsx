"use client";

import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { GALLERY_PHOTOS } from "../data";
import styles from "../devcon.module.css";

/* ─────────────────────────────────────────────
   SECTION 04 — Event & activity gallery.
   Masonry-style mixed proportions, hover zoom,
   lightbox, captions, accessible labels.
   ───────────────────────────────────────────── */

export default function EventGallery({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div className={styles.galleryGrid}>
      {GALLERY_PHOTOS.map((photo, i) => (
        <figure
          key={photo.id}
          className={`reveal delay-${(i % 4) + 1} ${styles.galleryItem}`}
        >
          <button
            type="button"
            onClick={() => onOpen(photo.id)}
            aria-label={`Enlarge photograph: ${photo.caption}`}
            className={styles.galleryButton}
          >
            <span
              className="relative block w-full"
              style={{ aspectRatio: `${photo.w} / ${photo.h}` }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
              />
            </span>
            <span className={styles.mediaZoom} aria-hidden="true">
              <ZoomIn className="h-3.5 w-3.5" />
              Enlarge
            </span>
          </button>
          <figcaption className={styles.galleryCaption}>
            <span className="block text-sm font-semibold leading-snug">{photo.caption}</span>
            <span className="mt-0.5 block text-xs leading-snug" style={{ color: "var(--d-muted-2)" }}>
              {photo.note ?? photo.group}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
