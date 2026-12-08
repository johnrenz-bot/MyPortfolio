/* ─────────────────────────────────────────────────────────────
   GDG PAGE — CONTENT + MEDIA DATA
   Google Developer community experience archive.

   Two verified certificate experiences:
   1. GDG Cloud Manila DevFest (October 10, 2026)
   2. DevFest Manila 2026 (November 27, 2026)
   ───────────────────────────────────────────────────────────── */

export type MediaItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  note: string;
  group: string;
};

/* ── Event + certificate sources ── */

const STAGE = "/Image/GDG/DevFest%20Main%20Stage";
const BUILD = "/Image/GDG/GDG%20DevFest%20AppBuild";

export const RECIPIENT = "John Renz Bandianon";

/* ── Certificate 1 — DevFest Manila 2026 ── */

export const CERTIFICATE_DEVFEST_MANILA_SRC =
  "/Image/Certificate/devfest-manila-2026-certificate-john-renz-bandianon.png";

export const DEVFEST_EVENT = {
  title: "DevFest Manila 2026",
  date: "November 27, 2026",
  isoDate: "2026-11-27",
  venue: "The Green Lounge Events Place, BTTC Centre, Ortigas, Philippines",
  venueShort: "The Green Lounge Events Place, BTTC Centre, Ortigas",
  participation: "Onsite",
  community: "Google Developer Groups",
};

export const DEVFEST_CERTIFICATE: MediaItem = {
  id: "cert-devfest-manila-2026",
  src: CERTIFICATE_DEVFEST_MANILA_SRC,
  alt: "Certificate from DevFest Manila 2026 issued to John Renz Bandianon",
  caption: "DevFest Manila 2026 — Certificate",
  note: `${RECIPIENT} · ${DEVFEST_EVENT.date} · Google Developer Groups`,
  group: "Certificate",
};

/* ── Certificate 2 — GDG Cloud Manila DevFest ── */

export const CERTIFICATE_GDG_CLOUD_SRC =
  "/Image/Certificate/gdg-cloud-manila-devfest-certificate.jpg";

export const GDG_CLOUD_EVENT = {
  title: "GDG Cloud Manila DevFest",
  edition: "2026",
  session: "Hands-on Sessions",
  date: "October 10, 2026",
  isoDate: "2026-10-10",
  organizer: "GDG Cloud Manila",
  community: "Google Developer Groups",
  certificateType: "Certificate of completion",
};

export const GDG_CLOUD_CERTIFICATE: MediaItem = {
  id: "cert-gdg-cloud-manila-devfest",
  src: CERTIFICATE_GDG_CLOUD_SRC,
  alt: "Certificate of completion for hands-on labs at GDG Cloud Manila DevFest 2026 issued to John Renz Bandianon",
  caption: "GDG Cloud Manila DevFest — Certificate",
  note: `${RECIPIENT} · ${GDG_CLOUD_EVENT.date} · ${GDG_CLOUD_EVENT.organizer}`,
  group: "Certificate",
};

/* ── Genuine event photography from the repository ── */

export const STAGE_PHOTOS: MediaItem[] = [
  {
    id: "stage-room",
    src: `${STAGE}/whole.png`,
    alt: "Wide group photograph of DevFest Manila attendees on the event screen",
    caption: "The room, in one frame",
    note: "DevFest Manila · group photograph",
    group: "DevFest Manila",
  },
  {
    id: "stage-me-1",
    src: `${STAGE}/me1.png`,
    alt: "John Renz standing in front of the large Google letters at DevFest",
    caption: "By the Google letters",
    note: "A moment outside the main stage",
    group: "DevFest Manila",
  },
  {
    id: "stage-me-2",
    src: `${STAGE}/me2.png`,
    alt: "John Renz with fellow attendees in front of the large Google letters",
    caption: "With the community",
    note: "Between sessions",
    group: "DevFest Manila",
  },
];

/* A session slide from the GDG Cloud Manila DevFest hands-on sessions. */
export const GDG_CLOUD_PHOTO: MediaItem = {
  id: "gdg-cloud-session",
  src: `${BUILD}/GDG%20DevFest%20Online.png`,
  alt: "DevFest Cloud Manila Hands-on Sessions slide dated October 10, 2026",
  caption: "Hands-on Sessions",
  note: `${GDG_CLOUD_EVENT.date} · ${GDG_CLOUD_EVENT.organizer}`,
  group: "GDG Cloud Manila",
};

/* ── Unified lightbox gallery. Certificates first, then photography. ── */

export const MEDIA: MediaItem[] = [
  DEVFEST_CERTIFICATE,
  GDG_CLOUD_CERTIFICATE,
  ...STAGE_PHOTOS,
  GDG_CLOUD_PHOTO,
];

export const mediaIndex = (id: string) => MEDIA.findIndex((item) => item.id === id);

/* ── Section 05 — Developer community timeline ── */

export type JourneyKind = "devfest" | "cloud";

export type JourneyEntry = {
  id: string;
  date: string;
  dateShort: string;
  isoDate: string;
  title: string;
  kind: JourneyKind;
  typeLabel: string;
  description: string;
  certificateId: string;
  href: string;
  hrefLabel: string;
};

export const JOURNEY: JourneyEntry[] = [
  {
    id: "gdg-cloud-manila-devfest",
    date: GDG_CLOUD_EVENT.date,
    dateShort: "Oct 10, 2026",
    isoDate: GDG_CLOUD_EVENT.isoDate,
    title: GDG_CLOUD_EVENT.title,
    kind: "cloud",
    typeLabel: "Certificate of completion",
    description:
      "Hands-on session completion certificate from GDG Cloud Manila, part of the Google Developer ecosystem.",
    certificateId: GDG_CLOUD_CERTIFICATE.id,
    href: "#gdg-cloud-manila",
    hrefLabel: "Event detail",
  },
  {
    id: "devfest-manila-2026",
    date: DEVFEST_EVENT.date,
    dateShort: "Nov 27, 2026",
    isoDate: DEVFEST_EVENT.isoDate,
    title: DEVFEST_EVENT.title,
    kind: "devfest",
    typeLabel: "Onsite participation",
    description:
      "Onsite developer community participation at The Green Lounge Events Place, BTTC Centre, Ortigas. Certificate + event photography.",
    certificateId: DEVFEST_CERTIFICATE.id,
    href: "#devfest-manila",
    hrefLabel: "Event detail",
  },
];
