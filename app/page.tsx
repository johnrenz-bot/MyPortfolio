import type { Metadata } from "next";
import RevealOnScroll from "@/app/components/shared/RevealOnScroll";
import HeroSection from "@/components/portfolio/home/HeroSection";
import ProfessionalSnapshot from "@/components/portfolio/home/ProfessionalSnapshot";
import FeaturedProjects from "@/components/portfolio/home/FeaturedProjects";
import ExperienceTimeline from "@/components/portfolio/home/ExperienceTimeline";
import EventParticipation from "@/components/portfolio/home/EventParticipation";
import ProfileStrip from "@/components/portfolio/home/ProfileStrip";
import CertificationsSection from "@/components/portfolio/home/CertificationsSection";
import ExploreNavigation from "@/components/portfolio/home/ExploreNavigation";
import ClosingSection from "@/components/portfolio/home/ClosingSection";
import styles from "@/app/home.module.css";

export const metadata: Metadata = {
  title: { absolute: "John Renz Bandianon | Website & Software Developer" },
  description:
    "John Renz Bandianon is a website and software developer and BS Information Technology graduate building responsive web applications and systems across frontend, backend, APIs, and databases.",
  alternates: { canonical: "/" },
};

/* ─────────────────────────────────────────────
   HOMEPAGE — John Renz Bandianon
   Digital introduction · selected work · experience ·
   community · certifications · closing

   Sections:
   01 Hero · snapshot · 02 Selected work ·
   03 Experience · 04 Community + Network +
   Certifications · 05 Explore · 06 Closing
   ───────────────────────────────────────────── */

export default function HomePage() {
  return (
    <div className={`w-full ${styles.home}`}>
      <RevealOnScroll />

      {/* 01 — Hero + professional snapshot */}
      <HeroSection />
      <ProfessionalSnapshot />

      {/* 02 — Selected work */}
      <FeaturedProjects />

      {/* 03 — Professional experience */}
      <section id="experience" className={styles.section}>
        <p className={styles.experienceSectionLabel}>03 / Experience</p>
        <ExperienceTimeline />
      </section>

      {/* 04 — Community, network, certifications */}
      <EventParticipation />
      <ProfileStrip />
      <CertificationsSection />

      {/* 05 — Explore */}
      <ExploreNavigation />

      {/* 06 — Closing */}
      <ClosingSection />
    </div>
  );
}
