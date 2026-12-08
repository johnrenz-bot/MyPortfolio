"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { CERTIFICATIONS } from "@/data/certifications";
import type { Certification } from "@/types";
import CertificateViewer, {
  type CertificateViewerItem,
} from "@/components/portfolio/ui/CertificateViewer";

/** Intrinsic dimensions keep each certificate at its natural shape — no crop, no stretch. */
const DIMENSIONS: Record<string, { width: number; height: number }> = {
  "cert-systems-administration": { width: 1650, height: 1275 },
  "cert-java-fundamentals": { width: 1650, height: 1275 },
  "cert-alpha-centauri": { width: 1275, height: 1650 },
  "cert-sunlife-bizdev": { width: 1491, height: 1055 },
  "cert-boxhive": { width: 1755, height: 1241 },
  "cert-canva": { width: 1395, height: 989 },
  "cert-gdg-cloud": { width: 3000, height: 1688 },
  "cert-datacamp-snowflake": { width: 2500, height: 1442 },
  "cert-datacamp-snowflake-sql": { width: 2500, height: 1442 },
  "cert-core-ai": { width: 2000, height: 1414 },
  "cert-dict-uiux": { width: 3509, height: 2480 },
  "cert-google-ux": { width: 3300, height: 2550 },
  "cert-ixdf": { width: 1320, height: 900 },
  "cert-accenture": { width: 3508, height: 2481 },
};

const dimensionsFor = (cert: Certification) =>
  DIMENSIONS[cert.id] ?? { width: 1600, height: 1100 };

const GALLERY_SIZES =
  "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw";

/* ─────────────────────────────────────────────────────────────
   CERTIFICATE TILE — preview + title, opens fullscreen viewer
   ───────────────────────────────────────────────────────────── */

function CertificateTile({
  cert,
  index,
  onOpen,
  priority,
}: {
  cert: Certification;
  index: number;
  onOpen: (index: number) => void;
  priority: boolean;
}) {
  const { width, height } = dimensionsFor(cert);

  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`View certificate: ${cert.title}`}
      className="reveal group relative mb-8 block w-full break-inside-avoid text-left transition-[z-index] duration-300 hover:z-10 focus-visible:z-10"
      style={{ animationDelay: `${Math.min(index, 6) * 0.05}s` }}
    >
      <span className="relative block overflow-hidden">
        <Image
          src={cert.image}
          alt={cert.title}
          width={width}
          height={height}
          sizes={GALLERY_SIZES}
          priority={priority}
          className="h-auto w-full object-contain drop-shadow-[0_1px_6px_rgba(0,0,0,0.10)] transition-[transform,filter] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.05] group-hover:brightness-[1.04] group-hover:drop-shadow-[0_18px_28px_rgba(0,0,0,0.22)] group-focus-visible:-translate-y-1 group-focus-visible:scale-[1.05] group-focus-visible:brightness-[1.04] group-focus-visible:drop-shadow-[0_18px_28px_rgba(0,0,0,0.22)] dark:drop-shadow-[0_2px_14px_rgba(0,0,0,0.35)] dark:group-hover:drop-shadow-[0_20px_34px_rgba(0,0,0,0.55)] dark:group-focus-visible:drop-shadow-[0_20px_34px_rgba(0,0,0,0.55)] motion-reduce:transition-none motion-reduce:group-hover:transform-none"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-3 pb-3 pt-10 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
        >
          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-white">
            View certificate
          </span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-white/90" />
        </span>
      </span>
      <span className="mt-3 block min-w-0">
        <span className="block text-[12px] font-semibold leading-snug text-ink sm:text-[13px]">
          {cert.title}
        </span>
        <span className="mt-1 inline-flex items-center gap-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">
          View certificate
          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}

/* ─────────────────────────────────────────────────────────────
   SECTION
   ───────────────────────────────────────────────────────────── */

const VIEWER_ITEMS: CertificateViewerItem[] = CERTIFICATIONS.map((cert) => ({
  id: cert.id,
  title: cert.title,
  image: cert.image,
  alt: cert.title,
  issuer: cert.issuer,
  date: cert.date,
  description: cert.description,
  kicker: "Certificate",
  downloadSrc: cert.image,
  href: cert.href,
}));

export default function CertificationsSection() {
  const [viewer, setViewer] = useState<{ index: number; open: boolean } | null>(null);

  const open = useCallback((index: number) => {
    setViewer({ index, open: true });
  }, []);

  const close = useCallback(() => {
    setViewer((current) => (current ? { ...current, open: false } : null));
  }, []);

  const step = useCallback((direction: 1 | -1) => {
    setViewer((current) =>
      current
        ? {
            ...current,
            index:
              (current.index + direction + CERTIFICATIONS.length) % CERTIFICATIONS.length,
          }
        : current,
    );
  }, []);

  const selectIndex = useCallback((index: number) => {
    setViewer((current) => ({ index, open: current?.open ?? true }));
  }, []);

  return (
    <section
      id="certifications"
      aria-labelledby="home-certifications-heading"
      className="scroll-mt-[88px] border-t border-line pt-8 sm:pt-10"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id="home-certifications-heading"
          className="text-[14px] font-medium text-muted"
        >
          Certifications &amp; Professional Learning
        </h2>
        <Link
          href="/work"
          className="group inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-muted transition-colors hover:text-ink"
        >
          All credentials
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
      <p className="mt-2 max-w-[60ch] text-[14px] leading-relaxed text-muted">
        Continuously learning, developing new skills, and building the foundation
        for my career in technology.
      </p>

      <div className="mt-10 columns-1 gap-8 sm:columns-2 sm:gap-6 lg:columns-3">
        {CERTIFICATIONS.map((cert, index) => (
          <CertificateTile
            key={cert.id}
            cert={cert}
            index={index}
            onOpen={open}
            priority={index < 3}
          />
        ))}
      </div>

      <CertificateViewer
        open={viewer?.open === true}
        items={VIEWER_ITEMS}
        index={viewer?.index ?? 0}
        onClose={close}
        onStep={step}
        onSelectIndex={selectIndex}
      />
    </section>
  );
}
