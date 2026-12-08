import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "@/app/home.module.css";

/* SECTION — Explore: portfolio navigation, editorial composition. */

const ITEMS = [
  { title: "Stack", href: "/stack", description: "The stack and tools behind the work." },
  { title: "Journey", href: "/Journey", description: "The chapters that shaped the practice." },
  { title: "Community", href: "/community", description: "Events, organizations, and volunteering." },
  { title: "Network", href: "/network", description: "Profiles across the web." },
  { title: "Resources", href: "/resources", description: "Learning links and references." },
  { title: "Contact", href: "/contact", description: "Start a conversation." },
];

export default function ExploreNavigation() {
  return (
    <section id="explore" className={styles.section} aria-labelledby="explore-heading">
      <div className={styles.sectionHead}>
        <div>
          <p className={styles.editorialLabel}>05 / Explore</p>
          <h2 id="explore-heading" className={styles.sectionTitle}>
            Keep exploring.
          </h2>
        </div>
      </div>

      <div className={styles.exploreGrid}>
        {ITEMS.map((item, i) => (
          <Link key={item.href} href={item.href} className={styles.exploreItem}>
            <span className={styles.exploreIndex}>{String(i + 1).padStart(2, "0")}</span>
            <span className={styles.exploreBody}>
              <span className={styles.exploreTitle}>{item.title}</span>
              <span className={styles.exploreDescription}>{item.description}</span>
            </span>
            <ArrowUpRight className={styles.exploreArrow} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}
