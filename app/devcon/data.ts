/* ─────────────────────────────────────────────
   DEVCON page — verified content + media data.
   Only details already present in the repository
   or on the existing /devcon page are included.
   ───────────────────────────────────────────── */

export type Photo = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  note?: string;
  group: string;
  /** Natural intrinsic proportions (for mixed editorial grids). */
  w: number;
  h: number;
};

/* ── Camp Run ── */

export const CAMP_RUN_PHOTOS: Photo[] = [
  {
    id: "camp-keynote",
    src: "/Image/Devcon/Camp Run/Devcon.jpg",
    alt: "Opening keynote by Winston Damarillo, Founder and President of DEVCON Philippines",
    caption: "Opening keynote — DEVCON Philippines",
    note: "Camp Run: Go Agentic",
    group: "Camp Run",
    w: 1536,
    h: 2048,
  },
  {
    id: "camp-building",
    src: "/Image/Devcon/Camp Run/DEvcon2.jpg",
    alt: "Elevated view over the hackathon floor with a countdown projected on the wall",
    caption: "The room mid-build",
    note: "Overnight mini hackathon",
    group: "Camp Run",
    w: 1536,
    h: 2048,
  },
  {
    id: "camp-group",
    src: "/Image/Devcon/Camp Run/Devcon3.jpg",
    alt: "DEVCON Manila Camp Run participants gathered at the event",
    caption: "Camp Run: Go Agentic",
    note: "Participants together at Camp Run",
    group: "Camp Run",
    w: 1808,
    h: 4000,
  },
];

/* ── CORE-AI ── */

export const CORE_AI_PHOTOS: Photo[] = [
  {
    id: "coreai-app",
    src: "/Image/Devcon/CORE-AI/app.png",
    alt: "CORE-AI: Beyond the Skills seminar-workshop application interface",
    caption: "Workshop app demo",
    note: "CORE-AI: Beyond the Skills",
    group: "CORE-AI",
    w: 2048,
    h: 1365,
  },
  {
    id: "coreai-me",
    src: "/Image/Devcon/CORE-AI/Me.jpg",
    alt: "John Renz at the CORE-AI: Beyond the Skills event at Letran",
    caption: "On-site at Letran",
    note: "Colegio de San Juan de Letran",
    group: "CORE-AI",
    w: 2048,
    h: 2048,
  },
  {
    id: "coreai-team",
    src: "/Image/Devcon/CORE-AI/team.png",
    alt: "Tech volunteer team at CORE-AI: Beyond the Skills",
    caption: "Volunteer team",
    note: "Tech volunteering",
    group: "CORE-AI",
    w: 1280,
    h: 960,
  },
];

/* ── MongoDB User Group Manila ── */

// MongoDB directory uses Unicode bold characters — URL-encode the folder name
export const MUG_DIR =
  "/Image/Devcon/%F0%9D%90%8C%F0%9D%90%A8%F0%9D%90%A7%F0%9D%90%A0%F0%9D%90%A8%F0%9D%90%83%F0%9D%90%81%20%F0%9D%90%94%F0%9D%90%AC%F0%9D%90%9E%F0%9D%90%AB%20%F0%9D%90%86%F0%9D%90%AB%F0%9D%90%A8%F0%9D%90%AE%F0%9D%90%A9";

export const MUG_PHOTOS: Photo[] = [
  {
    id: "mug-mongo",
    src: `${MUG_DIR}/Mongo.png`,
    alt: "MongoDB User Group Manila November 2026 event",
    caption: "MUG Manila — November 2026",
    note: "MongoDB User Group Manila",
    group: "MUG Manila",
    w: 2048,
    h: 1152,
  },
  {
    id: "mug-session",
    src: `${MUG_DIR}/image.png`,
    alt: "MongoDB User Group Manila session",
    caption: "Session in progress",
    note: "Live prototyping demonstration",
    group: "MUG Manila",
    w: 1690,
    h: 951,
  },
  {
    id: "mug-me",
    src: `${MUG_DIR}/me.png`,
    alt: "John Renz at MongoDB User Group Manila",
    caption: "Attending MUG Manila",
    note: "Amihan Global Strategies, Ortigas",
    group: "MUG Manila",
    w: 960,
    h: 1280,
  },
  {
    id: "mug-friend",
    src: `${MUG_DIR}/friend.png`,
    alt: "With fellow attendees at MongoDB User Group Manila",
    caption: "With the community",
    note: "Community meetup",
    group: "MUG Manila",
    w: 1080,
    h: 1920,
  },
];

/* ── Verified achievement — CORE-AI Agent Lab certificate ── */

