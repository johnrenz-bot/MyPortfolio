"use client";

import Image from "next/image";
import { ArrowUpRight, Calendar, FileText } from "lucide-react";
import { UPCOMING_ACTIVITIES } from "../data";
import styles from "../devcon.module.css";

/* ─────────────────────────────────────────────
   SECTION 07 — Upcoming community activities.
   Renders a tasteful empty state until a real
   event is confirmed, then renders full cards.
   ───────────────────────────────────────────── */

export default function UpcomingActivities({
  onOpen,
}: {
  onOpen: (id: string) => void;
}) {
  if (UPCOMING_ACTIVITIES.length === 0) {
    return (
      <div className={`reveal ${styles.emptyState}`}>
        <div className={styles.emptyVisual} aria-hidden="true">
          <span className={styles.emptyOrbit} />
          <span className={styles.emptyIcon}>
            <Calendar className="h-5 w-5" />
          </span>
        </div>

        <div className={styles.emptyContent}>
          <p className={styles.emptyKicker}>Open invitation</p>
          <h3 className={styles.emptyTitle}>More community experiences coming soon.</h3>
          <p className={styles.emptyText}>
            Future DEVCON activities, volunteer opportunities, and technology community
            participation will be documented here as they are confirmed.
          </p>

          <ul className={styles.emptyPoints}>
            <li>Event details</li>
            <li>Role &amp; contribution</li>
            <li>Photos &amp; documents</li>
          </ul>

          <a href="#featured" className={styles.btnGhost}>
            Explore the Hour of AI experience
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.upcomingGrid}>
      {UPCOMING_ACTIVITIES.map((activity) => (
        <article key={activity.id} className={`reveal ${styles.upcomingCard}`}>
          <p className={styles.upcomingDate}>{activity.date}</p>
          <h3 className={styles.upcomingTitle}>{activity.title}</h3>
          <p className={styles.upcomingOrganizer}>{activity.organizer}</p>

          <dl className={styles.upcomingMeta}>
            <div>
              <dt>Location</dt>
              <dd>{activity.location}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{activity.role}</dd>
            </div>
          </dl>

          <p className={styles.upcomingDescription}>{activity.description}</p>

          {activity.photos && activity.photos.length > 0 ? (
            <div className={styles.upcomingMedia}>
              {activity.photos.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onOpen(photo.id)}
                  className={styles.upcomingPhoto}
                  aria-label={`Enlarge photograph: ${photo.caption}`}
                >
                  <span
                    className={styles.upcomingPhotoImage}
                    style={{ aspectRatio: `${photo.w} / ${photo.h}` }}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 40vw, 160px"
                      className="object-cover"
                    />
                  </span>
                </button>
              ))}
            </div>
          ) : null}

          {activity.documents && activity.documents.length > 0 ? (
            <ul className={styles.upcomingDocs}>
              {activity.documents.map((document) => (
                <li key={document.href}>
                  <a href={document.href} className={styles.upcomingDoc}>
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    {document.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </article>
      ))}
    </div>
  );
}
