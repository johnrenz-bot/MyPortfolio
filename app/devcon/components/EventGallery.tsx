"use client";

import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { GALLERY_PHOTOS } from "../data";
import styles from "../devcon.module.css";

/* Verified photographs from other DEVCON activities. The Hour of AI
   gallery lives separately because its official photos are pending. */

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
              className={styles.galleryImage}
              style={{ aspectRatio: `${photo.w} / ${photo.h}` }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                className="object-cover"
              />
            </span>
            <span className={styles.mediaZoom} aria-hidden="true">
              <ZoomIn className="h-3.5 w-3.5" />
              Enlarge
            </span>
          </button>

          <figcaption className={styles.galleryCaption}>
            <span className={styles.galleryCaptionTitle}>{photo.caption}</span>
            <span className={styles.galleryCaptionNote}>{photo.note ?? photo.group}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
