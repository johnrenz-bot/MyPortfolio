"use client";

import { useEffect, useRef, useState } from "react";
import styles from "@/app/home.module.css";

/* Verified professional snapshot. No invented statistics. */

const SNAPSHOT = [
  { value: 10, suffix: "+", pad: 0, label: "Projects" },
  { value: 3, suffix: "", pad: 2, label: "Internships" },
  { value: 2026, suffix: "", pad: 0, label: "BSIT Graduate" },
];

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function CountUp({
  value,
  suffix = "",
  pad = 0,
  duration = 1600,
}: {
  value: number;
  suffix?: string;
  pad?: number;
  duration?: number;
}) {
  const [display, setDisplay] = useState(prefersReducedMotion() ? value : 0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(prefersReducedMotion());

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(value * eased));
          if (t < 1) requestAnimationFrame(tick);
          else setDisplay(value);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration]);

  const text = pad ? String(display).padStart(pad, "0") : String(display);
  return (
    <span ref={ref} className="tabular-nums">
      {text}
      {suffix}
    </span>
  );
}

export default function ProfessionalSnapshot() {
  return (
    <section
      id="snapshot"
      aria-label="Professional snapshot"
      className={styles.snapshot}
    >
      <p className={styles.editorialLabel}>01.1 / Snapshot</p>

      <div className={styles.snapshotGrid}>
        {SNAPSHOT.map((stat, i) => (
          <div key={stat.label} className={`reveal delay-${i + 1} ${styles.snapshotItem}`}>
            <p className={styles.snapshotNumber}>
              <CountUp value={stat.value} suffix={stat.suffix} pad={stat.pad} />
            </p>
            <p className={styles.snapshotLabel}>{stat.label}</p>
            <p className={styles.snapshotIndex} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
