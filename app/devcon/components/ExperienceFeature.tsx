"use client";

import Image from "next/image";
import { ArrowUpRight, ZoomIn } from "lucide-react";
import type { DevconEvent } from "../data";
import styles from "../devcon.module.css";

/* ─────────────────────────────────────────────
   SECTION 06 — Supporting DEVCON experiences.
   Alternating editorial image + text layout for
   Camp Run, CORE-AI, and MUG Manila.
   ───────────────────────────────────────────── */

export default function ExperienceFeature({
  event,
  number,
  delay = 1,
  reversed = false,
  onOpen,
}: {
  event: DevconEvent;
  number: string;
  delay?: number;
  reversed?: boolean;
  onOpen: (id: string) => void;
}) {
  const lead = event.photos[0];
  const support = event.photos.slice(1, 3);

  return (
    <article
      className={`${reversed ? "reveal-right" : "reveal-left"} delay-${delay} ${styles.experience} ${reversed ? styles.experienceReversed : ""}`}
    >
      <div className={styles.experienceMedia}>
        {lead ? (
          <button
            type="button"
            onClick={() => onOpen(lead.id)}
            aria-label={`Enlarge photograph ${number}: ${lead.caption}`}
            className={styles.experienceLeadButton}
          >
            <span className={styles.experienceLeadImage}>
              <Image
                src={lead.src}
                alt={lead.alt}
                fill
                sizes="(max-width: 900px) 92vw, 45vw"
                className="object-cover"
              />
            </span>
            <span className={styles.mediaZoom} aria-hidden="true">
              <ZoomIn className="h-3.5 w-3.5" />
              Enlarge
            </span>
            <span className={styles.mediaNumber} aria-hidden="true">
              {number}
            </span>
          </button>
        ) : (
          <div className={styles.experiencePlaceholder}>
            <span className={styles.mediaNumber} aria-hidden="true">
              {number}
            </span>
            <div className={styles.placeholderBody}>
              <span className={styles.placeholderKicker}>{event.kind}</span>
              <span className={styles.placeholderTitle}>
                {event.title}
                {event.titleMuted ? <span> {event.titleMuted}</span> : null}
              </span>
              <span className={styles.placeholderNote}>
                Official event photographs and documentation will be added here.
              </span>
            </div>
            <span className={styles.placeholderOrg}>
              {event.organizers ?? "DEVCON Manila"}
            </span>
          </div>
        )}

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
                <span className={styles.supportImage}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 900px) 44vw, 20vw"
                    className="object-cover"
                  />
                </span>
              </button>
            ))}
          </div>
        ) : null}
      </div>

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
            <div key={label} className={styles.experienceMetaRow}>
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
            {event.highlights.map((highlight) => (
              <li key={highlight}>
                <span className={styles.highlightDot} aria-hidden="true" />
                {highlight}
              </li>
            ))}
          </ul>
        ) : null}

        <div className={styles.experienceTags}>
          {event.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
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
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}

          {event.certificateId ? (
            <button
              type="button"
              onClick={() => onOpen(event.certificateId!)}
              className={styles.externalLink}
            >
              View certificate
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
