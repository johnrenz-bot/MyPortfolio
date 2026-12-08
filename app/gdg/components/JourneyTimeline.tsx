"use client";

import Image from "next/image";
import { ArrowUpRight, ZoomIn } from "lucide-react";
import { JOURNEY, MEDIA, mediaIndex, type JourneyEntry } from "../data";
import styles from "../gdg.module.css";

/* ─────────────────────────────────────────────────────────────
   SECTION 05 — DEVELOPER COMMUNITY TIMELINE
   Verified events only; related certificates per entry.
   ───────────────────────────────────────────────────────────── */

export function TimelineEntry({
  entry,
  index,
  onOpen,
}: {
  entry: JourneyEntry;
  index: number;
  onOpen: (id: string) => void;
}) {
  const kindClass = entry.kind === "devfest" ? styles.devfest : styles.cloud;
  const certificate = MEDIA[mediaIndex(entry.certificateId)];
  const aspectRatio = entry.kind === "devfest" ? "2048 / 1448" : "3000 / 1688";

  return (
    <li className={`reveal delay-${(index % 4) + 1} ${styles.journeyItem} ${kindClass}`}>
      {/* node */}
      <span className={styles.journeyNode} aria-hidden="true" />

      <article className={styles.journeyCard}>
        <div className={styles.journeyMain}>
          <time className={styles.journeyDate} dateTime={entry.isoDate}>
            {entry.date}
          </time>

          <div className="mt-4">
            <h3 className={styles.journeyTitle}>{entry.title}</h3>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className={styles.journeyType}>{entry.typeLabel}</span>
          </div>

          <p className={styles.journeyDescription}>{entry.description}</p>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <a href={entry.href} className={`group ${styles.journeyLink}`}>
              {entry.hrefLabel}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <button
              type="button"
              onClick={() => onOpen(entry.certificateId)}
              className={`group ${styles.journeyLink}`}
            >
              Related certificate
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* related certificate */}
        {certificate ? (
          <button
            type="button"
            onClick={() => onOpen(entry.certificateId)}
            aria-label={`View related certificate: ${certificate.caption}`}
            className={styles.journeyCert}
          >
            <span className="relative block w-full" style={{ aspectRatio }}>
              <Image
                src={certificate.src}
                alt={certificate.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 320px"
                className="object-contain"
              />
            </span>
          </button>
        ) : null}
      </article>
    </li>
  );
}

export default function JourneyTimeline({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div className={styles.journey}>
      <ol className={styles.journeyList}>
        {JOURNEY.map((entry, index) => (
          <TimelineEntry key={entry.id} entry={entry} index={index} onOpen={onOpen} />
        ))}
      </ol>
    </div>
  );
}