export const CORE_AI_CERTIFICATE: Photo = {
  id: "core-ai-certificate",
  src: "/Image/Certificate/core-ai-agent-lab-certificate.png",
  alt: "CORE-AI: Beyond the Skills certificate of completion for the hands-on workshop Agent Lab: Building AI Agents with Purpose",
  caption: "Agent Lab: Building AI Agents with Purpose",
  note: "Certificate of Completion · Certificate ID CA26-1G1BE6E",
  group: "Achievement",
  w: 2000,
  h: 1414,
};

export const CORE_AI_CERTIFICATE_DETAILS = {
  title: "Agent Lab: Building AI Agents with Purpose",
  kind: "Certificate of Completion",
  issuer: "CORE-AI: Beyond the Skills",
  event: "CORE-AI: Beyond the Skills — hands-on workshop",
  date: "October 29, 2026",
  certificateId: "CA26-1G1BE6E",
};

/* ── Timeline ── */

export type JourneyEntry = {
  id: string;
  date: string;
  dateShort: string;
  isoDate: string;
  title: string;
  typeLabel: string;
  description: string;
  eventId: string;
  photoId?: string;
  certificateId?: string;
};

export const TIMELINE: JourneyEntry[] = [
  {
    id: "timeline-camp-run",
    date: "October 2, 2026",
    dateShort: "Oct 2, 2026",
    isoDate: "2026-10-02",
    title: "Camp Run: Go Agentic with Hermes Agent",
    typeLabel: "Technical & AV volunteering",
    description:
      "Overnight workshop & mini hackathon with DEVCON Manila, Avtica, and Amihan. Slide QA, AV readiness, demo setup, workflow testing; ~50 participants.",
    eventId: "camp-run",
    photoId: CAMP_RUN_PHOTOS[1].id,
  },
  {
    id: "timeline-core-ai",
    date: "October 29, 2026",
    dateShort: "Oct 29, 2026",
    isoDate: "2026-10-29",
    title: "CORE-AI: Beyond the Skills",
    typeLabel: "Tech volunteering",
    description:
      "Technical seminar-workshop at Letran with DEVCON Manila. Tech volunteer at a university computer lab.",
    eventId: "core-ai",
    photoId: CORE_AI_PHOTOS[1].id,
    certificateId: CORE_AI_CERTIFICATE.id,
  },
  {
    id: "timeline-mug",
    date: "November 5, 2026",
    dateShort: "Nov 5, 2026",
    isoDate: "2026-11-05",
    title: "MongoDB User Group Manila — MUG Manila",
    typeLabel: "Community meetup",
    description:
      "Session on building custom applications with Claude and MongoDB + live prototyping. Speaker Seaver Choy; Amihan Global Strategies, Ortigas.",
    eventId: "mug-manila",
    photoId: MUG_PHOTOS[0].id,
  },
];

/* ── Full lightbox + gallery pool. Certificates first, then event photography. ── */

export const MEDIA: Photo[] = [
  CORE_AI_CERTIFICATE,
  ...CAMP_RUN_PHOTOS,
  ...CORE_AI_PHOTOS,
  ...MUG_PHOTOS,
];

export const mediaIndex = (id: string) => MEDIA.findIndex((item) => item.id === id);

export const GALLERY_PHOTOS: Photo[] = [...CAMP_RUN_PHOTOS, ...CORE_AI_PHOTOS, ...MUG_PHOTOS];

/* ── Verified events ── */

export type DevconEvent = {
  id: string;
  kind: string;
  title: string;
  titleMuted?: string;
  tagline: string;
  date: string;
  isoDate?: string;
  role: string;
  organizers?: string;
  venue?: string;
  description: string[];
  details: Array<{ label: string; value: string }>;
  tags: string[];
  highlights?: string[];
  photos: Photo[];
  photoSrc: string;
  externalLinks?: Array<{ label: string; href: string }>;
  quote?: string;
  certificateId?: string;
};

