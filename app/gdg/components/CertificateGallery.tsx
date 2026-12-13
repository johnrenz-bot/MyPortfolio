"use client";

import { ArrowUpRight, Calendar, MapPin, Users, BadgeCheck } from "lucide-react";
import {
  DEVFEST_CERTIFICATE,
  GDG_CLOUD_CERTIFICATE,
  DEVFEST_EVENT,
  GDG_CLOUD_EVENT,
} from "../data";
import styles from "../gdg.module.css";

/* ─────────────────────────────────────────────────────────────
   SECTION 04 — CERTIFICATE INDEX
   A text-only index of both credentials. The certificate
   artwork is shown once, inside each event section.
   ───────────────────────────────────────────────────────────── */

export default function CertificateGallery() {
  const entries = [
    {
      certificate: DEVFEST_CERTIFICATE,
      href: "#devfest-manila",
      accent: "blue",
      event: [
        { icon: Calendar, label: "Date", value: DEVFEST_EVENT.date },
        { icon: MapPin, label: "Venue", value: DEVFEST_EVENT.venueShort },
        { icon: BadgeCheck, label: "Participation", value: DEVFEST_EVENT.participation },
        { icon: Users, label: "Community", value: DEVFEST_EVENT.community },
      ],
    },
    {
      certificate: GDG_CLOUD_CERTIFICATE,
      href: "#gdg-cloud-manila",
      accent: "yellow",
      event: [
        { icon: Calendar, label: "Date", value: GDG_CLOUD_EVENT.date },
        { icon: Users, label: "Organizer", value: GDG_CLOUD_EVENT.organizer },
        { icon: BadgeCheck, label: "Certificate", value: GDG_CLOUD_EVENT.certificateType },
        { icon: Calendar, label: "Session", value: GDG_CLOUD_EVENT.session },
      ],
    },
  ];

  return (
    <div className={styles.credentialIndex}>
      {entries.map(({ certificate, event, href, accent }, index) => (
        <article
          key={certificate.id}
          className={`reveal-left delay-${index + 1} ${styles.credentialEntry}`}
          data-accent={accent}
        >
          <div className={styles.credentialTop}>
            <span className={styles.credentialNumber}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className={styles.credentialType}>{certificate.group}</span>
            <a href={href} className={styles.credentialJump}>
              Event detail
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <div className={styles.credentialBody}>
            <div>
              <h3 className={styles.credentialTitle}>
                {certificate.caption.replace(" — Certificate", "")}
              </h3>
              <p className={styles.credentialNote}>{certificate.note}</p>
            </div>

            <dl className={styles.credentialMeta}>
              {event.map(({ icon: Icon, label, value }) => (
                <div key={label} className={styles.credentialMetaItem}>
                  <dt>
                    <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      ))}

      <p className={styles.credentialIndexNote}>
        The full certificate previews live with their event stories in sections 02 and 03.
      </p>
    </div>
  );
}
