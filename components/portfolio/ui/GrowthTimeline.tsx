"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { WORK_EXPERIENCE } from "@/data/experience";
import type { WorkExperience } from "@/types";
import ExperienceCard from "./ExperienceCard";
import CvTrigger from "./CvTrigger";

/* ------------------------------------------------------------------ */
/* Date helpers — deterministic, SSR-safe (no Date.now / timezone)     */
/* ------------------------------------------------------------------ */

const MONTH_INDEX: Record<string, number> = {
  january: 0,
  jan: 0,
  february: 1,
  feb: 1,
  march: 2,
  mar: 2,
  april: 3,
  apr: 3,
  may: 4,
  june: 5,
  jun: 5,
  july: 6,
  jul: 6,
  august: 7,
  aug: 7,
  september: 8,
  sep: 8,
  sept: 8,
  october: 9,
  oct: 9,
  november: 10,
  nov: 10,
  december: 11,
  dec: 11,
};

const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

type ParsedPeriod = {
  start: number;
  end: number | null;
  ongoing: boolean;
};

function parsePartial(text: string): { monthIdx: number | null; year: number | null } {
  const lower = text.toLowerCase();
  let monthIdx: number | null = null;
  const keys = Object.keys(MONTH_INDEX).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    if (new RegExp(`\\b${key}\\b`).test(lower)) {
      monthIdx = MONTH_INDEX[key];
      break;
    }
  }
  const yearMatch = lower.match(/\b(19|20)\d{2}\b/);
  const year = yearMatch ? Number(yearMatch[0]) : null;
  return { monthIdx, year };
}

export function parseExperiencePeriod(period: string): ParsedPeriod | null {
  const trimmed = period.trim();
  if (!trimmed) return null;
  const ongoing = /\b(present|ongoing|current)\b/i.test(trimmed);
  const parts = trimmed
    .split(/\s+[–—-]\s+|\s+to\s+/i)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length === 1) {
    const p = parsePartial(parts[0]);
    if (p.monthIdx === null && p.year === null) return null;
    const start =
      p.year !== null ? p.year * 12 + (p.monthIdx ?? 0) : null;
    if (start === null) return null;
    if (ongoing) return { start, end: null, ongoing: true };
    return { start, end: start, ongoing: false };
  }

  const first = parsePartial(parts[0]);
  const last = parsePartial(parts[parts.length - 1]);
  const lastIsOngoing = /\b(present|ongoing|current)\b/i.test(parts[parts.length - 1]);

  let start: number | null = null;
  if (first.year !== null) {
    start = first.year * 12 + (first.monthIdx ?? 0);
  } else if (first.monthIdx !== null && last.year !== null) {
    // Shared year, e.g. "March – May 2026"
    start = last.year * 12 + first.monthIdx;
  } else if (first.monthIdx !== null) {
    start = null;
  }

  if (start === null) return null;

  if (lastIsOngoing || ongoing) return { start, end: null, ongoing: true };

  let end: number | null = null;
  if (last.year !== null) {
    end = last.year * 12 + (last.monthIdx ?? 0);
  } else if (last.monthIdx !== null && first.year !== null) {
    end = first.year * 12 + last.monthIdx;
  }

  if (end === null) return null;
  if (end < start) {
    const tmp = start;
    start = end;
    end = tmp;
  }
  return { start, end, ongoing: false };
}

export function computeExperienceStats(entries: WorkExperience[]) {
  const internships = entries.filter((e) =>
    e.type.trim().toLowerCase().includes("intern"),
  ).length;
  const certificates = entries.filter(
    (e) => e.certificate && e.certificate.trim().length > 0,
  ).length;

  const periods = entries
    .map((e) => parseExperiencePeriod(e.period))
    .filter((p): p is ParsedPeriod => p !== null);

  const knownEnds = periods
    .map((p) => p.end)
    .filter((v): v is number => v !== null);
  const maxKnownEnd = knownEnds.length > 0 ? Math.max(...knownEnds) : null;

  const intervals = periods.map((p) => ({
    start: p.start,
    end: p.end ?? (p.ongoing ? (maxKnownEnd !== null && maxKnownEnd >= p.start ? maxKnownEnd : p.start) : p.start),
  }));

  intervals.sort((a, b) => a.start - b.start || a.end - b.end);

  let months = 0;
  let curStart: number | null = null;
  let curEnd: number | null = null;
  for (const iv of intervals) {
    if (curStart === null || curEnd === null) {
      curStart = iv.start;
      curEnd = iv.end;
    } else if (iv.start <= curEnd + 1) {
      curEnd = Math.max(curEnd, iv.end);
    } else {
      months += curEnd - curStart + 1;
      curStart = iv.start;
      curEnd = iv.end;
    }
  }
  if (curStart !== null && curEnd !== null) months += curEnd - curStart + 1;

  return { internships, certificates, months };
}

export function shortDateLabel(period: string): string {
  const parsed = parseExperiencePeriod(period);
  if (!parsed) return period;
  const startMonth = MONTH_SHORT[((parsed.start % 12) + 12) % 12];
  const startYear = Math.floor(parsed.start / 12);
  if (parsed.ongoing || parsed.end === null) {
    return `${startMonth} ${String(startYear).slice(2)} – Present`;
  }
  const endMonth = MONTH_SHORT[((parsed.end % 12) + 12) % 12];
  const endYear = Math.floor(parsed.end / 12);
  if (startYear === endYear) return `${startMonth} – ${endMonth} ${String(endYear).slice(2)}`;
  return `${startMonth} ${String(startYear).slice(2)} – ${endMonth} ${String(endYear).slice(2)}`;
}

