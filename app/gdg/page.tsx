"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, ExternalLink, X, ZoomIn } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import VisitorCounter from "../components/ui/VisitorCounter";
import RevealOnScroll from "../components/shared/RevealOnScroll";
import styles from "./gdg.module.css";

/* ─────────────────────────────────────────────────────────────
   PHOTOGRAPHS — one ordered set powers every gallery + lightbox
   ───────────────────────────────────────────────────────────── */

type Photo = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  note: string;
  group: string;
};

const STAGE = "/Image/GDG/DevFest%20Main%20Stage";
const BUILD = "/Image/GDG/GDG%20DevFest%20AppBuild";

const STAGE_PHOTOS: Photo[] = [
  {
    id: "stage-room",
    src: `${STAGE}/whole.png`,
    alt: "Wide group photograph of DevFest Manila attendees on the event screen",
    caption: "The room, in one frame",
    note: "DevFest Manila · group photograph",
    group: "Main stage",
  },
  {
    id: "stage-me-1",
    src: `${STAGE}/me1.png`,
    alt: "John Renz standing in front of the large Google letters at DevFest",
    caption: "By the Google letters",
    note: "A moment outside the main stage",
    group: "Main stage",
  },
  {
    id: "stage-me-2",
    src: `${STAGE}/me2.png`,
    alt: "John Renz with fellow attendees in front of the large Google letters",
    caption: "With the community",
    note: "Between sessions",
    group: "Main stage",
  },
];

const GROOVEY_PHOTOS: Photo[] = [
  {
    id: "groovey-welcome",
    src: `${BUILD}/GDG%20DevFest%20GrooveyA.png`,
    alt: "GrooveyyPH welcome screen describing the AI-powered performing arts companion",
    caption: "Welcome to GrooveyyPH",
    note: "The GrooveyAI landing screen",
    group: "GrooveyAI",
  },
  {
    id: "groovey-menu",
    src: `${BUILD}/GDG%20DevFest%20GrooveyAI.png`,
    alt: "GrooveyAI rehearsal categories for singing, acting, dance and auditions",
    caption: "What are we rehearsing today?",
    note: "Rehearsal categories in the app",
    group: "GrooveyAI",
  },
  {
    id: "groovey-mock-1",
    src: `${BUILD}/GDG%20DevFest%20GrooveyAI3.png`,
    alt: "Phone mockup showing the GrooveyAI rehearsal menu",
    caption: "The rehearsal menu, on device",
    note: "Mockup from the build",
    group: "GrooveyAI",
  },
  {
    id: "groovey-detail",
    src: `${BUILD}/GDG%20DevFest%20GrooveyAI4.png`,
    alt: "GrooveyAI coaching detail page for performing arts practice",
    caption: "A coaching prompt, in detail",
    note: "Performing arts guidance",
    group: "GrooveyAI",
  },
  {
    id: "groovey-mock-2",
    src: `${BUILD}/GDG%20DevFest%20GrooveyAII.png`,
    alt: "Phone mockup showing the GrooveyyPH welcome screen",
    caption: "Back to the welcome screen",
    note: "Mobile presentation",
    group: "GrooveyAI",
  },
  {
    id: "groovey-close",
    src: `${BUILD}/GDG%20DevFest%20GrooveyAI5.png`,
    alt: "Close, angled view of the GrooveyyPH welcome page on a laptop",
    caption: "On screen, up close",
    note: "A detail from the session",
    group: "GrooveyAI",
  },
];

const CONTEXT_PHOTOS: Photo[] = [
  {
    id: "context-appbuild",
    src: `${BUILD}/GDG%20DevFest%20AppBuild.png`,
    alt: "App Build welcome screen listing Google Stitch, Google AI Studio and Google Antigravity",
    caption: "Where we started — the App Build brief",
    note: "The tools laid out for the hands-on session",
    group: "App build",
  },
  {
    id: "context-online",
    src: `${BUILD}/GDG%20DevFest%20Online.png`,
    alt: "DevFest Cloud Manila Hands-on Sessions slide dated October 10, 2026",
    caption: "Hands-on Sessions",
    note: "October 10, 2026 · Hybrid · Online + The Green Lounge Events Place, BTTC Centre, Ortigas",
    group: "App build",
  },
  {
    id: "context-deploy",
    src: `${BUILD}/GDG%20DevFest%20Online1.png`,
    alt: "Session slide titled From Idea to Deployment: Building with Google Antigravity",
    caption: "From idea to deployment",
    note: "Building with Google Antigravity",
    group: "App build",
  },
  {
    id: "context-stitch",
    src: `${BUILD}/GDG%20DevFest%20Stitch.png`,
    alt: "Design canvas with mobile app screens arranged in Google Stitch",
    caption: "Designing in Stitch",
    note: "Screens laid out in the design canvas",
    group: "App build",
  },
];

