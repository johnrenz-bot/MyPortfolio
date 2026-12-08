"use client";

import Image from "next/image";
import { ZoomIn, Calendar, MapPin, Users, BadgeCheck } from "lucide-react";
import { DEVFEST_CERTIFICATE, GDG_CLOUD_CERTIFICATE, DEVFEST_EVENT, GDG_CLOUD_EVENT } from "../data";
import styles from "../gdg.module.css";

/* ─────────────────────────────────────────────────────────────
   SECTION 04 — CERTIFICATE COLLECTION
   Clean archive of both certificates; lightbox navigation
   reaches across certificates + event photography.
   ───────────────────────────────────────────────────────────── */

export default function CertificateGallery({ onOpen }: { onOpen: (id: string) => void }) {
  const entries = [
    {
      certificate: DEVFEST_CERTIFICATE,
      aspectRatio: "2048 / 1448",
      event: [
        { icon: Calendar, label: "Date", value: DEVFEST_EVENT.date },
        { icon: MapPin, label: "Venue", value: DEVFEST_EVENT.venueShort },
        { icon: BadgeCheck, label: "Participation", value: DEVFEST_EVENT.participation },
        { icon: Users, label: "Community", value: DEVFEST_EVENT.community },
      ],
    },
    {
      certificate: GDG_CLOUD_CERTIFICATE,
      aspectRatio: "3000 / 1688",
      event: [
        { icon: Calendar, label: "Date", value: GDG_CLOUD_EVENT.date },
        { icon: Users, label: "Organizer", value: GDG_CLOUD_EVENT.organizer },
        { icon: BadgeCheck, label: "Certificate", value: GDG_CLOUD_EVENT.certificateType },
        { icon: Calendar, label: "Session", value: GDG_CLOUD_EVENT.session },
      ],
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
      {entries.map(({ certificate, aspectRatio, event }, index) => (
        <article
          key={certificate.id}
          className={`reveal delay-${index + 1} ${styles.galleryCard}`}
          data-variant={index % 2 === 0 ? "a" : "b"}
        >
          <button
            type="button"
            onClick={() => onOpen(certificate.id)}
            aria-label={`Enlarge certificate: ${certificate.caption}`}
            className={`group relative block w-full overflow-hidden ${styles.galleryFrame}`}
          >
            <span className="relative block w-full" style={{ aspectRatio }}>
              <Image
                src={certificate.src}
                alt={certificate.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 45vw"
                className="object-contain transition-transform duration-[900ms] ease-out group-hover:scale-[1.02]"
              />
            </span>
            <span className={styles.galleryZoom} aria-hidden="true">
              <ZoomIn className="h-3.5 w-3.5" />
              Enlarge
            </span>
          </button>

          <div className="p-5 sm:p-6">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
              Certificate · {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 text-lg font-extrabold tracking-[-0.02em] text-ink">
              {certificate.caption.replace(" — Certificate", "")}
            </h3>

            <ul className="mt-4 space-y-3">
              {event.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-start gap-2.5 text-xs leading-snug text-muted">
                  <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-muted/80">
                      {label}
                    </span>
                    <span className="mt-0.5 block text-ink">{value}</span>
                  </span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onOpen(certificate.id)}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-line-strong hover:bg-surface-2"
            >
              Open certificate
              <ZoomIn className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
