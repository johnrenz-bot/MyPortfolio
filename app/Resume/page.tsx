"use client";

import Link from "next/link";
import Image from "next/image";
import { FaCaretLeft, FaDownload } from "react-icons/fa";
import { useCvModal } from "@/components/portfolio/CvModalProvider";
import { PORTFOLIO_META } from "@/constants/portfolio";
import { EDUCATION } from "@/data/education";
import { WORK_EXPERIENCE } from "@/data/experience";
import { WEB_DEVELOPMENT } from "@/data/projects";
import { CERTIFICATIONS } from "@/data/certifications";

/* Verified technical skills (CV + verified project records; no invented expertise). */

const SKILLS = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "PHP", "SQL", "HTML", "CSS"],
  },
  {
    label: "Frameworks & libraries",
    items: ["React", "Next.js", "Laravel (MVC)", "Tailwind CSS"],
  },
  {
    label: "Backend & databases",
    items: [
      "REST APIs",
      "Authentication",
      "Role-Based Access Control (RBAC)",
      "Supabase",
      "PostgreSQL",
      "MySQL",
      "Database schema design",
    ],
  },
  {
    label: "Testing & QA",
    items: [
      "Manual testing",
      "Unit testing",
      "Debugging",
      "Functional testing",
      "Layout testing",
      "Defect reporting",
      "Bug tracking",
      "Fix verification",
      "ISO/IEC 25010:2014",
    ],
  },
  {
    label: "UI/UX",
    items: [
      "Figma",
      "Wireframing",
      "Prototyping",
      "Responsive component libraries",
      "Design documentation",
      "Photoshop",
      "Canva",
    ],
  },
  {
    label: "Tools & practices",
    items: ["Git", "GitHub", "Vercel", "Google Maps API", "Notion", "ClickUp", "Agile", "SAP Business One / ERP fundamentals"],
  },
];

const SECTION_HEADING =
  "text-xs font-bold tracking-[0.25em] uppercase border-b border-black/10 dark:border-white/10 pb-1 text-neutral-950 dark:text-white";

