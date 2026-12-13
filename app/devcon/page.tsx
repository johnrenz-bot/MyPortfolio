"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Quote,
} from "lucide-react";
import VisitorCounter from "../components/ui/VisitorCounter";
import RevealOnScroll from "../components/shared/RevealOnScroll";
import SectionMarker from "./components/SectionMarker";
import Hero from "./components/Hero";
import FeaturedExperience from "./components/FeaturedExperience";
import HourOfAiDocumentation from "./components/HourOfAiDocumentation";
import EventGallery from "./components/EventGallery";
import Credentials from "./components/Credentials";
import JourneyGlance from "./components/JourneyGlance";
import ExperienceFeature from "./components/ExperienceFeature";
import UpcomingActivities from "./components/UpcomingActivities";
import Lightbox from "./components/Lightbox";
import {
  EVENTS,
  MEDIA,
  mediaIndex,
  CAMP_RUN_PHOTOS,
  CORE_AI_PHOTOS,
  MUG_PHOTOS,
} from "./data";
import styles from "./devcon.module.css";

/* ─────────────────────────────────────────────
   DEVCON — MY DEVCON JOURNEY
   A community and volunteer portfolio for
   DEVCON Manila, centred on Hour of AI
   Philippines 2026 and verified community work.
   ───────────────────────────────────────────── */

const PAGE_LINKS = [
  { index: "02", label: "Journey", href: "#about" },
  { index: "03", label: "Hour of AI", href: "#featured" },
  { index: "04", label: "Documentation", href: "#documentation" },
  { index: "05", label: "Credentials", href: "#credentials" },
  { index: "06", label: "Experiences", href: "#experiences" },
  { index: "07", label: "Upcoming", href: "#upcoming" },
];

const ABOUT_PHOTOS = [
  { photo: CAMP_RUN_PHOTOS[1], className: styles.mosaicHero },
  { photo: CORE_AI_PHOTOS[1], className: styles.mosaicSide },
  { photo: MUG_PHOTOS[1], className: styles.mosaicSide },
];

