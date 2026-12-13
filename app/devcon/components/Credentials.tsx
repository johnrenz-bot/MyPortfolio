"use client";

import Image from "next/image";
import { ArrowUpRight, ZoomIn } from "lucide-react";
import { CREDENTIALS, MEDIA, mediaIndex } from "../data";
import styles from "../devcon.module.css";

/* ─────────────────────────────────────────────
   SECTION 05 — Certificates & recognition.
   Data-driven credential cards. Add a new entry
   to CREDENTIALS and the layout adapts.
   ───────────────────────────────────────────── */

export default function Credentials({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div className={styles.credentialsGrid}>
      {CREDENTIALS.map((credential, index) => {
        const certificate = MEDIA[mediaIndex(credential.certificateId)];
        if (!certificate) return null;

        return (
          <article
            key={credential.id}
            className={`reveal delay-${index + 1} ${styles.credentialCard}`}
          >
            <button
              type="button"
              onClick={() => onOpen(certificate.id)}
              className={styles.credentialMedia}
              aria-label={`View certificate: ${credential.title}`}
            >
              <span
                className={styles.credentialImage}
                style={{ aspectRatio: `${certificate.w} / ${certificate.h}` }}
              >
                <Image
                  src={certificate.src}
                  alt={certificate.alt}
                  fill
                  sizes="(max-width: 900px) 92vw, 440px"
                  className="object-contain"
                />
              </span>
              <span className={styles.certZoom} aria-hidden="true">
                <ZoomIn className="h-3.5 w-3.5" />
                View certificate
              </span>
            </button>

            <div className={styles.credentialBody}>
              <p className={styles.credentialKicker}>{credential.kind}</p>
              <h3 className={styles.credentialTitle}>{credential.title}</h3>
              <p className={styles.credentialIssuer}>Issued by {credential.issuer}</p>

              <dl className={styles.credentialRows}>
                <div className={styles.credentialRow}>
                  <dt>Credential</dt>
                  <dd>{credential.kind}</dd>
                </div>
                {credential.date ? (
                  <div className={styles.credentialRow}>
                    <dt>Date</dt>
                    <dd>{credential.date}</dd>
                  </div>
                ) : null}
                <div className={styles.credentialRow}>
                  <dt>Achievement</dt>
                  <dd>{credential.achievement}</dd>
                </div>
              </dl>

              <p className={styles.credentialContext}>{credential.context}</p>

              {credential.note ? (
                <p className={styles.credentialNote}>{credential.note}</p>
              ) : null}

              <div className={styles.credentialActions}>
                <button
                  type="button"
                  onClick={() => onOpen(certificate.id)}
                  className={styles.credentialLink}
                >
                  View certificate
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                {credential.eventId ? (
                  <a href={`#${credential.eventId}`} className={styles.credentialLink}>
                    Related experience
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
