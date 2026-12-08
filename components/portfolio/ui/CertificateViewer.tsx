"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowLeft, Download, X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import styles from "./CertificateViewer.module.css";

/* ─────────────────────────────────────────────
   CertificateViewer — reusable fullscreen,
   immersive certificate / image lightbox.

   Rendered through a React portal above the
   entire application. Locks scrolling, hides
   chrome, traps focus, keyboard + touch + zoom,
   restores scroll + focus + body styles on close.
   ───────────────────────────────────────────── */

export type CertificateViewerItem = {
  id: string;
  title: string;
  image: string;
  alt?: string;
  issuer?: string;
  date?: string | null;
  description?: string;
  /** Small context label (event / group / type). */
  kicker?: string;
  /** Original file used for download. Falls back to `image`. */
  downloadSrc?: string;
  /** External verification / original link shown when present. */
  href?: string;
};

const ROOT_CLASS = "certificate-viewer-open";

const emptySubscribe = () => () => {};

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function downloadName(src: string): string {
  try {
    const clean = src.split("?")[0].split("#")[0];
    const name = clean.split("/").pop() || "certificate";
    return decodeURIComponent(name);
  } catch {
    return "certificate";
  }
}

export default function CertificateViewer({
  open,
  items,
  index,
  onClose,
  onStep,
  onSelectIndex,
}: {
  open: boolean;
  items: CertificateViewerItem[];
  index: number;
  onClose: () => void;
  onStep: (direction: 1 | -1) => void;
  onSelectIndex?: (index: number) => void;
}) {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const scrollYRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const dragRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const reducedMotion = prefersReducedMotion();

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  const count = items.length;
  const safeIndex = count === 0 ? 0 : ((index % count) + count) % count;
  const item = items[safeIndex];

  /* Reset zoom + pan whenever the shown image changes. */
  const imageKey = item?.image ?? "";
  const [renderedKey, setRenderedKey] = useState(imageKey);
  if (renderedKey !== imageKey) {
    setRenderedKey(imageKey);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }

  const resetZoom = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const zoomIn = useCallback(() => setZoom((z) => Math.min(4, +(z + 0.5).toFixed(1))), []);
  const zoomOut = useCallback(() => {
    setZoom((z) => {
      const next = Math.max(1, +(z - 0.5).toFixed(1));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  }, []);

  const goStep = useCallback(
    (direction: 1 | -1) => {
      resetZoom();
      onStep(direction);
    },
    [onStep, resetZoom],
  );

  const goTo = useCallback(
    (i: number) => {
      resetZoom();
      if (onSelectIndex) onSelectIndex(((i % count) + count) % count);
    },
    [count, onSelectIndex, resetZoom],
  );

  /* ── Keyboard ── */
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key;

      if (key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }

      if (key === "ArrowLeft") {
        event.preventDefault();
        event.stopPropagation();
        goStep(-1);
        return;
      }

      if (key === "ArrowRight") {
        event.preventDefault();
        event.stopPropagation();
        goStep(1);
        return;
      }

      if (key === "+" || key === "=") {
        event.preventDefault();
        zoomIn();
        return;
      }

      if (key === "-" || key === "_") {
        event.preventDefault();
        zoomOut();
        return;
      }

      if (key === "0") {
        event.preventDefault();
        resetZoom();
        return;
      }

      if (key === "Tab") {
        const root = dialogRef.current;
        if (!root) return;
        const focusables = root.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && (active === first || !root.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || !root.contains(active))) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [open, onClose, goStep, zoomIn, zoomOut, resetZoom]);

  /* ── Scroll lock + chrome hiding + scroll/focus restore ── */
  useEffect(() => {
    if (!open || !mounted) return;

    const root = document.documentElement;
    const body = document.body;

    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    scrollYRef.current = window.scrollY;

    const saved = {
      overflow: body.style.overflow,
      paddingRight: body.style.paddingRight,
      overflowX: body.style.overflowX,
      scrollbarGutter: body.style.scrollbarGutter,
      htmlOverflow: root.style.overflow,
      scrollBehavior: root.style.scrollBehavior,
    };

    root.classList.add(ROOT_CLASS);
    body.classList.add(ROOT_CLASS);

    body.style.overflow = "hidden";
    root.style.overflow = "hidden";
    body.style.scrollbarGutter = "stable";

    const frame = window.requestAnimationFrame(() => closeRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(frame);

      root.classList.remove(ROOT_CLASS);
      body.classList.remove(ROOT_CLASS);

      body.style.overflow = saved.overflow;
      body.style.paddingRight = saved.paddingRight;
      body.style.overflowX = saved.overflowX;
      body.style.scrollbarGutter = saved.scrollbarGutter;
      root.style.overflow = saved.htmlOverflow;

      /* restore scroll position without smooth scrolling */
      const restoredScrollBehavior = saved.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, scrollYRef.current);
      root.style.scrollBehavior = restoredScrollBehavior;

      previouslyFocusedRef.current?.focus({ preventScroll: true });
      previouslyFocusedRef.current = null;
    };
  }, [open, mounted]);

  /* reset zoom when closed */
  const [wasOpen, setWasOpen] = useState(open);
  if (wasOpen !== open) {
    setWasOpen(open);
    if (!open) resetZoomDuringRender();
  }
  function resetZoomDuringRender() {
    if (zoom !== 1 || pan.x !== 0 || pan.y !== 0) {
      setZoom(1);
      setPan({ x: 0, y: 0 });
    }
  }

  /* ── Touch swipe (navigate when not zoomed) ── */
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (zoom !== 1) return;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      goStep(dx > 0 ? -1 : 1);
    }
  };

  /* ── Mouse / pen drag pan when zoomed ── */
  const onPointerDown = (e: React.PointerEvent) => {
    if (zoom <= 1) return;
    if (e.pointerType === "touch") return; // touch handled separately
    dragRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const d = dragRef.current;
    setPan({ x: d.panX + (e.clientX - d.x), y: d.panY + (e.clientY - d.y) });
  };

  const onPointerUp = (e: React.PointerEvent) => {
    dragRef.current = null;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  if (!open || !mounted || count === 0 || !item) return null;

  const title = item.title;
  const alt = item.alt ?? title;
  const kicker = item.kicker ?? item.issuer ?? null;
  const downloadSrc = item.downloadSrc ?? item.image;
  const counter = `${String(safeIndex + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;

  const node = (
    <div
      ref={dialogRef}
      data-certificate-viewer-root
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate viewer: ${title}`}
      className={styles.root}
      onClick={onClose}
      data-reduced-motion={reducedMotion ? "true" : undefined}
    >
      {/* ambient lighting */}
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />

      {/* ── Top bar ── */}
      <header
        className={styles.topBar}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.topLeft}>
          <p className={styles.title} title={title}>
            {title}
          </p>
          <div className={styles.metaRow}>
            <span className={styles.counter}>{counter}</span>
            {kicker ? <span className={styles.kicker}>{kicker}</span> : null}
            {item.date ? <span className={styles.kicker}>{item.date}</span> : null}
          </div>
        </div>

        <div className={styles.topRight}>
          {/* zoom */}
          <button
            type="button"
            onClick={zoomOut}
            disabled={zoom <= 1}
            aria-label="Zoom out"
            className={styles.iconButton}
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={resetZoom}
            disabled={zoom === 1 && pan.x === 0 && pan.y === 0}
            aria-label="Reset zoom"
            className={styles.iconButton}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={zoomIn}
            disabled={zoom >= 4}
            aria-label="Zoom in"
            className={styles.iconButton}
          >
            <ZoomIn className="h-4 w-4" />
          </button>

          <span className={styles.divider} aria-hidden="true" />

          <a
            href={downloadSrc}
            download={downloadName(downloadSrc)}
            aria-label="Download certificate"
            className={styles.iconButton}
            onClick={(e) => e.stopPropagation()}
          >
            <Download className="h-4 w-4" />
          </a>
          <button
            ref={closeRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close certificate viewer"
            className={styles.iconButton}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* ── Center navigation ── */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          goStep(-1);
        }}
        aria-label="Previous certificate"
        className={`${styles.sideButton} ${styles.sideLeft}`}
      >
        <ArrowLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          goStep(1);
        }}
        aria-label="Next certificate"
        className={`${styles.sideButton} ${styles.sideRight}`}
      >
        <ArrowLeft className="h-4 w-4 rotate-180" />
      </button>

      {/* ── Certificate stage ── */}
      <main
        className={styles.stage}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            e.stopPropagation();
            onClose();
          }
        }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          key={item.image}
          className={styles.imageShell}
          data-zoomed={zoom > 1 ? "true" : undefined}
          onClick={(e) => e.stopPropagation()}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onDoubleClick={() => (zoom === 1 ? zoomIn() : resetZoom())}
        >
          <Image
            key={item.image}
            src={item.image}
            alt={alt}
            fill
            sizes="100vw"
            quality={95}
            className={styles.image}
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            }}
            draggable={false}
            priority
          />
        </div>
      </main>

      {/* ── Bottom ── */}
      <footer className={styles.bottom} onClick={(e) => e.stopPropagation()}>
        {item.description ? <p className={styles.description}>{item.description}</p> : null}

        {count > 1 && onSelectIndex ? (
          <div className={styles.thumbs} data-lenis-prevent>
            {items.map((thumb, i) => (
              <button
                key={thumb.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${thumb.title}`}
                aria-current={i === safeIndex ? "true" : undefined}
                className={`${styles.thumb} ${i === safeIndex ? styles.thumbActive : ""}`}
              >
                <span className="relative block w-full aspect-[3/4]">
                  <Image src={thumb.image} alt="" fill sizes="64px" className="object-contain" />
                </span>
              </button>
            ))}
          </div>
        ) : null}

        <p className={styles.instruction}>Use ← → to navigate · ESC to close</p>
      </footer>
    </div>
  );

  return createPortal(node, document.body);
}
