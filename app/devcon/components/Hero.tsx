"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import HeroBackdrop from "./HeroBackdrop";
import styles from "../devcon.module.css";

/* ─────────────────────────────────────────────
   SECTION 01 — Hero.
   A personal introduction to my place in the
   DEVCON Manila community. No event promotion.
   ───────────────────────────────────────────── */

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="devcon-hero-title">
      <HeroBackdrop />

      <div className={styles.heroInner}>
        <div className={`reveal ${styles.heroTop}`}>
          <div className={styles.brand}>
            <span className={styles.brandMark}>
              <Image
                src="/Image/Community/devcon-logo.png"
                alt=""
                fill
                sizes="40px"
                className="object-cover"
                priority
              />
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>John Renz Bandianon</span>
              <span className={styles.brandMeta}>
                DEVCON Manila · Community &amp; volunteer portfolio
              </span>
            </span>
          </div>
        </div>

        <div className={`reveal delay-1 ${styles.heroIntro}`}>
          <p className={styles.heroEyebrow}>DEVCON MANILA · COMMUNITY &amp; TECHNOLOGY</p>

          <h1 id="devcon-hero-title" className={styles.heroTitle}>
            Building Connections.
            <br />
            Sharing Knowledge.
            <br />
            <span className={styles.heroTitleAccent}>Growing Through Community.</span>
          </h1>

          <div className={styles.heroDescription}>
            <p>
              My journey with DEVCON Manila is about more than attending tech events. It&apos;s
              about being part of a community where people share knowledge, collaborate,
              volunteer, and create opportunities for others to learn and grow.
            </p>
            <p>
              Through different community activities, workshops, and volunteer experiences,
              I&apos;ve been able to contribute, learn from fellow developers, and become more
              involved in the Philippine technology community.
            </p>
          </div>

          <div className={styles.heroActions}>
            <a href="#about" className={styles.heroBtnPrimary}>
              Explore My DEVCON Journey
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#experiences" className={styles.heroBtnGhost}>
              View Community Experiences
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={`reveal delay-2 ${styles.heroFoot}`}>
          <p className={styles.heroFootList}>
            <span>Community</span>
            <span>Volunteering</span>
            <span>Learning</span>
          </p>
          <p className={styles.heroFootNote}>DEVCON Manila Chapter</p>
        </div>
      </div>
    </section>
  );
}
