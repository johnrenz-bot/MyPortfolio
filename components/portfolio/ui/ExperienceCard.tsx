"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Calendar, Check, ChevronDown, ExternalLink } from "lucide-react";
import type { WorkExperience } from "@/types";
import { CERTIFICATIONS } from "@/data/certifications";
import CertificateViewer, { type CertificateViewerItem } from "./CertificateViewer";

type ExperienceAccent = "amber" | "sky" | "emerald" | "violet";

type ExperienceCardProps = {
  exp: WorkExperience;
  index: number;
  /** Optional accent for the certificate gradient — styling only. */
  accent?: ExperienceAccent;
};

const ACCENT_GRADIENTS: Record<ExperienceAccent, string> = {
  amber: "from-amber-500/[0.12] via-amber-500/[0.04] to-transparent",
  sky: "from-sky-500/[0.12] via-sky-500/[0.04] to-transparent",
  emerald: "from-emerald-500/[0.12] via-emerald-500/[0.04] to-transparent",
  violet: "from-violet-500/[0.12] via-violet-500/[0.04] to-transparent",
};

const DEFAULT_ACCENTS: ExperienceAccent[] = ["amber", "sky", "emerald", "violet"];

function isValidLink(href: string | undefined): href is string {
  return !!href && /^https?:\/\/[^.\s]+/.test(href.trim());
}