export default function Resume() {
  const { open: openCv } = useCvModal();

  return (
    <div className="relative min-h-screen w-full bg-neutral-100 dark:bg-[#09090b] text-neutral-900 dark:text-neutral-100 flex justify-center py-10 px-4 transition-colors duration-300">
      {/* Top action bar */}
      <div className="fixed top-4 left-4 right-4 max-w-4xl mx-auto flex items-center justify-between z-30 pointer-events-none">
        <Link
          href="/"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/15 bg-white/90 dark:bg-neutral-900/90 px-3.5 py-1.5 text-xs font-semibold shadow-sm hover:border-[#444444] hover:bg-white dark:hover:bg-neutral-800 transition-all group"
        >
          <FaCaretLeft className="text-sm transition-transform group-hover:-translate-x-0.5" />
          <span className="relative h-4 w-4 shrink-0">
            <Image src="/Image/Favicon/Favicon.png" alt="" width={16} height={16} className="h-full w-full object-contain" />
          </span>
          <span>Back to Portfolio</span>
        </Link>

        <button
          type="button"
          onClick={(e) => openCv(e.currentTarget)}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/15 bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 px-4 py-2 text-xs font-semibold shadow-sm hover:border-[#444444] hover:opacity-90 transition-all"
        >
          <FaDownload className="text-xs" />
          <span>Download CV</span>
        </button>
      </div>

      {/* Resume sheet */}
      <main className="w-full max-w-4xl bg-white dark:bg-neutral-900 shadow-md border border-black/10 dark:border-white/10 rounded-2xl p-8 sm:p-12 md:p-14 mt-12 space-y-8 text-neutral-800 dark:text-neutral-200">
        {/* Header */}
        <header className="text-center pb-6 border-b border-black/10 dark:border-white/10 space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-[0.2em] uppercase text-neutral-950 dark:text-white">
            {PORTFOLIO_META.fullName}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
            {PORTFOLIO_META.role} · {PORTFOLIO_META.title}
          </p>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
            {PORTFOLIO_META.location} &nbsp;|&nbsp; {PORTFOLIO_META.phone} &nbsp;|&nbsp;{" "}
            <a href={`mailto:${PORTFOLIO_META.email}`} className="underline hover:text-neutral-950 dark:hover:text-white">
              {PORTFOLIO_META.email}
            </a>
          </p>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono flex flex-wrap justify-center gap-3 pt-1">
            <a href={PORTFOLIO_META.portfolio} target="_blank" rel="noopener noreferrer" className="underline">
              johnrenz.vercel.app
            </a>
            <span aria-hidden="true">•</span>
            <a href={PORTFOLIO_META.linkedin} target="_blank" rel="noopener noreferrer" className="underline">
              linkedin.com/in/john-renz-bandianon
            </a>
            <span aria-hidden="true">•</span>
            <a href={PORTFOLIO_META.github} target="_blank" rel="noopener noreferrer" className="underline">
              github.com/johnrenz-bot
            </a>
          </p>
        </header>

        {/* Summary */}
        <section className="space-y-2.5">
          <h2 className={SECTION_HEADING}>PROFESSIONAL SUMMARY</h2>
          <p className="text-sm sm:text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
            Recent BSIT graduate with internship experience in full-stack web development, UI/UX
            design, and software quality assurance. Builds responsive web applications with Next.js,
            React, TypeScript, Laravel, Supabase, and relational databases. Approaches new challenges
            with humility and a strong willingness to learn; comfortable collaborating across
            development, design, testing, and documentation.
          </p>
        </section>

        {/* Skills */}
        <section className="space-y-2.5">
          <h2 className={SECTION_HEADING}>TECHNICAL SKILLS</h2>
          <div className="space-y-1.5 text-xs sm:text-sm">
            {SKILLS.map((group) => (
              <p key={group.label}>
                <strong className="text-neutral-950 dark:text-white">{group.label}:</strong>{" "}
                {group.items.join(", ")}
              </p>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>EXPERIENCE</h2>
          <div className="space-y-5">
            {WORK_EXPERIENCE.map((exp) => (
              <div key={`${exp.company}-${exp.period}`} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                  <h3 className="text-xs sm:text-sm font-bold text-neutral-950 dark:text-white">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 italic">
                  {exp.company} &nbsp;•&nbsp; {exp.subtitle} &nbsp;•&nbsp; {exp.type}
                </p>
                <ul className="list-disc list-outside ml-4 space-y-1 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="space-y-4">
          <h2 className={SECTION_HEADING}>SELECTED PROJECTS</h2>
          <div className="space-y-4">
            {WEB_DEVELOPMENT.filter((p) => p.featured).slice(0, 5).map((project) => (
              <div key={project.id} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                  <h3 className="text-xs sm:text-sm font-bold text-neutral-950 dark:text-white">
                    {project.title}
                  </h3>
                  {project.tags?.[0] ? (
                    <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                      {project.tags.join(", ")}
                    </span>
                  ) : null}
                </div>
                {project.description ? (
                  <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    {project.description}
                  </p>
                ) : null}
                {project.techStack && project.techStack.length > 0 ? (
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Technologies: {project.techStack.join(", ")}
                  </p>
                ) : null}
              </div>
            ))}

          </div>
        </section>

        {/* Education */}
        <section className="space-y-3">
          <h2 className={SECTION_HEADING}>EDUCATION</h2>
          <div>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
              <h3 className="text-xs sm:text-sm font-bold text-neutral-950 dark:text-white">
                {EDUCATION[0].degree}
              </h3>
              <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                {EDUCATION[0].period}
              </span>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400">
              {EDUCATION[0].school} &nbsp;•&nbsp; General Weighted Average (GWA): 2.15
            </p>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
              <strong>Relevant coursework:</strong> Application Development &amp; Design, Systems
              Analysis, Relational Database Frameworks, Advanced Programming, Object-Oriented
              Programming, Information Security
            </p>
          </div>
        </section>

        {/* Certifications */}
        <section className="space-y-3">
          <h2 className={SECTION_HEADING}>CERTIFICATIONS AND COURSES</h2>
          <ul className="list-disc list-outside ml-4 space-y-1.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
            {CERTIFICATIONS.map((certificate) => (
              <li key={certificate.id}>
                <strong className="text-neutral-950 dark:text-white">{certificate.title}</strong>
                {certificate.issuer ? ` — ${certificate.issuer}` : ""}
                {certificate.date ? ` (${certificate.date})` : ""}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
