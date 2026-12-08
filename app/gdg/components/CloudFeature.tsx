"use client";

import { Calendar, Users, BadgeCheck, ArrowUpRight, Sparkles } from "lucide-react";
import CertificateCard from "./CertificateCard";
import PhotoTile from "./PhotoTile";
import { GDG_CLOUD_EVENT, GDG_CLOUD_CERTIFICATE, GDG_CLOUD_PHOTO } from "../data";
import styles from "../gdg.module.css";

/* ─────────────────────────────────────────────────────────────
   SECTION 03 — GDG CLOUD MANILA DEVFEST
   Same design system, distinct accent treatment.
   Event details render only what is verified; nothing invented.
   ───────────────────────────────────────────────────────────── */

export default function CloudFeature({ onOpen }: { onOpen: (id: string) => void }) {
  const event = GDG_CLOUD_EVENT;

  const info: Array<{ icon: typeof Calendar; label: string; value: string }> = [
    { icon: Calendar, label: "Date", value: event.date },
    { icon: Users, label: "Organizer", value: event.organizer },
    { icon: BadgeCheck, label: "Certificate", value: event.certificateType },
    { icon: Sparkles, label: "Session", value: event.session },
  ];

  return (
    <>
      <div className={styles.featureSplit}>
        {/* Certificate preview */}
        <div className="reveal lg:col-span-7">
          <CertificateCard
            certificate={GDG_CLOUD_CERTIFICATE}
            onOpen={onOpen}
            aspectRatio="3000 / 1688"
            variant="b"
            hint="View full certificate"
          />
        </div>

        {/* Event information */}
        <div className="reveal delay-1 lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            Google Developer Groups · Community event
          </p>

          <h3 className={styles.featureTitle}>
            {event.title}
            <span className={styles.featureEdition}> {event.edition}</span>
          </h3>

          <p className="mt-5 text-sm leading-[1.85] text-muted">
            A hands-on session completion certificate from GDG Cloud Manila, part of the Google
            Developer ecosystem. Hands-on learning with the community.
          </p>

          <dl className="mt-7 space-y-4 border-t border-line pt-6">
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label}>
                <dt className="flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium leading-snug text-ink">{value}</dd>
              </div>
            ))}
          </dl>

          <a
            href="#journey"
            className="group mt-8 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
          >
            Where this fits in the journey
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      {/* ── Related session photography ── */}
      <div className="mt-16 border-t border-line pt-12">
        <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-line pb-3">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            From the session
          </h3>
          <span className="font-mono text-[10px] tracking-wider text-muted">Session slide</span>
        </div>

        <div className="max-w-3xl">
          <PhotoTile
            photo={GDG_CLOUD_PHOTO}
            ratio="aspect-[16/9]"
            sizes="(max-width: 640px) 100vw, 60vw"
            onOpen={onOpen}
          />
        </div>
      </div>
    </>
  );
}
