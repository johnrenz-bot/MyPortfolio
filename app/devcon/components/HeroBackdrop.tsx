"use client";

import { useEffect, useRef } from "react";
import styles from "../devcon.module.css";

/* Subtle technology backdrop: a fine grid, two restrained light fields,
   and a single vertical accent. Motion is optional and reduced-motion safe. */

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = ref.current;
    if (!root) return;

    let raf: number | null = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        root.style.setProperty("--parallax", `${Math.min(window.scrollY, 600) * 0.035}px`);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={styles.heroBackdrop} aria-hidden="true">
      <div className={styles.heroGrid} />
      <div className={styles.heroGlowA} />
      <div className={styles.heroGlowB} />
      <span className={styles.heroBeam} />
    </div>
  );
}