export default function DevconPage() {
  const [active, setActive] = useState<number | null>(null);

  const openMedia = useCallback((id: string) => {
    const index = mediaIndex(id);
    if (index >= 0) setActive(index);
  }, []);

  const closeMedia = useCallback(() => setActive(null), []);

  const stepMedia = useCallback((direction: 1 | -1) => {
    setActive((current) =>
      current === null ? current : (current + direction + MEDIA.length) % MEDIA.length,
    );
  }, []);

  return (
    <div id="devcon-top" className={styles.page}>
      <RevealOnScroll />

      {/* ══ SECTION 01 — HERO ══ */}
      <Hero />

      <nav className={styles.anchorNav} aria-label="On this page">
        {PAGE_LINKS.map((link) => (
          <a key={link.href} href={link.href} className={styles.anchorLink}>
            <span className={styles.anchorIndex}>{link.index}</span>
            {link.label}
          </a>
        ))}
      </nav>

      {/* ══ SECTION 02 — ABOUT MY DEVCON JOURNEY ══ */}
      <section id="about" className={styles.section}>
        <SectionMarker
          index="02"
          label="About my DEVCON journey"
          title="Community is where learning becomes shared."
          description="A short, honest look at how I have been showing up with DEVCON Manila."
        />

        <div className={styles.aboutGrid}>
          <div className={`reveal ${styles.aboutCopy}`}>
            <p className={styles.aboutLead}>
              My involvement with DEVCON is an opportunity to connect with the technology
              community, learn from fellow developers and innovators, and contribute to
              initiatives that make technology more accessible.
            </p>
            <p>
              Through community activities and volunteer experiences, I continue to develop my
              technical knowledge while sharing what I learn with others.
            </p>
            <p>
              That has meant showing up in different ways: supporting the technical and AV side
              of Camp Run, volunteering at the CORE-AI workshop at Letran, joining the MongoDB
              User Group Manila meetup as a participant, and serving as a Volunteer Lead
              Learner for Hour of AI Philippines 2026.
            </p>

            <blockquote className={styles.pullQuote}>
              <Quote className={styles.pullQuoteIcon} aria-hidden="true" />
              <p>
                What pulls me back isn&apos;t just the technology. It&apos;s the room full of
                people figuring things out together — and how quickly you learn when everyone
                around you is building at the same time.
              </p>
            </blockquote>

            <p className={styles.aboutNote}>
              Written plainly. Only verified community experiences are listed.
            </p>
          </div>

          <div className={`reveal delay-1 ${styles.aboutMedia}`}>
            {ABOUT_PHOTOS.map(({ photo, className }) => (
              <figure key={photo.id} className={`${styles.mosaicItem} ${className}`}>
                <button
                  type="button"
                  onClick={() => openMedia(photo.id)}
                  className={styles.mosaicButton}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 900px) 46vw, 30vw"
                    className="object-cover"
                  />
                  <span className={styles.mosaicCaption}>
                    <span className={styles.mosaicCaptionTitle}>{photo.caption}</span>
                    <span className={styles.mosaicCaptionNote}>
                      {photo.note ?? photo.group}
                    </span>
                  </span>
                </button>
              </figure>
            ))}
            <p className={styles.mosaicNote}>
              Photographs from other DEVCON Manila community activities.
            </p>
          </div>
        </div>

        <JourneyGlance />
      </section>

      {/* ══ SECTION 03 — FEATURED EXPERIENCE ══ */}
      <section id="featured" className={styles.section}>
        <SectionMarker
          index="03"
          label="Featured experience"
          title="Hour of AI Philippines 2026"
          description="The Road to 10,000 — a hands-on AI learning session with young learners in Marilao, Bulacan."
        />

        <FeaturedExperience onOpen={openMedia} />
      </section>

      {/* ══ SECTION 04 — EVENT DOCUMENTATION ══ */}
      <section id="documentation" className={styles.section}>
        <SectionMarker
          index="04"
          label="Event documentation"
          title="A record in progress."
          description="The Code.org certificate is available today. Official Hour of AI photographs will be added once DEVCON publishes them — no stock images, no stand-ins."
        />

        <HourOfAiDocumentation onOpen={openMedia} />

        <div className={styles.subsectionHeader}>
          <div>
            <p className={styles.subsectionKicker}>Community journal</p>
            <h3 className={styles.subsectionTitle}>
              Verified photographs from other DEVCON activities
            </h3>
          </div>
          <p className={styles.subsectionNote}>Camp Run · CORE-AI · MUG Manila</p>
        </div>

        <EventGallery onOpen={openMedia} />
      </section>

      {/* ══ SECTION 05 — CERTIFICATES & RECOGNITION ══ */}
      <section id="credentials" className={styles.section}>
        <SectionMarker
          index="05"
          label="Certificates & recognition"
          title="Credentials, kept in context."
          description="Official completion certificates shown with their actual issuers — separate from volunteer participation."
        />

        <Credentials onOpen={openMedia} />
      </section>

      {/* ══ SECTION 06 — MORE DEVCON EXPERIENCES ══ */}
      <section id="experiences" className={styles.section}>
        <SectionMarker
          index="06"
          label="More DEVCON experiences"
          title="Other rooms, same community."
          description="Different spaces, shared curiosity. Every community experience creates another opportunity to learn, collaborate, and make technology more accessible."
        />

        <div className={styles.experienceList}>
          {EVENTS.map((event, i) => (
            <div key={event.id} id={event.id} className={styles.experienceAnchor}>
              <ExperienceFeature
                event={event}
                number={String(i + 1).padStart(2, "0")}
                delay={(i % 8) + 1}
                reversed={i % 2 === 1}
                onOpen={openMedia}
              />
            </div>
          ))}
        </div>

        {/* Reusable future-event slot: add confirmed activities to EVENTS. */}
        <div className={`reveal-left delay-5 ${styles.roomFuture}`}>
          <p className={styles.roomFutureKicker}>Next room</p>
          <h3 className={styles.roomFutureTitle}>
            This space is ready for the next community experience.
          </h3>
          <p className={styles.roomFutureText}>
            Future DEVCON activities, workshops, and volunteer experiences will be added here
            as they are confirmed. No unverified events are listed.
          </p>
        </div>
      </section>

      {/* ══ SECTION 07 — UPCOMING COMMUNITY ACTIVITIES ══ */}
      <section id="upcoming" className={styles.section}>
        <SectionMarker
          index="07"
          label="Upcoming community activities"
          title="The next room is still being scheduled."
          description="No future DEVCON activity is confirmed yet. When one is, it will be documented here with the same care."
        />

        <UpcomingActivities onOpen={openMedia} />
      </section>

      {/* ══ SECTION 08 — CLOSING ══ */}
      <section id="closing" className={styles.closing}>
        <div className={`reveal ${styles.closingPanel}`}>
          <p className={styles.closingKicker}>08 / Closing</p>
          <h2 className={styles.closingTitle}>
            Learning Never Stops.
            <br />
            <span className={styles.closingTitleAccent}>Neither Does Giving Back.</span>
          </h2>
          <p className={styles.closingDescription}>
            Every opportunity to learn, collaborate, and share knowledge is another step toward
            building a stronger technology community.
          </p>

          <div className={styles.closingActions}>
            <Link href="/" className={styles.closingBtn}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to portfolio
            </Link>
            <Link href="/contact" className={styles.closingLink}>
              Get in touch
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <p className={styles.closingMeta}>
            DEVCON Manila · Hour of AI Philippines 2026
          </p>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Link href="/" className={styles.footerBrand}>
            <Image
              src="/Image/Favicon/Favicon.png"
              alt=""
              width={28}
              height={28}
              className={styles.footerLogo}
            />
            <span className={styles.footerWord}>RΣNZ</span>
          </Link>

          <VisitorCounter />

          <div className={styles.footerLinks}>
            <Link href="/gdg" className={styles.footerLink}>
              ← GDG
            </Link>
            <Link href="/Gallery" className={styles.footerLink}>
              ← Gallery
            </Link>
            <Link href="/" className={styles.footerLink}>
              ← Back to Portfolio
            </Link>
          </div>
        </div>
      </footer>

      {active !== null ? (
        <Lightbox
          index={active}
          onClose={closeMedia}
          onStep={stepMedia}
          onSelectIndex={(i) => setActive(i)}
        />
      ) : null}
    </div>
  );
}
