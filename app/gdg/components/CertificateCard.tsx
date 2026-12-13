"use client";

import Image from "next/image";
import { ZoomIn } from "lucide-react";
import type { MediaItem } from "../data";
import styles from "../gdg.module.css";

/* ─────────────────────────────────────────────────────────────
   Reusable premium certificate card.
   Opens the shared accessible lightbox; original aspect ratio
   is preserved; image renders unmodified.
   ───────────────────────────────────────────────────────────── */

export default function CertificateCard({
  certificate,
  onOpen,
  aspectRatio = "2048 / 1448",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 560px",
  hint = "View full certificate",
  className = "",
  variant = "a",
  priority = false,
}: {
  certificate: MediaItem;
  onOpen: (id: string) => void;
  /** CSS aspect-ratio for the frame; matches the image's true ratio. */
  aspectRatio?: string;
  sizes?: string;
  hint?: string;
  className?: string;
  /** Distinct visual treatment. */
  variant?: "a" | "b";
  priority?: boolean;
}) {
  return (
    <figure className={`reveal-scale ${styles.certFigure} ${className}`}>
      <button
        type="button"
        onClick={() => onOpen(certificate.id)}
        aria-label={`${hint} in a larger preview: ${certificate.caption}`}
        className={`group block w-full ${styles.frame} ${styles.grainFrame} ${styles.certFrame} ${variant === "a" ? styles.variantA : styles.variantB}`}
      >
        <span
          className={`relative block w-full ${styles.certMat}`}
          style={{ aspectRatio }}
        >
          <Image
            src={certificate.src}
            alt={certificate.alt}
            fill
            sizes={sizes}
            priority={priority}
            className={styles.certImage}
          />
          <span className={styles.certZoomBadge} aria-hidden="true">
            <ZoomIn className="h-3.5 w-3.5" />
            {hint}
          </span>
        </span>
      </button>
      <figcaption className={styles.certCaption}>
        <span className="block text-sm font-semibold leading-snug text-ink">
          {certificate.caption}
        </span>
        <span className="mt-1 block text-xs leading-snug text-muted">{certificate.note}</span>
      </figcaption>
    </figure>
  );
}
