import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_META } from "@/constants/portfolio";
import styles from "@/app/home.module.css";

/* SECTION — Final impression before the footer. */

export default function ClosingSection() {
  return (
    <section id="contact-cta" className={styles.closing} aria-labelledby="closing-heading">
      <div className={styles.closingInner}>
        <p className={styles.editorialLabel}>06 / Contact</p>

        <h2 id="closing-heading" className={styles.closingTitle}>
          Have Something Worth Building?
        </h2>

        <p className={styles.closingDescription}>
          I&apos;m always interested in learning, collaborating, and exploring opportunities where
          I can contribute and grow.
        </p>

        <div className={styles.closingActions}>
          <a href={`mailto:${PORTFOLIO_META.email}`} className={styles.projectPrimary}>
            Let&apos;s talk
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Link href="/contact" className={styles.projectGhost}>
            Contact page
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
