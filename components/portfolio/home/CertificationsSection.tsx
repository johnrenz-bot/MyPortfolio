"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, ExternalLink, X } from "lucide-react";
import { CERTIFICATIONS } from "@/data/certifications";
import type { Certification } from "@/types";

/** Intrinsic dimensions keep each certificate at its natural shape — no crop, no stretch. */
const DIMENSIONS: Record<string, { width: number; height: number }> = {
  "cert-systems-administration": { width: 1650, height: 1275 },
  "cert-java-fundamentals": { width: 1650, height: 1275 },
  "cert-alpha-centauri": { width: 1275, height: 1650 },
  "cert-sunlife-bizdev": { width: 1491, height: 1055 },
  "cert-boxhive": { width: 1755, height: 1241 },
  "cert-canva": { width: 1395, height: 989 },
  "cert-gdg-cloud": { width: 3000, height: 1688 },
  "cert-datacamp-snowflake": { width: 2500, height: 1442 },
  "cert-datacamp-snowflake-sql": { width: 2500, height: 1442 },
  "cert-core-ai": { width: 2000, height: 1414 },
  "cert-dict-uiux": { width: 3509, height: 2480 },
  "cert-google-ux": { width: 3300, height: 2550 },
  "cert-ixdf": { width: 1320, height: 900 },
  "cert-accenture": { width: 3508, height: 2481 },
};

const dimensionsFor = (cert: Certification) =>
  DIMENSIONS[cert.id] ?? { width: 1600, height: 1100 };

const GALLERY_SIZES =
  "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw";

/* ─────────────────────────────────────────────────────────────
   CERTIFICATE TILE — image only, no surrounding card
   ───────────────────────────────────────────────────────────── */

function CertificateTile({
  cert,
  index,
  onOpen,
  priority,
}: {
  cert: Certification;
  index: number;
  onOpen: (index: number) => void;
  priority: boolean;
}) {
  const { width, height } = dimensionsFor(cert);

  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`View certificate: ${cert.title}`}
      className="reveal group relative mb-8 block w-full break-inside-avoid text-left transition-[z-index] duration-300 hover:z-10 focus-visible:z-10"
      style={{ animationDelay: `${Math.min(index, 6) * 0.05}s` }}
    >
      <span className="relative block overflow-hidden">
        <Image
          src={cert.image}
          alt={cert.title}
          width={width}
          height={height}
          sizes={GALLERY_SIZES}
          priority={priority}
          className="h-auto w-full object-contain drop-shadow-[0_1px_6px_rgba(0,0,0,0.10)] transition-[transform,filter] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.05] group-hover:brightness-[1.04] group-hover:drop-shadow-[0_18px_28px_rgba(0,0,0,0.22)] group-focus-visible:-translate-y-1 group-focus-visible:scale-[1.05] group-focus-visible:brightness-[1.04] group-focus-visible:drop-shadow-[0_18px_28px_rgba(0,0,0,0.22)] dark:drop-shadow-[0_2px_14px_rgba(0,0,0,0.35)] dark:group-hover:drop-shadow-[0_20px_34px_rgba(0,0,0,0.55)] dark:group-focus-visible:drop-shadow-[0_20px_34px_rgba(0,0,0,0.55)] motion-reduce:transition-none motion-reduce:group-hover:transform-none"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-3 pb-3 pt-10 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
        >
          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-white">
            View certificate
          </span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-white/90" />
        </span>
      </span>
    </button>
  );
}

/* ─────────────────────────────────────────────────────────────
   LIGHTBOX
   ───────────────────────────────────────────────────────────── */