export const EVENTS: DevconEvent[] = [
  {
    id: "camp-run",
    kind: "Overnight workshop & mini hackathon",
    title: "Camp Run: Go Agentic",
    titleMuted: "with Hermes Agent",
    tagline: "Overnight Workshop & Mini Hackathon — DEVCON Manila × Avtica × Amihan",
    date: "October 2, 2026",
    isoDate: "2026-10-02",
    role: "Technical & AV Volunteer",
    organizers: "DEVCON Manila, Avtica, Amihan",
    description: [
      "Camp Run was an overnight workshop and mini hackathon organized by DEVCON Manila, Avtica, and Amihan. The format was learn → build → run: participants worked with Hermes Agent to build agentic AI workflows in a single session.",
      "I volunteered on the technical and AV side: slide QA, internet and AV readiness checks, setting up the Hermes Agent demo, and testing workflows before and during the hackathon to catch issues before the room found them.",
    ],
    details: [
      { label: "Role", value: "Technical & AV Volunteer" },
      { label: "Date", value: "October 2, 2026" },
      { label: "Organizers", value: "DEVCON Manila, Avtica, Amihan" },
      { label: "Participants", value: "~50 attendees" },
    ],
    tags: ["DEVCON Manila", "Avtica", "Amihan", "Hermes Agent", "Hackathon", "AV & Demo Support"],
    highlights: [
      "Volunteered on the technical and AV side of the overnight workshop",
      "Performed slide QA and verified internet and AV readiness before sessions",
      "Set up and tested Hermes Agent demo workflows before and during the hackathon",
      "Identified and resolved issues ahead of participant-facing demo moments",
      "Supported ~50 participants across the Camp Run mini hackathon",
    ],
    photos: CAMP_RUN_PHOTOS,
    photoSrc: CAMP_RUN_PHOTOS[0].src,
    externalLinks: [{ label: "DEVCON Philippines", href: "https://devcon.ph/" }],
    quote:
      "Most of my most useful work has been at the edges of someone else's event, making sure the demo doesn't die in front of a crowd.",
  },
  {
    id: "core-ai",
    kind: "Technical seminar-workshop",
    title: "CORE-AI: Beyond",
    titleMuted: "the Skills",
    tagline: "Technical Seminar-Workshop — Letran ITS × DEVCON Manila",
    date: "October 29, 2026",
    isoDate: "2026-10-29",
    role: "Tech Volunteer",
    organizers: "Letran Information Technology Society (Official), DEVCON Manila Chapter",
    venue: "Colegio de San Juan de Letran, Intramuros, Manila",
    description: [
      "A technical seminar-workshop by Letran Information Technology Society (Official) in partnership with DEVCON Manila Chapter, held at Colegio de San Juan de Letran in Intramuros, Manila.",
      "I joined as a Tech Volunteer for the event — the same DEVCON Manila community I had volunteered with at Camp Run earlier in the month, this time in a university computer lab instead of an overnight hackathon hall.",
    ],
    details: [
      { label: "Role", value: "Tech Volunteer" },
      { label: "Date", value: "October 29, 2026" },
      { label: "Venue", value: "Colegio de San Juan de Letran, Intramuros, Manila" },
    ],
    tags: ["DEVCON Manila", "Letran ITS", "CORE-AI", "Seminar-Workshop", "Tech Volunteer"],
    highlights: [
      "Tech volunteering at a university computer lab workshop",
      "Supporting a hands-on AI seminar-workshop",
      "Verified achievement: Certificate of Completion — Agent Lab: Building AI Agents with Purpose (CA26-1G1BE6E)",
    ],
    photos: CORE_AI_PHOTOS,
    photoSrc: CORE_AI_PHOTOS[1].src,
    externalLinks: [
      { label: "View Facebook Post", href: "https://www.facebook.com/share/p/1CYkf14dBD/" },
    ],
    certificateId: CORE_AI_CERTIFICATE.id,
  },
  {
    id: "mug-manila",
    kind: "Community meetup",
    title: "MUG Manila",
    titleMuted: "November 2026",
    tagline: "MongoDB User Group Manila — Community Meetup",
    date: "Thursday, November 5, 2026",
    isoDate: "2026-11-05",
    role: "Participant",
    organizers: "MongoDB User Group Manila",
    venue: "Amihan Global Strategies, Ortigas",
    description: [
      "A community meetup by the MongoDB User Group Manila, hosted at Amihan Global Strategies in Ortigas. Speaker Seaver Choy, Director of Engineering at First Mate Technologies, led a session on quickly building custom applications with Claude and MongoDB, including a live prototyping demonstration.",
    ],
    details: [
      { label: "Date", value: "Thursday, November 5, 2026" },
      { label: "Time", value: "6:30 PM – 9:30 PM (PHT)" },
      { label: "Venue", value: "Amihan Global Strategies, Ortigas" },
      { label: "Speaker", value: "Seaver Choy" },
      { label: "Role", value: "Director of Engineering, First Mate Technologies" },
    ],
    tags: ["MongoDB", "Claude AI", "Amihan", "DEVCON17", "Community Meetup", "Live Demo"],
    photos: MUG_PHOTOS,
    photoSrc: MUG_PHOTOS[0].src,
    externalLinks: [{ label: "Register for MUG Manila", href: "https://bit.ly/4eXzGCQ" }],
  },
];
