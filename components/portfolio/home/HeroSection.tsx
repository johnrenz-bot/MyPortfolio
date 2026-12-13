"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, ChevronDown } from "lucide-react";
import { PORTFOLIO_META } from "@/constants/portfolio";
import { WEB_DEVELOPMENT } from "@/data/projects";
import CvTrigger from "@/components/portfolio/ui/CvTrigger";
import ViewProjectsButton from "@/components/portfolio/home/ViewProjectsButton";
import styles from "@/app/home.module.css";

/* ─────────────────────────────────────────────
   SECTION 01 — HERO
   Digital introduction to John Renz Bandianon
   ───────────────────────────────────────────── */

export default function HeroSection() {
  const capstone = WEB_DEVELOPMENT.find((p) => p.id === "capstone") ?? WEB_DEVELOPMENT[0];
  const featuredShot =
    capstone?.screenshots?.[1] ?? capstone?.screenshots?.[0] ?? capstone?.image ?? "/Image/Groove/GroovePH.png";

  return (
    <section id="intro" className={styles.hero} aria-labelledby="hero-heading">
      {/* animated background */}
      <div className={styles.heroBackdrop} aria-hidden="true">
        <div className={styles.heroGrid} />
        <div className={styles.heroGlow} />
        <span className={`${styles.shape} ${styles.shapeSquare}`} />
        <span className={`${styles.shape} ${styles.shapeRing}`} />
        <span className={`${styles.shape} ${styles.shapeDot}`} />
        <span className={`${styles.shape} ${styles.shapeTri}`} />
      </div>

      <div className={styles.heroInner}>
        {/* top rail */}
        <div className={styles.heroRail}>
          <span className={styles.editorialLabel}>01 / Introduction · Web · Software · Systems</span>
          <span className={styles.heroRailRight}>BSIT · 2026 · Bulacan, Philippines</span>
        </div>

        <div className={styles.heroGrid12}>
          {/* ── Copy ── */}
          <div className={styles.heroCopy}>
            <p className={`hero-enter hero-enter-d1 ${styles.nameKicker}`}>
              {PORTFOLIO_META.name}
            </p>

            <p className={`hero-enter hero-enter-d1 ${styles.roleLine}`}>
              Website Developer · Software Developer · BSIT Graduate
            </p>

            <h1 id="hero-heading" className={`hero-enter hero-enter-d2 ${styles.heroTitle}`}>
              Building Websites.
              <br />
              Developing Systems.
              <br />
              <span className={styles.heroTitleMuted}>Creating Solutions.</span>
            </h1>

            <p className={`hero-enter hero-enter-d3 ${styles.heroDescription}`}>
              I&apos;m a recent BS Information Technology graduate with hands-on experience in
              website development, software projects, and web-based systems. I work across
              frontend and backend technologies, building functional applications that connect
              thoughtful interfaces, application logic, APIs, and databases.
              <br />
              <br />
              Through academic projects, personal development, and internship experience,
              I&apos;ve gained practical experience in developing solutions, solving technical
              problems, and continuously improving my skills.
            </p>

            {/* actions */}
            <div className={`hero-enter hero-enter-d4 ${styles.heroActions}`}>
              <ViewProjectsButton />
              <CvTrigger className="btn-ghost">
                Request CV
                <Download className="h-3.5 w-3.5" />
              </CvTrigger>
              <Link href="/about" className={styles.textLink}>
                More about me
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* community / career indicator */}
            <div className={`hero-enter hero-enter-d5 ${styles.heroIndicator}`}>
              <span className={styles.pulseDot} aria-hidden="true" />
              <span>{PORTFOLIO_META.availability}</span>
              <span className={styles.indicatorDivider} aria-hidden="true" />
              <span>Web &amp; software development</span>
            </div>
          </div>

          {/* ── Visual ── */}
          <div className={styles.heroVisual}>
            {/* portrait */}
            <figure className={`hero-image-enter ${styles.portrait}`}>
              <span aria-hidden="true" className={`${styles.corner} ${styles.cornerTL}`} />
              <span aria-hidden="true" className={`${styles.corner} ${styles.cornerTR}`} />
              <span aria-hidden="true" className={`${styles.corner} ${styles.cornerBL}`} />
              <span aria-hidden="true" className={`${styles.corner} ${styles.cornerBR}`} />
              <span className={styles.portraitInner}>
                <Image
                  src="/Image/Hero/grad.png"
                  alt="John Renz Bandianon"
                  fill
                  priority
                  sizes="(max-width: 1023px) 92vw, 420px"
                  className="object-cover"
                />
              </span>
              <figcaption className={styles.portraitChip}>
                <span className={styles.pulseDot} aria-hidden="true" />
                <span className="text-[13px] font-semibold text-ink">BSIT · 2026</span>
              </figcaption>
            </figure>

            {/* featured project preview */}
            <figure className={styles.featuredPreview}>
              <span className="relative block w-full aspect-[16/9]">
                <Image
                  src={featuredShot}
                  alt={`${capstone?.title ?? "Groove"} project screenshot`}
                  fill
                  sizes="(max-width: 640px) 100vw, 320px"
                  className="object-cover"
                />
              </span>
              <figcaption className={styles.featuredPreviewCaption}>
                <span className={styles.featuredPreviewLabel}>Featured project</span>
                <span className={styles.featuredPreviewTitle}>{capstone?.title ?? "Groove"}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* scroll indicator */}
        <a href="#snapshot" className={styles.scrollIndicator} aria-label="Scroll to next section">
          <span>Scroll</span>
          <ChevronDown className={styles.scrollChevron} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