const PHOTOS = [...STAGE_PHOTOS, ...GROOVEY_PHOTOS, ...CONTEXT_PHOTOS];

const photoIndex = (id: string) => PHOTOS.findIndex((photo) => photo.id === id);

/* ─────────────────────────────────────────────────────────────
   SMALL EDITORIAL PRIMITIVES
   ───────────────────────────────────────────────────────────── */

function SectionMarker({
  index,
  label,
  title,
  description,
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="mb-10 sm:mb-12">
      <div className="mb-5 flex items-center gap-3">
        <span className="font-mono text-[10px] tracking-[0.2em] text-muted">{index}</span>
        <span className="h-px w-9 bg-line-strong" aria-hidden="true" />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          {label}
        </span>
      </div>
      <h2 className="heading-section text-[clamp(1.9rem,4.8vw,3rem)] text-ink">{title}</h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </header>
  );
}

function PhotoTile({
  photo,
  ratio,
  sizes,
  onOpen,
  indexed = true,
  priority = false,
  className = "",
}: {
  photo: Photo;
  ratio: string;
  sizes: string;
  onOpen: (id: string) => void;
  indexed?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const number = photoIndex(photo.id);

  return (
    <figure className={`reveal ${className}`}>
      <button
        type="button"
        onClick={() => onOpen(photo.id)}
        aria-label={`Open image: ${photo.caption}`}
        className={`group relative block w-full overflow-hidden border border-line bg-surface text-left transition-[border-color,transform] duration-500 hover:border-line-strong focus-visible:border-ink ${styles.frame} ${styles.grainFrame}`}
      >
        <span className={`relative block w-full ${ratio}`}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            priority={priority}
            loading={priority ? "eager" : undefined}
            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.035]"
          />
        </span>
        <span
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />
        <span
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-white/25 bg-black/35 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          aria-hidden="true"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </span>
      </button>
      <figcaption className="flex items-start gap-3 pt-3">
        {indexed ? (
          <span className="mt-0.5 shrink-0 font-mono text-[10px] tracking-wider text-muted">
            {String(number + 1).padStart(2, "0")}
          </span>
        ) : null}
        <span>
          <span className="block text-sm font-semibold leading-snug text-ink">{photo.caption}</span>
          <span className="mt-0.5 block text-xs leading-snug text-muted">{photo.note}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/* ─────────────────────────────────────────────────────────────
   ACCESSIBLE LIGHTBOX
   ───────────────────────────────────────────────────────────── */

function Lightbox({
  index,
  onClose,
  onStep,
}: {
  index: number;
  onClose: () => void;
  onStep: (direction: 1 | -1) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const photo = PHOTOS[index];

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;

    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onStep(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onStep(-1);
      } else if (event.key === "Tab") {
        const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>("button");
        if (!buttons || buttons.length === 0) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [onClose, onStep]);

  const navButton =
    "group absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/15 bg-black/40 text-white/80 transition-colors hover:border-white/40 hover:bg-black/70 hover:text-white focus-visible:text-white sm:h-11 sm:w-11";

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${photo.caption}`}
      className={`fixed inset-0 z-[100] flex flex-col bg-[#080808]/96 text-white backdrop-blur-sm ${styles.lightbox}`}
    >
      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-4 py-3.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
            {photo.group}
          </span>
          <span className="font-mono text-[10px] tracking-[0.14em] text-white/30">
            {String(index + 1).padStart(2, "0")} / {String(PHOTOS.length).padStart(2, "0")}
          </span>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-white/75 transition-colors hover:border-white/40 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <button
          type="button"
          onClick={() => onStep(-1)}
          aria-label="Previous image"
          className={`${navButton} left-3 sm:left-6`}
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onStep(1)}
          aria-label="Next image"
          className={`${navButton} right-3 sm:right-6`}
        >
          <ArrowLeft className="h-4 w-4 rotate-180" />
        </button>
        <div className="absolute inset-0 flex items-center justify-center px-14 py-5 sm:px-24 sm:py-8">
          <div className={`relative h-full w-full ${styles.lightboxImage}`}>
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      </div>

      <div className="shrink-0 border-t border-white/10 px-4 py-4 sm:px-6">
        <p className="text-sm font-semibold text-white">{photo.caption}</p>
        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/40">
          {photo.note}
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   PAGE
   ───────────────────────────────────────────────────────────── */

export default function GDGPage() {
  const [active, setActive] = useState<number | null>(null);

  const openPhoto = useCallback((id: string) => {
    const index = photoIndex(id);
    if (index >= 0) setActive(index);
  }, []);

  const closePhoto = useCallback(() => setActive(null), []);

  const stepPhoto = useCallback((direction: 1 | -1) => {
    setActive((current) =>
      current === null ? current : (current + direction + PHOTOS.length) % PHOTOS.length,
    );
  }, []);

  const hero = PHOTOS[photoIndex("stage-me-1")];
  const heroGroup = PHOTOS[photoIndex("stage-me-2")];

  return (
    <div id="devfest-top">
      <RevealOnScroll />

      {/* ── HERO ── */}
      <section className="pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Community journal / 2026
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            GDG — DevFest
          </span>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="reveal mb-7 flex items-center gap-3">
              <div className="relative h-9 w-9 shrink-0">
                <Image
                  src="/Image/Community/gdg-logo.png"
                  alt="Google Developer Groups logo"
                  fill
                  sizes="36px"
                  className="object-contain"
                  priority
                />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Google Developer Groups · Philippines
              </span>
            </div>

            <h1 className="reveal delay-1 heading-display text-[clamp(3.4rem,10vw,6.4rem)] text-ink">
              DevFest
              <br />
              <span className="text-muted">Manila</span>
              <br />
              2026
            </h1>

            <p className="reveal delay-2 mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
              October 10, 2026 — Hybrid · Online + The Green Lounge Events Place, BTTC Centre, Ortigas
            </p>

            <p className="reveal delay-3 mt-5 max-w-xl text-[15px] leading-[1.85] text-muted sm:text-base">
              A day of sessions, hands-on building, and a room full of people who like making things.
              These are my photographs and notes from DevFest Manila — from the main stage to the
              App Build table, where I worked on GrooveyyPH.
            </p>

            <div className="reveal delay-4 mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#main-stage"
                className="btn-primary no-underline"
              >
                The photographs
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#app-build"
                className="btn-ghost no-underline"
              >
                GrooveyAI at App Build
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="reveal delay-2 lg:col-span-6">
            <div className="flex items-end gap-3">
              <div className={`w-[62%] shrink-0 ${styles.frame} ${styles.grainFrame}`}>
                <PhotoTile
                  photo={hero}
                  ratio="aspect-[3/4]"
                  sizes="(max-width: 1024px) 60vw, 28vw"
                  onOpen={openPhoto}
                  indexed={false}
                  priority
                />
              </div>
              <div className="w-[38%] translate-y-5 sm:translate-y-8">
                <PhotoTile
                  photo={heroGroup}
                  ratio="aspect-[3/4]"
                  sizes="(max-width: 1024px) 36vw, 17vw"
                  onOpen={openPhoto}
                  indexed={false}
                />
              </div>
            </div>
            <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Click any photograph to view it full size
            </p>
          </div>
        </div>

        <div className="reveal mt-14 grid grid-cols-1 gap-5 border-t border-line pt-6 sm:grid-cols-3 sm:gap-0">
          {[
            { label: "Event", value: "DevFest Manila 2026" },
            {
              label: "Venue",
              value: "The Green Lounge Events Place, BTTC Centre, Ortigas",
            },
            { label: "I brought", value: "GrooveyyPH — an AI performing arts companion" },
          ].map((item, i) => (
            <div
              key={item.label}
              className={`sm:px-6 ${i === 0 ? "sm:pl-0" : "sm:border-l sm:border-line"}`}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                {item.label}
              </p>
              <p className="mt-2 text-sm font-semibold text-ink">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── MAIN STAGE ── */}
      <section id="main-stage" className="border-t border-line py-16 sm:py-24">
        <SectionMarker
          index="01"
          label="Main stage"
          title="The room, the people"
          description="A short photographic record of the day — the crowd from the main stage, and a couple of frames outside with the Google letters."
        />

        <div className="space-y-10 sm:space-y-12">
          <PhotoTile
            photo={PHOTOS[photoIndex("stage-room")]}
            ratio="aspect-[16/9]"
            sizes="(max-width: 1024px) 100vw, 900px"
            onOpen={openPhoto}
            priority
          />

          <div className="grid gap-10 sm:grid-cols-12 sm:gap-8">
            <div className="sm:col-span-7">
              <PhotoTile
                photo={PHOTOS[photoIndex("stage-me-1")]}
                ratio="aspect-[3/4]"
                sizes="(max-width: 640px) 100vw, 55vw"
                onOpen={openPhoto}
              />
            </div>
            <div className="sm:col-span-5 sm:pt-16">
              <PhotoTile
                photo={PHOTOS[photoIndex("stage-me-2")]}
                ratio="aspect-[3/4]"
                sizes="(max-width: 640px) 100vw, 38vw"
                onOpen={openPhoto}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── APP BUILD ── */}
      <section id="app-build" className="border-t border-line py-16 sm:py-24">
        <SectionMarker
          index="02"
          label="App build"
          title="An afternoon of making"
          description="The hands-on session began with a simple brief: pick a tool, shape an idea, and build something you can show someone. I spent the afternoon with GrooveyAI."
        />

        {/* Featured project */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <PhotoTile
              photo={PHOTOS[photoIndex("groovey-welcome")]}
              ratio="aspect-[16/10]"
              sizes="(max-width: 1024px) 100vw, 52vw"
              onOpen={openPhoto}
            />
          </div>

          <div className="reveal delay-1 lg:col-span-5 lg:pt-2">
            <span className="inline-block border border-line bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Featured project
            </span>
            <h3 className="heading-section mt-5 text-3xl text-ink sm:text-4xl">
              GrooveyAI
              <span className="mt-1 block text-lg font-medium text-muted sm:text-xl">
                / GrooveyyPH
              </span>
            </h3>
            <p className="mt-5 text-sm leading-[1.85] text-muted">
              An AI-powered performing arts companion — a place to ask about vocal technique,
              choreography, monologue beats, and audition prep. The idea was to make guidance that
              feels specific to the performer, not a generic chat window.
            </p>
            <p className="mt-3 text-sm leading-[1.85] text-muted">
              I built it during the session and brought it home as a separate project alongside the
              Groove capstone platform.
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {["Google Stitch", "Google AI Studio", "Google Antigravity"].map((tag) => (
                <span
                  key={tag}
                  className="border border-line bg-surface-2 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="https://grooveyph.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary no-underline"
              >
                View project
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://github.com/johnrenz-bot/GroooveyAI-"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost no-underline"
              >
                <FaGithub className="h-3.5 w-3.5" />
                Source
              </a>
            </div>
          </div>
        </div>

        {/* Screens from the build */}
        <div className="mt-16">
          <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-line pb-3">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Screens from the build
            </h3>
            <span className="font-mono text-[10px] tracking-wider text-muted">06 frames</span>
          </div>

          <div className="grid gap-8 sm:grid-cols-12 sm:gap-6">
            <div className="sm:col-span-7">
              <PhotoTile
                photo={PHOTOS[photoIndex("groovey-menu")]}
                ratio="aspect-[16/9]"
                sizes="(max-width: 640px) 100vw, 55vw"
                onOpen={openPhoto}
              />
            </div>
            <div className="sm:col-span-5">
              <PhotoTile
                photo={PHOTOS[photoIndex("groovey-mock-1")]}
                ratio="aspect-[4/3]"
                sizes="(max-width: 640px) 100vw, 38vw"
                onOpen={openPhoto}
              />
            </div>
            <div className="sm:col-span-4">
              <PhotoTile
                photo={PHOTOS[photoIndex("groovey-detail")]}
                ratio="aspect-[4/3]"
                sizes="(max-width: 640px) 100vw, 30vw"
                onOpen={openPhoto}
              />
            </div>
            <div className="sm:col-span-4">
              <PhotoTile
                photo={PHOTOS[photoIndex("groovey-mock-2")]}
                ratio="aspect-[4/3]"
                sizes="(max-width: 640px) 100vw, 30vw"
                onOpen={openPhoto}
              />
            </div>
            <div className="sm:col-span-4">
              <PhotoTile
                photo={PHOTOS[photoIndex("groovey-close")]}
                ratio="aspect-[4/3]"
                sizes="(max-width: 640px) 100vw, 30vw"
                onOpen={openPhoto}
              />
            </div>
          </div>
        </div>

        {/* Around the session */}
        <div className="mt-16 border-t border-line pt-10">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Around the session
            </h3>
            <span className="font-mono text-[10px] tracking-wider text-muted">
              Context, not separate projects
            </span>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 sm:gap-6">
            <PhotoTile
              photo={PHOTOS[photoIndex("context-appbuild")]}
              ratio="aspect-[16/10]"
              sizes="(max-width: 640px) 100vw, 45vw"
              onOpen={openPhoto}
            />
            <PhotoTile
              photo={PHOTOS[photoIndex("context-online")]}
              ratio="aspect-[16/10]"
              sizes="(max-width: 640px) 100vw, 45vw"
              onOpen={openPhoto}
            />
            <PhotoTile
              photo={PHOTOS[photoIndex("context-deploy")]}
              ratio="aspect-[16/10]"
              sizes="(max-width: 640px) 100vw, 45vw"
              onOpen={openPhoto}
            />
            <PhotoTile
              photo={PHOTOS[photoIndex("context-stitch")]}
              ratio="aspect-[16/10]"
              sizes="(max-width: 640px) 100vw, 45vw"
              onOpen={openPhoto}
            />
          </div>

          <p className="reveal mt-8 max-w-2xl text-sm leading-[1.85] text-muted">
            The session slides set the frame — a hands-on afternoon, then the messy middle of
            turning notes into screens. Stitch was where the layout started to take shape before the
            rest of the build came together.
          </p>
        </div>
      </section>

      {/* ── PERSONAL EXPERIENCE ── */}
      <section id="reflection" className="border-t border-line py-16 sm:py-24">
        <SectionMarker index="03" label="Reflection" title="What stayed with me" />

        <div className="grid gap-12 md:grid-cols-12 md:gap-14">
          <div className="reveal space-y-5 md:col-span-7">
            <p className="text-[15px] leading-[1.9] text-muted sm:text-base">
              I came to the hands-on session curious about how far a small idea could go in an
              afternoon. GrooveyyPH started with a simple question: what if a performer had one place
              to ask about vocal technique, choreography, or audition prep? By the end of the session
              it had a name, a face, and a few screens I could actually click through.
            </p>
            <p className="text-[15px] leading-[1.9] text-muted sm:text-base">
              Most of the work was in the unglamorous parts — shaping prompts, writing the copy,
              checking how the categories read, and moving things around until the flow made sense.
              That was the part I enjoyed. It felt less like following a tutorial and more like
              making something with a point of view.
            </p>
            <p className="text-[15px] leading-[1.9] text-muted sm:text-base">
              What I took home was less about any single tool and more about the room. People were
              building side by side, sharing small wins, and debugging out loud. It is a good
              reminder of why I like developer communities: you learn fastest when everyone is close
              enough to see what you are making.
            </p>
          </div>

          <aside className="reveal delay-1 md:col-span-5">
            <blockquote className="border-l-2 border-ink pl-6">
              <p className="font-display text-xl font-semibold leading-snug tracking-tight text-ink sm:text-2xl">
                The best part was building next to people who were just as curious about what the
                tools could become.
              </p>
            </blockquote>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Took home
                </p>
                <p className="mt-2 text-sm text-ink">A working prototype</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Left with
                </p>
                <p className="mt-2 text-sm text-ink">A few new questions</p>
              </div>
            </div>
            <Link
              href="/devcon"
              className="group mt-10 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
            >
              More community notes — DEVCON
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </aside>
        </div>
      </section>

      {/* ── FOOTER ── */}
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
        <Lightbox index={active} onClose={closePhoto} onStep={stepPhoto} />
      ) : null}
    </div>
  );
}
