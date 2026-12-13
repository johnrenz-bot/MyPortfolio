"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { ArrowLeft, ArrowRight, X, ZoomIn } from "lucide-react";
import RevealOnScroll from "../components/shared/RevealOnScroll";
import VisitorCounter from "../components/ui/VisitorCounter";
import {
  GALLERY_CATEGORIES,
  PERSONAL_GALLERY,
  type GalleryCategory,
  type PersonalPhoto,
} from "./gallery-data";
import styles from "./gallery.module.css";

type Filter = "All" | GalleryCategory;

const AVAILABLE_FILTERS: Filter[] = [
  "All",
  ...GALLERY_CATEGORIES.filter((category) =>
    PERSONAL_GALLERY.some((photo) => photo.category === category),
  ),
];

function PhotoTile({
  photo,
  index,
  onOpen,
}: {
  photo: PersonalPhoto;
  index: number;
  onOpen: (index: number) => void;
}) {
  return (
    <figure
      className={`reveal-scale delay-${(index % 4) + 1} ${styles.tile}`}
      data-span={photo.span}
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`Open photo: ${photo.caption} (${photo.category})`}
        className={styles.tileButton}
      >
        <span className={styles.tileMedia}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={index === 0}
            className="object-cover"
          />
        </span>

        <span className={styles.tileOverlay}>
          <span className={styles.tileCategory}>
            <span
              className={styles.categoryDot}
              data-category={photo.category}
              aria-hidden="true"
            />
            {photo.category}
          </span>
          <span className={styles.tileCaption}>{photo.caption}</span>
        </span>

        <span className={styles.tileZoom} aria-hidden="true">
          <ZoomIn className="h-3.5 w-3.5" />
        </span>
      </button>
    </figure>
  );
}

export default function GalleryPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const touchStart = useRef<number | null>(null);

  const items =
    filter === "All"
      ? PERSONAL_GALLERY
      : PERSONAL_GALLERY.filter((photo) => photo.category === filter);

  const close = useCallback(() => setLightbox(null), []);

  const step = useCallback(
    (direction: 1 | -1) => {
      setLightbox((current) => {
        if (current === null) return current;
        return (current + direction + items.length) % items.length;
      });
    },
    [items.length],
  );

  useEffect(() => {
    if (lightbox === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightbox, close, step]);

  const current = lightbox !== null ? items[lightbox] : null;

  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStart.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStart.current === null) return;
    const delta = (event.changedTouches[0]?.clientX ?? touchStart.current) - touchStart.current;
    touchStart.current = null;
    if (Math.abs(delta) > 50) step(delta > 0 ? -1 : 1);
  };

  return (
    <div className={styles.page}>
      <RevealOnScroll />

      {/* Intro */}
      <section className={styles.header}>
        <div className={`reveal ${styles.headerRail}`}>
          <span className={styles.railLine} aria-hidden="true" />
          <span className={styles.railLabel}>Gallery · Personal archive</span>
          <span className={styles.photoCount}>
            {PERSONAL_GALLERY.length} photos
          </span>
        </div>

        <h1 className={`reveal delay-1 ${styles.title}`}>
          My Moments, <span className={styles.titleAccent}>Documented.</span>
        </h1>

        <p className={`reveal delay-2 ${styles.intro}`}>
          A collection of moments from communities, events, meetups, volunteering, and
          everyday experiences.
        </p>
      </section>

      {/* Filters */}
      <div className={styles.filterBar}>
        <div className={styles.filters} role="group" aria-label="Filter photos">
          {AVAILABLE_FILTERS.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => {
                setFilter(category);
                setLightbox(null);
              }}
              className={`${styles.filter} ${filter === category ? styles.filterActive : ""}`}
            >
              {category !== "All" ? (
                <span
                  className={styles.categoryDot}
                  data-category={category}
                  aria-hidden="true"
                />
              ) : null}
              {category}
            </button>
          ))}
        </div>

        <span className={styles.count} aria-live="polite">
          {items.length === PERSONAL_GALLERY.length
            ? `${items.length} photos`
            : `${items.length} of ${PERSONAL_GALLERY.length}`}
        </span>
      </div>

      {/* Masonry */}
      <section
        key={filter}
        className={styles.masonry}
        aria-label={filter === "All" ? "All photos" : `${filter} photos`}
      >
        {items.map((photo, index) => (
          <PhotoTile
            key={`${photo.src}-${index}`}
            photo={photo}
            index={index}
            onOpen={setLightbox}
          />
        ))}
      </section>

      {items.length === 0 ? (
        <div className={styles.empty}>
          <p>Nothing in this room yet.</p>
          <button
            type="button"
            onClick={() => setFilter("All")}
            className={styles.emptyButton}
          >
            Show all photos
          </button>
        </div>
      ) : null}

      {/* Lightbox */}
      {current ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          className={styles.lightbox}
          onClick={close}
        >
          <span className={styles.counter} aria-hidden="true">
            {String((lightbox ?? 0) + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={close}
            aria-label="Close"
            autoFocus
            className={styles.closeButton}
          >
            <X className="h-4 w-4" />
          </button>

          <button
            type="button"
            aria-label="Previous photo"
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
            className={`${styles.navButton} ${styles.navPrev}`}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <figure
            className={styles.lightboxFigure}
            onClick={(event) => event.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div key={current.src} className={styles.lightboxMedia}>
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 1024px) 96vw, 60vw"
                className="object-contain"
              />
            </div>

            <figcaption className={styles.lightboxCaption}>
              <span className={styles.lightboxCategory}>
                <span
                  className={styles.categoryDot}
                  data-category={current.category}
                  aria-hidden="true"
                />
                {current.category}
              </span>
              <p className={styles.lightboxTitle}>{current.caption}</p>
              <p className={styles.lightboxNote}>{current.note}</p>
            </figcaption>
          </figure>

          <button
            type="button"
            aria-label="Next photo"
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
            className={`${styles.navButton} ${styles.navNext}`}
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : null}

      <footer className="border-t border-neutral-200 dark:border-neutral-800">
        <div className="flex w-full flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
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
            <p className="text-lg font-black uppercase tracking-[-0.06em] text-neutral-900 transition-opacity group-hover:opacity-80 dark:text-white sm:text-xl">
              RΣNZ
            </p>
          </Link>

          <VisitorCounter />

          <div className="flex flex-wrap gap-4">
            <Link
              href="/gdg"
              className="label-mono text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            >
              GDG →
            </Link>
            <Link
              href="/devcon"
              className="label-mono text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            >
              Devcon →
            </Link>
            <Link
              href="/Journey"
              className="label-mono text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            >
              ← Read the Journey
            </Link>
            <Link
              href="/"
              className="label-mono text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            >
              ← Portfolio
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