export default function ExperienceCard({ exp, index, accent }: ExperienceCardProps) {
  const reduced = useReducedMotion();
  const [descExpanded, setDescExpanded] = useState(false);
  const [highlightsExpanded, setHighlightsExpanded] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [hovering, setHovering] = useState(false);
  const [certificateOpen, setCertificateOpen] = useState(false);
  const [certificateIndex, setCertificateIndex] = useState(0);

  const activeAccent = accent ?? DEFAULT_ACCENTS[index % DEFAULT_ACCENTS.length];
  const hasCert = !!(exp.certificate && exp.certificate.trim().length > 0);

  const visibleHighlights = highlightsExpanded
    ? exp.highlights
    : exp.highlights.slice(0, 3);
  const hiddenCount = exp.highlights.length - visibleHighlights.length;

  const handleCertMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduced) return;
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 12, ry: px * 12 });
  };

  const handleCertLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setHovering(false);
  };

  const certTransform = `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotate(${
    hovering ? 0 : -2
  }deg) scale(${hovering ? 1.04 : 1})`;

  const certificateImage = exp.certificate?.trim() ?? "";
  const repoCertificateIndex = certificateImage
    ? CERTIFICATIONS.findIndex((certificate) => certificate.image === certificateImage)
    : -1;

  const certificateItems: CertificateViewerItem[] = !hasCert
    ? []
    : repoCertificateIndex >= 0
      ? CERTIFICATIONS.map((certificate) => ({
          id: certificate.id,
          title: certificate.title,
          image: certificate.image,
          alt: certificate.title,
          issuer: certificate.issuer,
          date: certificate.date,
          description: certificate.description,
          kicker: "Certificate",
          downloadSrc: certificate.image,
          href: certificate.href,
        }))
      : [
          {
            id: `${exp.company}-certificate`,
            title: exp.certificateMeta?.caption ?? `${exp.company} certificate`,
            image: certificateImage,
            alt: `${exp.company} certificate`,
            issuer: exp.company,
            kicker: "Certificate",
            downloadSrc: certificateImage,
          },
        ];

  const openCertificate = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setCertificateIndex(Math.max(0, repoCertificateIndex));
    setCertificateOpen(true);
  };

  const cardDelay = reduced ? 0 : index * 0.1;

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: reduced ? 0 : 0.55,
        ease: "easeOut",
        delay: cardDelay,
      }}
      whileHover={reduced ? undefined : { y: -4 }}
      className="surface-card group overflow-hidden rounded-2xl transition-colors duration-300 hover:border-line-strong hover:shadow-lift"
    >
      <div
        className={`grid grid-cols-1 items-stretch ${
          hasCert ? "md:grid-cols-[58%_42%] lg:grid-cols-[62%_38%]" : ""
        }`}
      >
        {/* LEFT */}
        <div className="flex flex-col gap-1.5 p-3">
          {/* Top row: pill + date + sequence */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-accent-contrast">
              {exp.type}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
              <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
              {exp.period}
            </span>
            <span className="ml-auto text-[11px] tabular-nums text-subtle">
              0{index + 1}
            </span>
          </div>

          {/* 36px logo + role / company */}
          <div className="flex items-center gap-3">
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-surface-2 p-1">
              <Image
                src={exp.logo}
                alt={`${exp.company} logo`}
                width={36}
                height={36}
                sizes="36px"
                className="h-full w-full object-contain"
              />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-base font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-lg">
                {exp.role}
              </h3>
              <p className="mt-0.5 truncate text-[12px] font-semibold text-ink">
                {exp.company}
                <span className="mx-1.5 text-line-strong">·</span>
                <span className="font-medium text-muted">{exp.subtitle}</span>
              </p>
            </div>
          </div>

          {/* Two-line expandable description */}
          <div>
            <p
              className={`text-xs leading-relaxed text-muted ${
                descExpanded ? "" : "line-clamp-2"
              }`}
            >
              {exp.description}
            </p>
            <button
              type="button"
              onClick={() => setDescExpanded((v) => !v)}
              aria-expanded={descExpanded}
              className="mt-1 inline-flex items-center gap-1 rounded text-[11px] font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-strong"
            >
              {descExpanded ? "Read less" : "Read more"}
              <ChevronDown
                className={`h-3 w-3 transition-transform duration-300 ${
                  descExpanded ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Compact highlights — flex flex-wrap gap-2, text-xs, max two rows */}
          <div className="border-t border-line pt-2">
            <span className="sr-only">Highlights</span>
            <ul className="flex flex-wrap gap-2">
              {visibleHighlights.map((highlight, chipIndex) => (
                <motion.li
                  key={highlight}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduced ? 0 : 0.35,
                    ease: "easeOut",
                    delay: cardDelay + chipIndex * 0.04,
                  }}
                  className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-line bg-surface-2 px-2 py-1 text-xs leading-tight text-muted"
                >
                  <Check
                    className="h-3 w-3 shrink-0 text-ink"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span
                    title={highlight}
                    className={highlightsExpanded ? "whitespace-normal" : "max-w-[150px] truncate"}
                  >
                    {highlight}
                  </span>
                </motion.li>
              ))}
              {!highlightsExpanded && hiddenCount > 0 ? (
                <li>
                  <button
                    type="button"
                    onClick={() => setHighlightsExpanded(true)}
                    aria-expanded={false}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2 py-1 text-xs leading-tight text-ink transition-colors hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-strong"
                  >
                    +{hiddenCount} more
                  </button>
                </li>
              ) : null}
              {highlightsExpanded && exp.highlights.length > 3 ? (
                <li>
                  <button
                    type="button"
                    onClick={() => setHighlightsExpanded(false)}
                    aria-expanded={true}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2 py-1 text-xs leading-tight text-ink transition-colors hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-strong"
                  >
                    Show less
                  </button>
                </li>
              ) : null}
            </ul>
          </div>

          {/* Footer: tag + valid company link only */}
          <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-line pt-2">
            <span
              title={exp.timeline}
              className="inline-flex max-w-[280px] items-center truncate whitespace-nowrap rounded-md border border-line bg-surface-2 px-2 py-1 text-[11px] leading-tight text-muted"
            >
              {exp.timeline}
            </span>
            {isValidLink(exp.link) ? (
              <a
                href={exp.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${exp.company}`}
                className="group/link ml-auto inline-flex items-center gap-1.5 rounded text-[11px] font-bold uppercase tracking-[0.12em] text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-strong"
              >
                Visit company
                <ExternalLink
                  className="h-3 w-3 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            ) : null}
          </div>
        </div>

        {/* RIGHT — full-height certificate */}
        {hasCert ? (
          <div className="relative flex flex-col overflow-hidden border-t border-line bg-surface-2/70 lg:border-l lg:border-t-0">
            {/* Accent gradient (full height) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${ACCENT_GRADIENTS[activeAccent]}`}
            />
            {/* Floating Certificate label */}
            <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full border border-line/60 bg-surface/80 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted backdrop-blur-sm">
              Certificate
              <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
            </span>

            <div className="relative flex flex-1 items-center justify-center px-3 pb-1 pt-8">
              <button
                type="button"
                onClick={openCertificate}
                onMouseMove={handleCertMouseMove}
                onMouseEnter={() => {
                  if (!reduced) setHovering(true);
                }}
                onMouseLeave={handleCertLeave}
                onFocus={() => {
                  if (!reduced) setHovering(true);
                }}
                onBlur={() => setHovering(false)}
                aria-label={`View certificate for ${exp.company}`}
                className="group/cert relative flex w-full items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-strong"
              >
                {/* Exactly one wrapper owns all certificate transforms */}
                <div
                  className="relative w-full max-w-[240px] will-change-transform transition-transform duration-300 ease-out motion-reduce:transition-none"
                  style={{ transform: certTransform }}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--shadow-card)]">
                    <Image
                      src={exp.certificate as string}
                      alt={`${exp.company} certificate`}
                      fill
                      sizes="(max-width: 1024px) 80vw, 256px"
                      className="object-contain"
                    />
                    {/* Shimmer / glow — opacity only, no transform */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent opacity-0 transition-opacity duration-300 group-hover/cert:opacity-100 motion-reduce:transition-none"
                    />
                  </div>
                </div>
              </button>
            </div>

            {exp.certificateMeta?.caption ? (
              <p className="relative px-3 pb-3 text-center text-[11px] leading-relaxed text-muted">
                {exp.certificateMeta.caption}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Fullscreen certificate viewer */}
      {hasCert ? (
        <CertificateViewer
          open={certificateOpen}
          items={certificateItems}
          index={certificateIndex}
          onClose={() => setCertificateOpen(false)}
          onStep={(direction) =>
            setCertificateIndex(
              (current) =>
                (current + direction + certificateItems.length) % certificateItems.length,
            )
          }
          onSelectIndex={setCertificateIndex}
        />
      ) : null}
      </motion.article>
  );
}