/* ------------------------------------------------------------------ */
/* Animated counter — final value on SSR, animates only when allowed  */
/* ------------------------------------------------------------------ */

function AnimatedNumber({ value }: { value: number }) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (reduced || value <= 0) return;
    let raf = 0;
    const duration = 900;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, value]);

  return <span className="tabular-nums">{display}</span>;
}

/* ------------------------------------------------------------------ */
/* Growth Timeline — header + scroll-linked journey                   */
/* ------------------------------------------------------------------ */

export default function GrowthTimeline() {
  const reduced = useReducedMotion();
  const stats = computeExperienceStats(WORK_EXPERIENCE);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const container = containerRef.current;
    if (!container) return;

    const update = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const centre = vh / 2;
      const totalHeight = Math.max(rect.height, 1);
      const travelled = Math.min(Math.max(centre - rect.top, 0), totalHeight);
      const pct = (travelled / totalHeight) * 100;
      if (progressRef.current) progressRef.current.style.height = `${pct}%`;

      let count = 0;
      nodeRefs.current.forEach((el) => {
        if (!el) return;
        const dot = el.querySelector("[data-timeline-dot]");
        const r = (dot ?? el).getBoundingClientRect();
        if (r.top <= centre) count += 1;
      });
      setActiveCount((prev) => (prev === count ? prev : count));
    };

    let raf: number | null = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        update();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <>
      {/* Header */}
      <header className="relative mb-10 border-b border-line pb-8 sm:mb-12 sm:pb-10">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-strong rounded"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
        </div>

        <div className="mb-4 flex items-center gap-3">
          <div className="h-[1.5px] w-8 shrink-0 bg-ink" aria-hidden="true" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">
            04.1 / Growth Timeline
          </span>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[640px]">
            <h1 className="heading-section text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
              Growth Timeline
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:whitespace-nowrap">
              Internships across financial services, apparel e-commerce, IT and software — 2025–2026.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
            <CvTrigger className="btn-ghost">
              Download CV
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </CvTrigger>
          </div>
        </div>

        <dl className="mt-7 grid max-w-xl grid-cols-3 gap-4">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Internships
            </dt>
            <dd className="mt-1 font-display text-2xl font-extrabold tabular-nums tracking-[-0.03em] text-ink sm:text-3xl">
              <AnimatedNumber value={stats.internships} />
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Certificates
            </dt>
            <dd className="mt-1 font-display text-2xl font-extrabold tabular-nums tracking-[-0.03em] text-ink sm:text-3xl">
              <AnimatedNumber value={stats.certificates} />
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Months of experience
            </dt>
            <dd className="mt-1 font-display text-2xl font-extrabold tabular-nums tracking-[-0.03em] text-ink sm:text-3xl">
              <AnimatedNumber value={stats.months} />
            </dd>
          </div>
        </dl>
      </header>

      {/* Timeline */}
      <div ref={containerRef} className="relative">
        {/* Gradient line with faded ends */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-[47px] hidden w-[2px] sm:block"
          style={{
            background:
              "linear-gradient(to bottom, transparent, var(--border) 6%, var(--border) 94%, transparent)",
          }}
        />
        {/* Scroll-linked progress */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-[47px] hidden w-[2px] overflow-hidden sm:block"
        >
          <div
            ref={progressRef}
            className="w-full origin-top bg-gradient-to-b from-muted via-ink to-ink transition-[height] duration-300 ease-out motion-reduce:transition-none"
            style={{ height: reduced ? "100%" : "0%" }}
          />
        </div>

        <ol className="relative space-y-5 sm:space-y-6">
          {WORK_EXPERIENCE.map((exp, index) => {
            const active = reduced ? true : index < activeCount;
            return (
              <li
                key={`${exp.company}-${exp.role}`}
                ref={(el) => {
                  nodeRefs.current[index] = el;
                }}
                className="relative flex items-start gap-0 sm:gap-5"
              >
                {/* Glowing date-labeled node — hidden on mobile */}
                <div className="hidden w-24 shrink-0 flex-col items-center pt-6 sm:flex">
                  <span
                    aria-hidden="true"
                    data-timeline-dot
                    className={`relative z-10 flex h-3 w-3 items-center justify-center rounded-full border transition-all duration-300 motion-reduce:transition-none ${
                      active
                        ? "border-ink bg-ink shadow-[0_0_16px_rgba(255,255,255,0.45)]"
                        : "border-line-strong bg-surface"
                    }`}
                  >
                    <span
                      className={`h-1 w-1 rounded-full transition-colors duration-300 ${
                        active ? "bg-bg" : "bg-muted"
                      }`}
                    />
                  </span>
                  <span
                    className={`mt-2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] tabular-nums transition-colors duration-300 ${
                      active ? "text-ink" : "text-muted"
                    }`}
                  >
                    {shortDateLabel(exp.period)}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <ExperienceCard exp={exp} index={index} />
                </div>
              </li>
            );
          })}
        </ol>

        <p className="sr-only">
          {stats.internships} internships, {stats.certificates} certificates, {stats.months} months of
          experience.
        </p>
      </div>
    </>
  );
}
