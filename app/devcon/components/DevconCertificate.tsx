"use client";

import Image from "next/image";
import { ZoomIn, BadgeCheck, Calendar, Building2, Ticket } from "lucide-react";
import { CORE_AI_CERTIFICATE, CORE_AI_CERTIFICATE_DETAILS } from "../data";
import styles from "../devcon.module.css";

/* ─────────────────────────────────────────────
   Verified achievement — certificate preview +
   details. Original aspect ratio preserved.
   ───────────────────────────────────────────── */

export default function DevconCertificate({ onOpen }: { onOpen: (id: string) => void }) {
  const certificate = CORE_AI_CERTIFICATE;
  const details = CORE_AI_CERTIFICATE_DETAILS;

  const meta = [
    { icon: BadgeCheck, label: "Certificate", value: details.kind },
    { icon: Building2, label: "Issuer", value: details.issuer },
    { icon: Calendar, label: "Date", value: details.date },
    { icon: Ticket, label: "Certificate ID", value: details.certificateId },
  ];

  return (
    <div className={styles.achievementGrid}>
      <figure className={`reveal ${styles.certFigure}`}>
        <button
          type="button"
          onClick={() => onOpen(certificate.id)}
          aria-label={`View certificate in a larger preview: ${details.title}`}
          className={`group block w-full ${styles.certFrame}`}
        >
          <span
            className="relative block w-full"
            style={{ aspectRatio: `${certificate.w} / ${certificate.h}` }}
          >
            <Image
              src={certificate.src}
              alt={certificate.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
              className="object-contain"
            />
          </span>
          <span className={styles.certZoom} aria-hidden="true">
            <ZoomIn className="h-3.5 w-3.5" />
            View full certificate
          </span>
        </button>
        <figcaption className={styles.certCaption}>
          <span className="block text-sm font-semibold leading-snug">{details.title}</span>
          <span className="mt-1 block text-xs leading-snug">{certificate.note}</span>
        </figcaption>
      </figure>

      <div className="reveal delay-1">
        <p className={styles.experienceKicker}>Verified recognition</p>
        <h3 className={styles.achievementTitle}>{details.title}</h3>
        <p className={styles.achievementLead}>
          Certificate of completion for a hands-on workshop at {details.issuer}, part of the
          CORE-AI session with DEVCON Manila.
        </p>

        <ul className={styles.achievementList}>
          {meta.map(({ icon: Icon, label, value }) => (
            <li key={label}>
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="block text-[9px] uppercase tracking-[0.14em]" style={{ color: "var(--d-muted-2)" }}>
                  {label}
                </span>
                <span className="mt-0.5 block text-sm">{value}</span>
              </span>
            </li>
          ))}
        </ul>

        <p className={styles.achievementNote}>
          Ordinary attendance at other DEVCON events is listed separately above; this is a verified
          hands-on completion certificate, not an award or Google/DEVCON endorsement.
        </p>
      </div>
    </div>
  );
}
