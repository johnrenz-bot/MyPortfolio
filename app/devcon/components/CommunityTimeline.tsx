"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ZoomIn, ArrowUpRight } from "lucide-react";
import { TIMELINE, MEDIA, mediaIndex, type JourneyEntry } from "../data";
import styles from "../devcon.module.css";

/* ─────────────────────────────────────────────
   SECTION 05 — Developer community timeline.
   Connected progress indicator + verified entries
   with related images / certificate.
   ───────────────────────────────────────────── */

export function TimelineEntry({
  entry,
  onOpen,
  dotRef,
  reveal = true,
}: {
  entry: JourneyEntry;
  onOpen: (id: string) => void;
  dotRef?: (el: HTMLSpanElement | null) => void;
  reveal?: boolean;
}) {
  const photo = entry.photoId ? MEDIA[mediaIndex(entry.photoId)] : undefined;
  const certificate = entry.certificateId ? MEDIA[mediaIndex(entry.certificateId)] : undefined;

  return (
    <li className={reveal ? `reveal ${styles.timelineItem}` : styles.timelineItem}>
      <span ref={dotRef} className={styles.timelineDot} aria-hidden="true" data-timeline-dot />

      <div className={styles.timelineCard}>
        <div className={styles.timelineMain}>
          <time className={styles.timelineDate} dateTime={entry.isoDate}>
            {entry.date}
          </time>
          <h3 className={styles.timelineTitle}>{entry.title}</h3>
          <p className={styles.timelineType}>{entry.typeLabel}</p>
          <p className={styles.timelineDescription}>{entry.description}</p>

          <div className={styles.timelineLinks}>
            <a href={`#${entry.eventId}`} className={styles.timelineLink}>
              Event detail
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            {certificate ? (
              <button
                type="button"
                onClick={() => onOpen(entry.certificateId!)}
                className={styles.timelineLink}
              >
                Related certificate
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        </div>

        <div className={styles.timelineMedia}>
          {photo ? (
            <button
              type="button"
              onClick={() => onOpen(entry.photoId!)}
              aria-label={`Enlarge photograph: ${photo.caption}`}
              className={styles.timelinePhotoButton}
            >
              <span className="relative block w-full" style={{ aspectRatio: `${photo.w} / ${photo.h}` }}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 280px"
                  className="object-cover"
                />
              </span>
            </button>
          ) : null}

          {certificate ? (
            <button
              type="button"
              onClick={() => onOpen(entry.certificateId!)}
              aria-label="View related certificate"
              className={styles.timelineCertButton}
            >
              <span
                className="relative block w-full"
                style={{ aspectRatio: `${certificate.w} / ${certificate.h}` }}
              >
                <Image
                  src={certificate.src}
                  alt={certificate.alt}
                  fill
                  sizes="280px"
                  className="object-contain"
                />
              </span>
            </button>
          ) : null}
        </div>
      </div>
    </li>
  );
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function CommunityTimeline({ onOpen }: { onOpen: (id: string) => void }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const dotRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (prefersReducedMotion()) {
      if (progressRef.current) progressRef.current.style.transform = "scaleY(1)";
      dotRefs.current.forEach((dot) => dot?.setAttribute("data-active", "true"));
      return;
    }

    let raf: number | null = null;

    const update = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const centre = vh / 2;
      const totalHeight = Math.max(rect.height, 1);
      const travelled = Math.min(Math.max(centre - rect.top, 0), totalHeight);
      const pct = travelled / totalHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleY(${pct})`;

      dotRefs.current.forEach((dot) => {
        if (!dot) return;
        const r = dot.getBoundingClientRect();
        dot.setAttribute("data-active", r.top <= centre ? "true" : "false");
      });
    };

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
  }, []);

  return (
    <div ref={containerRef} className={styles.timeline}>
      <ol className={styles.timelineList}>
        {TIMELINE.map((entry, index) => (
          <TimelineEntry
            key={entry.id}
            entry={entry}
            onOpen={onOpen}
            dotRef={(el: HTMLSpanElement | null) => {
              dotRefs.current[index] = el;
            }}
          />
        ))}
      </ol>
      <div className={styles.timelineRail} aria-hidden="true">
        <div ref={progressRef} className={styles.timelineProgress} />
      </div>
    </div>
  );
}
