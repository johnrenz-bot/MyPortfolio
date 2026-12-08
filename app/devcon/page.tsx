"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import VisitorCounter from "../components/ui/VisitorCounter";
import RevealOnScroll from "../components/shared/RevealOnScroll";
import SectionMarker from "./components/SectionMarker";
import HeroBackdrop from "./components/HeroBackdrop";
import ExperienceFeature from "./components/ExperienceFeature";
import EventGallery from "./components/EventGallery";
import DevconCertificate from "./components/DevconCertificate";
import CommunityTimeline from "./components/CommunityTimeline";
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
   Developer community experiences · events ·
   gallery · verified recognition · timeline

   DEVCON Manila + connected developer community
   events. (GDG lives separately on /gdg.)
   ───────────────────────────────────────────── */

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
      <section className={styles.hero}>
        <HeroBackdrop />

        <div className={styles.heroInner}>
          <div className="reveal">
            <div className={styles.communityBadge}>
              <span className="relative h-6 w-6 shrink-0">
                <Image
                  src="/Image/Community/devcon17-logo.png"
                  alt="DEVCON17 logo"
                  fill
                  sizes="24px"
                  className="object-contain"
                  priority
                />
              </span>
              <span className={styles.communityBadgeText}>DEVCON identity</span>
              <span className={styles.badgeDivider} aria-hidden="true" />
              <span className={styles.communityBadgeTag}>
                <span className={styles.pulseDot} aria-hidden="true" />
                Community involvement
              </span>
            </div>
          </div>

          <h1 className={`reveal delay-1 ${styles.heroTitle}`}>
            Connected by Technology.
            <br />
            <span className={styles.heroTitleAccent}>Driven by Community.</span>
          </h1>

          <p className={`reveal delay-2 ${styles.heroDescription}`}>
            Exploring technology, connecting with fellow innovators, and growing through
            meaningful experiences in the developer community.
          </p>

          <div className={`reveal delay-3 ${styles.heroActions}`}>
            <a href="#experiences" className={styles.btnPrimary}>
              Featured experiences
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a href="#gallery" className={styles.btnGhost}>
              Visual journal
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* community involvement indicator */}
          <div className={`reveal delay-4 ${styles.heroStats}`}>
            {[
              { n: `${EVENTS.length}`, label: "Events documented" },
              { n: "2", label: "Volunteer roles" },
              { n: `${MEDIA.length}`, label: "Photographs + certificate" },
              { n: "1", label: "Verified recognition" },
            ].map((s) => (
              <div key={s.label} className={styles.heroStat}>
                <span className={styles.heroStatNumber}>{s.n}</span>
                <span className={styles.heroStatLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* visual transition */}
        <div className={styles.heroTransition} aria-hidden="true">
          <span className={styles.transitionLine} />
        </div>
      </section>

      {/* ══ SECTION 02 — ABOUT MY DEVCON EXPERIENCE ══ */}
      <section id="about-experience" className={styles.section}>
        <SectionMarker
          index="02"
          label="About my experience"
          title="Learning in the room with everyone else."
          description="A short, honest look at how I've been showing up in the DEVCON Manila community."
        />

        <div className={styles.story}>
          {/* image composition */}
          <div className={`reveal ${styles.storyImages}`}>
            <button
              type="button"
              onClick={() => openMedia(CAMP_RUN_PHOTOS[1].id)}
              aria-label={`Enlarge photograph: ${CAMP_RUN_PHOTOS[1].caption}`}
              className={styles.storyImageWideButton}
            >
              <span className="relative block w-full h-full">
                <Image
                  src={CAMP_RUN_PHOTOS[1].src}
                  alt={CAMP_RUN_PHOTOS[1].alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 55vw"
                  className="object-cover"
                />
              </span>
            </button>

            <button
              type="button"
              onClick={() => openMedia(CORE_AI_PHOTOS[1].id)}
              aria-label={`Enlarge photograph: ${CORE_AI_PHOTOS[1].caption}`}
              className={styles.storyImageButton}
            >
              <span className="relative block w-full h-full">
                <Image
                  src={CORE_AI_PHOTOS[1].src}
                  alt={CORE_AI_PHOTOS[1].alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover"
                />
              </span>
            </button>

            <button
              type="button"
              onClick={() => openMedia(MUG_PHOTOS[1].id)}
              aria-label={`Enlarge photograph: ${MUG_PHOTOS[1].caption}`}
              className={`${styles.storyImageButton} ${styles.storyImageOffset}`}
            >
              <span className="relative block w-full h-full">
                <Image
                  src={MUG_PHOTOS[1].src}
                  alt={MUG_PHOTOS[1].alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover"
                />
              </span>
            </button>
          </div>

          {/* editorial text */}
          <div className={`reveal delay-1 ${styles.storyText}`}>
            <p className={styles.storyLead}>
              I&apos;m a junior developer who keeps showing up in spaces where people learn,
              build, and share what they&apos;re working on.
            </p>
            <p>
              With DEVCON Manila, my involvement so far has been on the volunteer side. At
              Camp Run, I helped keep an overnight agentic-AI workshop and mini hackathon
              running smoothly — slide QA, internet and AV readiness, demo setup, and testing
              before the room found the issues. At CORE-AI, I volunteered as technical support
              for a hands-on AI workshop at Letran. And at community meetups, I show up to
              learn.
            </p>
            <p>
              What pulls me back isn&apos;t just the technology. It&apos;s the room full of
              people figuring things out together, and how quickly you learn when everyone
              around you is building at the same time.
            </p>
            <p className={styles.storyNote}>
              These are my verified community experiences — written plainly, without exaggeration.
            </p>
          </div>
        </div>
      </section>

      {/* ══ SECTION 03 — FEATURED ACTIVITIES & EXPERIENCES ══ */}
      <section id="experiences" className={styles.section}>
        <SectionMarker
          index="03"
          label="Featured activities & experiences"
          title="Things I showed up for."
          description="Real events, honest roles, and what happened. Everything here comes from verified existing project records."
        />

        <div className={styles.experienceList}>
          {EVENTS.map((event, i) => (
            <div key={event.id} id={event.id} className={styles.experienceAnchor}>
              <ExperienceFeature
                event={event}
                number={String(i + 1).padStart(2, "0")}
                reversed={i % 2 === 1}
                onOpen={openMedia}
              />
            </div>
          ))}
        </div>
      </section>

      {/* ══ SECTION 04 — EVENT & ACTIVITY GALLERY ══ */}
      <section id="gallery" className={styles.section}>
        <SectionMarker
          index="04"
          label="Event & activity gallery"
          title="A visual journal."
          description="Real DEVCON photographs across Camp Run, CORE-AI, and MUG Manila. Mixed proportions, captions, full-screen viewing."
        />
        <EventGallery onOpen={openMedia} />
      </section>

      {/* ══ SECTION 05 — ACHIEVEMENTS & RECOGNITION ══ */}
      <section id="achievements" className={styles.section}>
        <SectionMarker
          index="05"
          label="Achievements & recognition"
          title="Verified recognition."
          description="Only verified achievements from existing records. Ordinary attendance isn't listed as an award."
        />
        <DevconCertificate onOpen={openMedia} />
      </section>

      {/* ══ SECTION 06 — COMMUNITY TIMELINE ══ */}
      <section id="journey" className={styles.section}>
        <SectionMarker
          index="06"
          label="My community timeline"
          title="The journey, in order."
          description="Verified events from my DEVCON experiences, chronological. Dates, roles, and details only where they're confirmed."
        />
        <CommunityTimeline onOpen={openMedia} />
      </section>

      {/* ══ SECTION 07 — CLOSING ══ */}
      <section id="closing" className={styles.closing}>
        <div className={styles.closingInner}>
          <p className={styles.closingKicker}>07 / Closing</p>
          <h2 className={styles.closingTitle}>Keep Learning. Keep Building. Keep Connecting.</h2>
          <p className={styles.closingDescription}>
            Every community experience is an opportunity to learn something new, meet inspiring
            people, and take another step forward in my journey as a developer.
          </p>

          <div className={styles.closingActions}>
            <Link href="/" className={styles.btnPrimary}>
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to portfolio
            </Link>
            <a href="#experiences" className={styles.btnGhost}>
              Revisit experiences
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className={styles.footer}>
        <div className="flex flex-col gap-5 py-9 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="group flex items-center gap-2.5">
            <div className="relative h-7 w-7 shrink-0">
              <Image
                src="/Image/Favicon/Favicon.png"
                alt="Official Logo"
                width={28}
                height={28}
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <p className="text-lg font-black uppercase tracking-[-0.06em] transition-opacity group-hover:opacity-70">
              RΣNZ
            </p>
          </Link>
          <VisitorCounter />
          <div className="flex flex-wrap gap-4">
            <Link
              href="/gdg"
              className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-60 transition-colors hover:opacity-100"
            >
              ← GDG
            </Link>
            <Link
              href="/Gallery"
              className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-60 transition-colors hover:opacity-100"
            >
              ← Gallery
            </Link>
            <Link
              href="/"
              className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-60 transition-colors hover:opacity-100"
            >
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