function CertificateLightbox({
  index,
  isOpen,
  onClose,
  onStep,
}: {
  index: number;
  isOpen: boolean;
  onClose: () => void;
  onStep: (direction: 1 | -1) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const cert = CERTIFICATIONS[index];

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const focusFrame = window.requestAnimationFrame(() => closeRef.current?.focus());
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
        const buttons = dialogRef.current?.querySelectorAll<HTMLElement>("button, a[href]");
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
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose, onStep]);

  const navButton =
    "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/15 bg-black/35 text-white/75 transition-colors duration-300 hover:border-white/40 hover:bg-black/60 hover:text-white focus-visible:text-white sm:h-11 sm:w-11";

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal={isOpen ? true : undefined}
      aria-hidden={!isOpen}
      aria-label={isOpen ? `Certificate preview: ${cert.title}` : undefined}
      inert={!isOpen}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-[100] flex flex-col bg-[#080808]/90 text-white backdrop-blur-sm transition-opacity duration-300 ease-out motion-reduce:transition-none ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-4 py-3.5 sm:px-6">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-white">{cert.title}</p>
          <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
            {cert.issuer}
            {cert.date ? ` · ${cert.date}` : ""}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <span className="hidden font-mono text-[10px] tracking-[0.14em] text-white/40 sm:block">
            {String(index + 1).padStart(2, "0")} / {String(CERTIFICATIONS.length).padStart(2, "0")}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="flex h-9 w-9 items-center justify-center border border-white/15 text-white/75 transition-colors duration-300 hover:border-white/40 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-5 sm:px-16"
      >
        <button
          type="button"
          onClick={() => onStep(-1)}
          aria-label="Previous certificate"
          className={`${navButton} left-2 sm:left-6`}
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onStep(1)}
          aria-label="Next certificate"
          className={`${navButton} right-2 sm:right-6`}
        >
          <ArrowLeft className="h-4 w-4 rotate-180" />
        </button>
        <div className="pointer-events-none relative h-full w-full max-w-[1200px]">
          <Image
            key={cert.image}
            src={cert.image}
            alt={cert.title}
            fill
            sizes="100vw"
            className="object-contain"
          />
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-4 border-t border-white/10 px-4 py-3.5 sm:px-6">
        <p className="min-w-0 truncate text-[12px] text-white/55">{cert.description}</p>
        <a
          href={cert.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex shrink-0 items-center gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-white/70 transition-colors hover:text-white"
        >
          Open original
          <ExternalLink className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   SECTION
   ───────────────────────────────────────────────────────────── */

export default function CertificationsSection() {
  const [viewer, setViewer] = useState<{ index: number; open: boolean } | null>(null);

  const open = useCallback((index: number) => {
    setViewer({ index, open: true });
  }, []);

  const close = useCallback(() => {
    setViewer((current) => (current ? { ...current, open: false } : null));
  }, []);

  const step = useCallback((direction: 1 | -1) => {
    setViewer((current) =>
      current
        ? {
            ...current,
            index: (current.index + direction + CERTIFICATIONS.length) % CERTIFICATIONS.length,
          }
        : current,
    );
  }, []);

  return (
    <section
      id="certifications"
      aria-labelledby="home-certifications-heading"
      className="scroll-mt-[88px] border-t border-line pt-8 sm:pt-10"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id="home-certifications-heading"
          className="text-[14px] font-medium text-muted"
        >
          Certifications &amp; Professional Learning
        </h2>
        <Link
          href="/work"
          className="group inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-muted transition-colors hover:text-ink"
        >
          All credentials
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
      <p className="mt-2 max-w-[60ch] text-[14px] leading-relaxed text-muted">
        Continuously learning, developing new skills, and building the foundation
        for my career in technology.
      </p>

      <div className="mt-10 columns-1 gap-8 sm:columns-2 sm:gap-6 lg:columns-3">
        {CERTIFICATIONS.map((cert, index) => (
          <CertificateTile
            key={cert.id}
            cert={cert}
            index={index}
            onOpen={open}
            priority={index < 3}
          />
        ))}
      </div>

      <CertificateLightbox
        index={viewer?.index ?? 0}
        isOpen={viewer?.open === true}
        onClose={close}
        onStep={step}
      />
    </section>
  );
}
