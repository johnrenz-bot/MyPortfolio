"use client";

import { Calendar, MapPin, Users, BadgeCheck, ArrowUpRight, Radio } from "lucide-react";
import PhotoTile from "./PhotoTile";
import CertificateCard from "./CertificateCard";
import { DEVFEST_EVENT, DEVFEST_CERTIFICATE, STAGE_PHOTOS } from "../data";
import styles from "../gdg.module.css";

/* ─────────────────────────────────────────────────────────────
   SECTION 02 — FEATURED EVENT: DEVFEST MANILA 2026
   Onsite · Google Developer Groups · certificate + event record
   ───────────────────────────────────────────────────────────── */

export default function EventHighlight({ onOpen }: { onOpen: (id: string) => void }) {
  const event = DEVFEST_EVENT;
  const photos = STAGE_PHOTOS;

  const info: Array<{ icon: typeof Calendar; label: string; value: React.ReactNode }> = [
    { icon: Calendar, label: "Date", value: event.date },
    { icon: MapPin, label: "Venue", value: event.venue },
    {
      icon: BadgeCheck,
      label: "Participation",
      value: (
        <span className="inline-flex flex-wrap items-center gap-2">
          <span className={styles.accentChip} data-color="green">
            {event.participation}
          </span>
          <span className="text-muted">Onsite event</span>
        </span>
      ),
    },
    { icon: Users, label: "Community", value: event.community },
    { icon: Radio, label: "Format", value: "In-person attendance at DevFest Manila" },
  ];

  return (
    <>
      {/* ── Featured event highlight ── */}
      <div className={styles.featureSplit}>
        {/* Event information + storytelling */}
        <div className="reveal lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            Featured event · Google Developer Groups
          </p>

          <h3 className={styles.featureTitle}>{event.title}</h3>

          <p className="mt-5 text-sm leading-[1.85] text-muted">
            A day with the Google Developer Groups community at The Green Lounge Events Place,
            BTTC Centre, Ortigas. Sessions, people, and hallway conversations — my certificate
            for DevFest Manila 2026 and photographs from the day.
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

        {/* Certificate preview */}
        <div className="reveal delay-1 lg:col-span-7">
          <CertificateCard
            certificate={DEVFEST_CERTIFICATE}
            onOpen={onOpen}
            aspectRatio="2048 / 1448"
            variant="a"
            hint="View full certificate"
          />
        </div>
      </div>

      {/* ── Event photography ── */}
      <div className="mt-16 border-t border-line pt-12">
        <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-line pb-3">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            From the event · {event.title}
          </h3>
          <span className="font-mono text-[10px] tracking-wider text-muted">
            {String(photos.length).padStart(2, "0")} frames
          </span>
        </div>

        <div className="space-y-10 sm:space-y-12">
          <PhotoTile
            photo={photos[0]}
            ratio="aspect-[16/9]"
            sizes="(max-width: 1024px) 100vw, 900px"
            onOpen={onOpen}
            priority
          />

          <div className="grid gap-10 sm:grid-cols-12 sm:gap-8">
            <div className="sm:col-span-7">
              <PhotoTile
                photo={photos[1]}
                ratio="aspect-[3/4]"
                sizes="(max-width: 640px) 100vw, 55vw"
                onOpen={onOpen}
              />
            </div>
            <div className="sm:col-span-5 sm:pt-16">
              <PhotoTile
                photo={photos[2]}
                ratio="aspect-[3/4]"
                sizes="(max-width: 640px) 100vw, 38vw"
                onOpen={onOpen}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
