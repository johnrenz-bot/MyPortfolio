"use client";

import Image from "next/image";
import { Camera, Check, ZoomIn } from "lucide-react";
import {
  HOUR_OF_AI_CERTIFICATE,
  HOUR_OF_AI_PHOTOS,
  HOUR_OF_AI_PENDING,
} from "../data";
import styles from "../devcon.module.css";

/* ─────────────────────────────────────────────
   SECTION 04 — Event documentation.
   The real Code.org certificate plus reserved slots
   for the official event photographs. No stock
   images and no fabricated event photography.
   ───────────────────────────────────────────── */

const SLOT_COUNT = 6;

export default function HourOfAiDocumentation({
  onOpen,
}: {
  onOpen: (id: string) => void;
}) {
  const remainingSlots = Math.max(0, SLOT_COUNT - HOUR_OF_AI_PHOTOS.length);
  const pending = HOUR_OF_AI_PENDING.slice(0, remainingSlots);

  return (
    <div className={styles.docPanel}>
      <div className={styles.docLayout}>
        <figure className={`reveal ${styles.docCert}`}>
          <button
            type="button"
            onClick={() => onOpen(HOUR_OF_AI_CERTIFICATE.id)}
            className={styles.docCertFrame}
            aria-label="View the Code.org AI for Oceans certificate in a larger preview"
          >
            <span
              className={styles.docCertImage}
              style={{
                aspectRatio: `${HOUR_OF_AI_CERTIFICATE.w} / ${HOUR_OF_AI_CERTIFICATE.h}`,
              }}
            >
              <Image
                src={HOUR_OF_AI_CERTIFICATE.src}
                alt={HOUR_OF_AI_CERTIFICATE.alt}
                fill
                sizes="(max-width: 900px) 92vw, 480px"
                className="object-contain"
              />
            </span>
            <span className={styles.certZoom} aria-hidden="true">
              <ZoomIn className="h-3.5 w-3.5" />
              View full certificate
            </span>
          </button>

          <figcaption className={styles.docCertCaption}>
            <span className={styles.docCertTitle}>Code.org Certificate of Completion</span>
            <span className={styles.docCertSub}>
              AI for Oceans – Hour of Code · Issued by Code.org
            </span>
            <span className={styles.docCertNote}>
              This is an official Code.org certificate for activity completion. It is not a
              DEVCON-issued volunteer certificate.
            </span>
          </figcaption>
        </figure>

        <div className={`reveal delay-1 ${styles.docCopy}`}>
          <p className={styles.docKicker}>Documentation status</p>
          <h3 className={styles.docTitle}>
            The certificate is here. The photographs are still on their way.
          </h3>
          <p>
            Official Hour of AI event photographs have not been published or provided by
            DEVCON yet. Rather than use stock images or stand-ins, this gallery keeps a place
            ready for the real documentation.
          </p>

          <ul className={styles.docList}>
            <li>
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              Official session photographs
            </li>
            <li>
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              Captions and event context
            </li>
            <li>
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              Supporting documents, when available
            </li>
          </ul>

          <p className={styles.docStatus}>
            <span className={styles.docStatusDot} aria-hidden="true" />
            Gallery status: awaiting official photographs
          </p>
        </div>
      </div>

      <div className={styles.pendingSection}>
        <div className={styles.pendingHeader}>
          <h3 className={styles.pendingTitle}>Hour of AI photo gallery</h3>
          <p className={styles.pendingNote}>
            Reserved slots for the official event photographs
          </p>
        </div>

        <div className={styles.pendingGrid}>
          {HOUR_OF_AI_PHOTOS.map((photo, i) => (
            <figure
              key={photo.id}
              className={`reveal delay-${(i % 4) + 1} ${styles.pendingPhoto}`}
            >
              <button
                type="button"
                onClick={() => onOpen(photo.id)}
                className={styles.pendingPhotoButton}
                aria-label={`Enlarge photograph: ${photo.caption}`}
              >
                <span
                  className={styles.pendingPhotoImage}
                  style={{ aspectRatio: `${photo.w} / ${photo.h}` }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                    className="object-cover"
                  />
                </span>
                <span className={styles.certZoom} aria-hidden="true">
                  <ZoomIn className="h-3.5 w-3.5" />
                  Enlarge
                </span>
              </button>
              <figcaption className={styles.pendingPhotoCaption}>
                <span>{photo.caption}</span>
                <span className={styles.pendingPhotoNote}>{photo.note ?? photo.group}</span>
              </figcaption>
            </figure>
          ))}

          {pending.map((slot) => (
            <div key={slot.id} className={styles.pendingCard} style={{ aspectRatio: slot.aspect }}>
              <div className={styles.pendingTop}>
                <span className={styles.pendingIndex}>Photo slot</span>
                <span className={styles.pendingIcon} aria-hidden="true">
                  <Camera className="h-4 w-4" />
                </span>
              </div>
              <div>
                <p className={styles.pendingLabel}>{slot.label}</p>
                <p className={styles.pendingCaption}>{slot.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
