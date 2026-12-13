"use client";

import Image from "next/image";
import { ArrowUpRight, Info, ZoomIn } from "lucide-react";
import { HOUR_OF_AI, HOUR_OF_AI_CERTIFICATE } from "../data";
import styles from "../devcon.module.css";

/* ─────────────────────────────────────────────
   SECTION 03 — Featured experience.
   The Hour of AI session, its verified details,
   and the Code.org completion certificate.
   ───────────────────────────────────────────── */

const FACTS: Array<{ label: string; value: string; wide?: boolean }> = [
  { label: "Role", value: HOUR_OF_AI.role },
  { label: "Organizer", value: HOUR_OF_AI.organizer },
  { label: "Community partner", value: HOUR_OF_AI.communityPartner },
  { label: "Activity", value: HOUR_OF_AI.activity },
  { label: "Participants", value: HOUR_OF_AI.participants },
  { label: "Session length", value: HOUR_OF_AI.duration },
  { label: "Location", value: HOUR_OF_AI.location, wide: true },
];

export default function FeaturedExperience({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <article
      id={HOUR_OF_AI.id}
      className={`reveal ${styles.featuredPanel}`}
      aria-labelledby="featured-event-title"
    >
      <div className={styles.featuredMain}>
        <p className={styles.featuredKicker}>{HOUR_OF_AI.organizer}</p>

        <h3 id="featured-event-title" className={styles.featuredTitle}>
          {HOUR_OF_AI.title}
          <span>{HOUR_OF_AI.subtitle}</span>
        </h3>

        <p className={styles.featuredLead}>{HOUR_OF_AI.description}</p>

        <div className={styles.featuredTags} aria-label="Experience focus areas">
          {HOUR_OF_AI.tags.map((tag) => (
            <span key={tag} className={styles.featuredTag}>
              {tag}
            </span>
          ))}
        </div>

        <dl className={styles.factsGrid}>
          {FACTS.map((fact) => (
            <div key={fact.label} className={fact.wide ? styles.factWide : styles.fact}>
              <dt className={styles.factLabel}>{fact.label}</dt>
              <dd className={styles.factValue}>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.didBlock}>
          <h4 className={styles.didTitle}>What I did</h4>
          <ul className={styles.highlights}>
            {HOUR_OF_AI.did.map((item) => (
              <li key={item}>
                <span className={styles.highlightDot} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.programBlock}>
          <h4 className={styles.didTitle}>Program information</h4>
          <p className={styles.programNote}>
            Provided by the organizers as part of the volunteer invitation.
          </p>
          <ul className={styles.programList}>
            {HOUR_OF_AI.programInfo.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <p className={styles.featuredNote}>
          <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            Official event photographs have not been published by DEVCON yet. The{" "}
            <a href="#documentation">documentation section</a> keeps a place ready for them.
          </span>
        </p>
      </div>

      <aside className={styles.featuredAside} aria-labelledby="featured-cert-title">
        <button
          type="button"
          onClick={() => onOpen(HOUR_OF_AI_CERTIFICATE.id)}
          className={styles.certFrame}
          aria-label="View the Code.org AI for Oceans certificate in a larger preview"
        >
          <span
            className={styles.certImage}
            style={{ aspectRatio: `${HOUR_OF_AI_CERTIFICATE.w} / ${HOUR_OF_AI_CERTIFICATE.h}` }}
          >
            <Image
              src={HOUR_OF_AI_CERTIFICATE.src}
              alt={HOUR_OF_AI_CERTIFICATE.alt}
              fill
              sizes="(max-width: 900px) 84vw, 340px"
              className="object-contain"
            />
          </span>
          <span className={styles.certZoom} aria-hidden="true">
            <ZoomIn className="h-3.5 w-3.5" />
            View certificate
          </span>
        </button>

        <div className={styles.featuredCertCaption}>
          <p id="featured-cert-title" className={styles.featuredCertTitle}>
            Certificate of Completion
          </p>
          <p className={styles.featuredCertSub}>AI for Oceans – Hour of Code · Code.org</p>
          <p className={styles.featuredCertNote}>
            An official Code.org credential for completing the activity. This is not a
            DEVCON-issued volunteer certificate.
          </p>
          <a href="#credentials" className={styles.featuredCertLink}>
            See all credentials
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </aside>
    </article>
  );
}
