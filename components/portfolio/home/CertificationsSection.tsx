"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { CERTIFICATIONS } from "@/data/certifications";

export default function CertificationsSection() {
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
          Certifications & Professional Learning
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

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((cert) => (
          <article
            key={cert.id}
            className="group relative overflow-hidden rounded-2xl border border-line bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift focus-within:shadow-lift"
          >
            <div className="cert-pixel relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
              <Image
                src={cert.image}
                alt={cert.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-contain p-3"
              />

              {/* Hover / focus reveal */}
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                <div className="space-y-1.5">
                  <h3 className="text-base font-semibold leading-snug text-white line-clamp-2">
                    {cert.title}
                  </h3>
                  <p className="text-[12px] text-white/80">{cert.issuer}</p>
                  {cert.date ? (
                    <p className="text-[11px] tabular-nums text-white/60">
                      {cert.date}
                    </p>
                  ) : null}
                  <a
                    href={cert.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pointer-events-auto mt-2 inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-black transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                  >
                    View certificate
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}