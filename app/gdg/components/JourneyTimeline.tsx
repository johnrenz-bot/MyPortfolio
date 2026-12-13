"use client";

import { ArrowUpRight } from "lucide-react";
import { JOURNEY, type JourneyEntry } from "../data";
import styles from "../gdg.module.css";

/* ─────────────────────────────────────────────────────────────
   SECTION 05 — DEVELOPER COMMUNITY TIMELINE
   Verified events only. Certificate artwork stays with the
   event sections; each entry links back to the event detail.
   ───────────────────────────────────────────────────────────── */

export function TimelineEntry({
  entry,
  index,
}: {
  entry: JourneyEntry;
  index: number;
}) {
  const kindClass = entry.kind === "devfest" ? styles.devfest : styles.cloud;

  return (
    <li className={`reveal-left delay-${(index % 4) + 1} ${styles.journeyItem} ${kindClass}`}>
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
          </div>
        </div>
      </article>
    </li>
  );
}

export default function JourneyTimeline() {
  return (
    <div className={styles.journey}>
      <ol className={styles.journeyList}>
        {JOURNEY.map((entry, index) => (
          <TimelineEntry key={entry.id} entry={entry} index={index} />
        ))}
      </ol>
    </div>
  );
}
