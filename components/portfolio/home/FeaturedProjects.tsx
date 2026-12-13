"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink, ImageOff } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "@/types";
import { WEB_DEVELOPMENT } from "@/data/projects";
import PreviewModal from "@/components/portfolio/ui/PreviewModal";
import styles from "@/app/home.module.css";

/* ─────────────────────────────────────────────
   Featured projects — editorial project showcase.
   Real project screenshots, gallery navigation,
   numbering, category, technology, working links.
   ───────────────────────────────────────────── */

function categoryFor(project: Project): string {
  if (project.id === "reefer-frontend") return "UI/UX Design";
  return project.workType === "web-development" ? "Web Development" : "UI/UX";
}

function isInternal(href: string): boolean {
  return href.startsWith("/");
}

export function FeaturedProject({
  project,
  number,
  reversed = false,
  priority = false,
}: {
  project: Project;
  number: string;
  reversed?: boolean;
  priority?: boolean;
}) {
  const images =
    project.screenshots && project.screenshots.length > 0 ? project.screenshots : [project.image];
  const count = images.length;

  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<Set<number>>(new Set());
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewTrigger, setPreviewTrigger] = useState<HTMLElement | null>(null);
  const [previewIndex, setPreviewIndex] = useState(0);

  const goTo = (i: number) => setIndex(((i % count) + count) % count);
  const prev = () => goTo(index - 1);
  const next = () => goTo(index + 1);

  const openPreview = (trigger: HTMLElement | null, i?: number) => {
    if (!images[index] || failed.has(index)) return;
    setPreviewTrigger(trigger);
    setPreviewIndex(i ?? index);
    setPreviewOpen(true);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  const tech = project.techStack ?? [];
  const href = project.href || project.image;
  const category = categoryFor(project);

  return (
    <article className={`reveal ${styles.project} ${reversed ? styles.projectReversed : ""}`}>
      {/* ── Media ── */}
      <div className={styles.projectMedia} onKeyDown={onKeyDown}>
        <button
          type="button"
          onClick={(e) => openPreview(e.currentTarget as HTMLElement)}
          aria-label={`Open preview of ${project.title}`}
          className={styles.projectImageButton}
        >
          <span className="relative block w-full aspect-[16/9]">
            {failed.has(index) || !images[index] ? (
              <span className="absolute inset-0 flex items-center justify-center bg-surface-2">
                <ImageOff className="h-10 w-10 text-subtle" />
              </span>
            ) : (
              images.map((src, i) => (
                <Image
                  key={src + i}
                  src={src}
                  alt={`${project.title} preview ${i + 1}`}
                  fill
                  priority={priority && i === 0}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 45vw"
                  className={`object-cover transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.03] ${
                    i === index ? "opacity-100" : "opacity-0"
                  }`}
                  onError={() => setFailed((prev) => new Set(prev).add(i))}
                />
              ))
            )}
          </span>
        </button>

        {count > 1 ? (
          <div className={styles.projectControls}>
            <button type="button" onClick={prev} aria-label="Previous screenshot" className={styles.galleryButton}>
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <span className={styles.projectCounter}>
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <button type="button" onClick={next} aria-label="Next screenshot" className={styles.galleryButton}>
              <ArrowLeft className="h-3.5 w-3.5 rotate-180" />
            </button>
          </div>
        ) : null}

        {count > 1 ? (
          <div className={styles.projectThumbs} data-lenis-prevent>
            {images.map((src, i) => (
              <button
                key={src + i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show screenshot ${i + 1} of ${count}`}
                aria-current={i === index ? "true" : undefined}
                className={`${styles.projectThumb} ${i === index ? styles.projectThumbActive : ""}`}
              >
                <span className="relative block w-full aspect-[16/9]">
                  <Image src={src} alt={`${project.title} thumbnail ${i + 1}`} fill loading="lazy" sizes="120px" className="object-cover" />
                </span>
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* ── Content ── */}
      <div className={styles.projectInfo}>
        <p className={styles.projectKicker}>
          <span className={styles.projectNumber}>{number}</span>
          {category}
        </p>

        <h3 className={styles.projectTitle}>{project.title}</h3>

        {project.description ? <p className={styles.projectDescription}>{project.description}</p> : null}

        {tech.length > 0 ? (
          <ul className={styles.projectTags}>
            {tech.map((t) => (
              <li key={t} className={styles.tag}>
                {t}
              </li>
            ))}
          </ul>
        ) : null}

        <div className={styles.projectActions}>
          {isInternal(href) ? (
            <Link href={href} className={styles.projectPrimary}>
              View project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <a href={href} target="_blank" rel="noopener noreferrer" className={styles.projectPrimary}>
              View project
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          {project.github ? (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.projectGhost}>
              <FaGithub className="h-3.5 w-3.5" />
              Source
            </a>
          ) : null}
        </div>
      </div>

      <PreviewModal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        project={project}
        restoreFocusTo={previewTrigger}
        initialIndex={previewIndex}
      />
    </article>
  );
}

export default function FeaturedProjects() {
  const featured = WEB_DEVELOPMENT.filter((project) => project.featured).slice(0, 4);

  return (
    <section id="selected-work" className={styles.section} aria-labelledby="selected-work-heading">
      {/* header */}
      <div className={styles.sectionHead}>
        <div>
          <p className={styles.editorialLabel}>02 / Selected work</p>
          <h2 id="selected-work-heading" className={styles.sectionTitle}>
            Projects built with care.
          </h2>
          <p className={styles.sectionDescription}>
            A selection of real applications and interface work — full-stack platforms, AI,
            client systems, and responsive web applications.
          </p>
        </div>
        <Link href="/work" className={styles.allWorkLink}>
          All work
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className={styles.projectList}>
        {featured.map((project, i) => (
          <FeaturedProject
            key={project.id}
            project={project}
            number={String(i + 1).padStart(2, "0")}
            reversed={i % 2 === 1}
            priority={i < 2}
          />
        ))}
      </div>
    </section>
  );
}
