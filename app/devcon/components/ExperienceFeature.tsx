"use client";

import Image from "next/image";
import { ArrowUpRight, ZoomIn } from "lucide-react";
import type { DevconEvent } from "../data";
import styles from "../devcon.module.css";

/* ─────────────────────────────────────────────
   Reusable featured experience — alternating
   editorial image + text composition.
   ───────────────────────────────────────────── */

export default function ExperienceFeature({
  event,
  number,
  reversed = false,
  onOpen,
}: {
  event: DevconEvent;
  number: string;
  reversed?: boolean;
  onOpen: (id: string) => void;
}) {
  // pick a couple of supporting images beyond the lead preview
  const lead = event.photos[0];
  const support = event.photos.slice(1, 3);

  return (
    <article className={`reveal ${styles.experience} ${reversed ? styles.experienceReversed : ""}`}>
      {/* ── Media composition ── */}
      <div className={styles.experienceMedia}>
        <button
          type="button"
          onClick={() => onOpen(lead.id)}
          aria-label={`Enlarge photograph: ${lead.caption}`}
          className={styles.experienceLeadButton}
        >
          <span className="relative block w-full h-full">
            <Image
              src={lead.src}
              alt={lead.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 45vw"
              className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
            />
          </span>
          <span className={styles.mediaZoom} aria-hidden="true">
            <ZoomIn className="h-3.5 w-3.5" />
            Enlarge
          </span>
        </button>

        {support.length > 0 ? (
          <div className={styles.experienceSupport}>
            {support.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpen(photo.id)}
                aria-label={`Enlarge photograph: ${photo.caption}`}
                className={styles.supportButton}
              >
                <span className="relative block w-full h-full">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, 20vw"
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                  />
                </span>
              </button>
            ))}
          </div>
        ) : null}

        <span className={styles.mediaNumber} aria-hidden="true">
          {number}
        </span>
      </div>

      {/* ── Content ── */}
      <div className={styles.experienceContent}>
        <p className={styles.experienceKicker}>
          <span className={styles.experienceNumber}>{number}</span>
          {event.kind}
        </p>

        <h3 className={styles.experienceTitle}>
          {event.title}
          {event.titleMuted ? (
            <span className={styles.experienceTitleMuted}> {event.titleMuted}</span>
          ) : null}
        </h3>

        <p className={styles.experienceTagline}>{event.tagline}</p>

        <dl className={styles.experienceMeta}>
          {event.details.map(({ label, value }) => (
            <div key={label} className="flex items-start gap-1.5">
              <dt className={styles.metaLabel}>{label}</dt>
              <dd className={styles.metaValue}>{value}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.experienceText}>
          {event.description.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        {event.quote ? (
          <blockquote className={styles.experienceQuote}>
            <p>{event.quote}</p>
          </blockquote>
        ) : null}

        {event.highlights && event.highlights.length > 0 ? (
          <ul className={styles.experienceHighlights}>
            {event.highlights.map((h) => (
              <li key={h}>
                <span className={styles.highlightDot} aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
        ) : null}

        <div className={styles.experienceTags}>
          {event.tags.map((t) => (
            <span key={t} className={styles.tag}>
              {t}
            </span>
          ))}
        </div>

        <div className={styles.experienceFooter}>
          {event.externalLinks?.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.externalLink}
            >
              {link.label}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}

          {event.certificateId ? (
            <button
              type="button"
              onClick={() => onOpen(event.certificateId!)}
              className={styles.externalLink}
            >
              View certificate
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
