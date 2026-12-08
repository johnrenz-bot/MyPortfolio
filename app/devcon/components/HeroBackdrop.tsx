"use client";

import { useEffect, useRef } from "react";
import styles from "../devcon.module.css";

/* Animated technology hero backdrop: grid + drifting light +
   floating geometric shapes. Gentle scroll parallax, reduced-motion safe. */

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
        const y = window.scrollY;
        root.style.setProperty("--parallax", `${Math.min(y, 600) * 0.06}px`);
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
      <div className={styles.heroGlow} />
      <div className={styles.heroGlowB} />
      <span className={`${styles.shape} ${styles.shapeCube} ${styles.shapeBlue}`} />
      <span className={`${styles.shape} ${styles.shapeCubeSmall} ${styles.shapeViolet}`} />
      <span className={`${styles.shape} ${styles.shapeRing} ${styles.shapeCyan}`} />
      <span className={`${styles.shape} ${styles.shapeTri} ${styles.shapeBlue}`} />
      <span className={`${styles.shape} ${styles.shapeDot} ${styles.shapeViolet}`} />
      <span className={`${styles.shape} ${styles.shapeLine} ${styles.shapeCyan}`} />
    </div>
  );
}
