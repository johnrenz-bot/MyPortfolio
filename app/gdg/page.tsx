"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import VisitorCounter from "../components/ui/VisitorCounter";
import RevealOnScroll from "../components/shared/RevealOnScroll";
import SectionMarker from "./components/SectionMarker";
import NetworkVisual from "./components/NetworkVisual";
import EventHighlight from "./components/EventHighlight";
import CloudFeature from "./components/CloudFeature";
import CertificateGallery from "./components/CertificateGallery";
import JourneyTimeline from "./components/JourneyTimeline";
import Lightbox from "./components/Lightbox";
import { MEDIA, mediaIndex } from "./data";
import styles from "./gdg.module.css";

/* ─────────────────────────────────────────────────────────────
   GDG — MY DEVELOPER COMMUNITY JOURNEY
   Google Developer ecosystem · events · certificates · learning

   1. Community · DevFest Manila 2026 (onsite, Nov 27, 2026)
   2. Community · GDG Cloud Manila DevFest (Oct 10, 2026)
   ───────────────────────────────────────────────────────────── */

export default function GDGPage() {
  const [active, setActive] = useState<number | null>(null);

  const openPhoto = useCallback((id: string) => {
    const index = mediaIndex(id);
    if (index >= 0) setActive(index);
  }, []);

  const closePhoto = useCallback(() => setActive(null), []);

  const stepPhoto = useCallback((direction: 1 | -1) => {
    setActive((current) =>
      current === null ? current : (current + direction + MEDIA.length) % MEDIA.length,
    );
  }, []);

  return (
    <div id="gdg-top">
      <RevealOnScroll />

      {/* ══ SECTION 01 — HERO ══ */}
      <section className={`relative pt-10 pb-16 sm:pt-14 sm:pb-24 ${styles.hero}`}>
        {/* animated Google-inspired shapes */}
        <div className={styles.shapes} aria-hidden="true">
          <span className={`${styles.shape} ${styles.shapeSquare} ${styles.shapeBlue}`} />
          <span className={`${styles.shape} ${styles.shapeCircle} ${styles.shapeRed}`} />
          <span className={`${styles.shape} ${styles.shapeTriangle} ${styles.shapeYellow}`} />
          <span className={`${styles.shape} ${styles.shapeSquare} ${styles.shapeGreen}`} />
          <span className={`${styles.shape} ${styles.shapeCircle} ${styles.shapeBlue}`} />
        </div>

        <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            01 / Introduction · Community journal 2026
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Google Developer Groups
          </span>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="relative lg:col-span-6">
            {/* GDG community label */}
            <div className="reveal mb-7 flex">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 shadow-card">
                <span className="relative h-7 w-7 shrink-0">
                  <Image
                    src="/Image/Community/gdg-logo.png"
                    alt="Google Developer Groups logo"
                    fill
                    sizes="28px"
                    className="object-contain"
                    priority
                  />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  GDG community
                </span>
                <span className="h-3 w-px bg-line" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                  Developer journey
                </span>
              </span>
            </div>

            <h1 className="reveal delay-1 heading-display text-[clamp(2.6rem,7.5vw,4.9rem)] text-ink">
              Building Connections.
              <br />
              Exploring Technology.
              <br />
              <span className="text-muted">Growing Together.</span>
            </h1>

            <p className="reveal delay-2 mt-6 max-w-xl text-[15px] leading-[1.85] text-muted sm:text-base">
              Exploring the Google Developer ecosystem through community experiences, technology
              events, and continuous learning.
            </p>

            {/* community activity indicator */}
            <div className="reveal delay-3 mt-7 flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                <span className={styles.pulseDot} aria-hidden="true" />
                Community experiences
              </span>
              <span className="h-3 w-px bg-line" aria-hidden="true" />
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                <span className={styles.pulseDot} data-color="yellow" aria-hidden="true" />
                02 certificates
              </span>
              <span className="h-3 w-px bg-line" aria-hidden="true" />
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                <span className={styles.pulseDot} data-color="green" aria-hidden="true" />
                Google Developer ecosystem
              </span>
            </div>

            <div className="reveal delay-4 mt-9 flex flex-wrap items-center gap-3">
              <a href="#devfest-manila" className="btn-primary no-underline">
                DevFest Manila 2026
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a href="#gdg-cloud-manila" className="btn-ghost no-underline">
                GDG Cloud Manila DevFest
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* animated community / network graphic */}
          <div className="reveal delay-2 flex flex-col justify-center lg:col-span-6">
            <NetworkVisual />
            <p className="mx-auto mt-3 max-w-sm text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              People. Ideas. Shared learning. Connected community.
            </p>
          </div>
        </div>
      </section>

      {/* ══ SECTION 02 — FEATURED EVENT: DEVFEST MANILA 2026 ══ */}
      <section id="devfest-manila" className="border-t border-line py-16 sm:py-24">
        <SectionMarker
          index="02"
          label="Community & events"
          title="DevFest Manila 2026"
          description="Onsite developer community participation with Google Developer Groups. The event, my certificate, and the photographs."
        />
        <EventHighlight onOpen={openPhoto} />
      </section>

      {/* ══ SECTION 03 — GDG CLOUD MANILA DEVFEST ══ */}
      <section id="gdg-cloud-manila" className="border-t border-line py-16 sm:py-24">
        <SectionMarker
          index="03"
          label="Events & certificates"
          title="GDG Cloud Manila DevFest"
          description="A hands-on session completion certificate from GDG Cloud Manila in the Google Developer ecosystem."
        />
        <CloudFeature onOpen={openPhoto} />
      </section>

      {/* ══ SECTION 04 — CERTIFICATE COLLECTION ══ */}
      <section id="certificate-collection" className="border-t border-line py-16 sm:py-24">
        <SectionMarker
          index="04"
          label="Certificate collection"
          title="My certificates"
          description="Both certificates in one place. Preview, enlarge, and move between certificates and event photography."
        />
        <CertificateGallery onOpen={openPhoto} />
      </section>

      {/* ══ SECTION 05 — DEVELOPER COMMUNITY TIMELINE ══ */}
      <section id="journey" className="border-t border-line py-16 sm:py-24">
        <SectionMarker
          index="05"
          label="Journey"
          title="Developer community timeline."
          description="Verified events from my certificates and repository records. Dates, names, and details only where they're confirmed."
        />
        <JourneyTimeline onOpen={openPhoto} />
      </section>

      {/* ══ SECTION 06 — CLOSING ══ */}
      <section id="closing" className="relative border-t border-line py-20 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <div className="reveal mb-5 flex items-center justify-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.2em] text-muted">06</span>
            <span className="h-px w-9 bg-line-strong" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Closing
            </span>
          </div>

          <h2 className="reveal delay-1 heading-display text-[clamp(2.2rem,6vw,4.2rem)] text-ink">
            Technology Is Better When We Grow Together.
          </h2>

          <p className="reveal delay-2 mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Every community experience is an opportunity to learn, exchange ideas, and become a
            better developer. I&apos;m looking forward to discovering more, building more, and
            connecting with the people shaping technology.
          </p>

          <div className="reveal delay-3 mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href="#certificate-collection" className="btn-primary no-underline">
              Certificate collection
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href="#devfest-manila" className="btn-ghost no-underline">
              DevFest Manila
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <Link href="/community" className="btn-ghost no-underline">
              Community
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="border-t border-line">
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
            <p className="text-lg font-black uppercase tracking-[-0.06em] text-ink transition-opacity group-hover:opacity-70">
              RΣNZ
            </p>
          </Link>
          <VisitorCounter />
          <nav className="flex flex-wrap items-center gap-5" aria-label="Related pages">
            <Link
              href="/devcon"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
            >
              Devcon →
            </Link>
            <Link
              href="/Gallery"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
            >
              ← Gallery
            </Link>
            <Link
              href="/"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
            >
              ← Portfolio
            </Link>
          </nav>
        </div>
      </footer>

      {active !== null ? (
        <Lightbox
          index={active}
          onClose={closePhoto}
          onStep={stepPhoto}
          onSelectIndex={(i) => setActive(i)}
        />
      ) : null}
    </div>
  );
}
