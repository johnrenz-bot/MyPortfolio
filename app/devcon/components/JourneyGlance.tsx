"use client";

import { ArrowUpRight } from "lucide-react";
import { HOUR_OF_AI, TIMELINE } from "../data";
import styles from "../devcon.module.css";

/* A compact index of verified community involvement. Dates are only
   shown where they are confirmed; Hour of AI stays at year level. */

export default function JourneyGlance() {
  const entries = [
    {
      id: "glance-hour-of-ai",
      date: "2026",
      title: HOUR_OF_AI.title,
      role: HOUR_OF_AI.role,
      href: `#${HOUR_OF_AI.id}`,
      featured: true,
    },
    ...TIMELINE.map((entry) => ({
      id: entry.id,
      date: entry.dateShort,
      title: entry.title,
      role: entry.typeLabel,
      href: `#${entry.eventId}`,
      featured: false,
    })),
  ];

  return (
    <div className={`reveal ${styles.glance}`}>
      <div className={styles.glanceHeader}>
        <h3 className={styles.glanceTitle}>Journey at a glance</h3>
        <p className={styles.glanceNote}>Verified community involvement</p>
      </div>

      <ul className={styles.glanceList}>
        {entries.map((entry) => (
          <li key={entry.id}>
            <a
              href={entry.href}
              className={styles.glanceItem}
              data-featured={entry.featured ? "true" : undefined}
            >
              <span className={styles.glanceDate}>{entry.date}</span>
              <span className={styles.glanceMain}>
                <span className={styles.glanceName}>{entry.title}</span>
                <span className={styles.glanceRole}>{entry.role}</span>
                {entry.featured ? <span className={styles.glanceFlag}>Featured</span> : null}
              </span>
              <ArrowUpRight className={styles.glanceArrow} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
