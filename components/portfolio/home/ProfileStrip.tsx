import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SOCIALS } from "@/data/contact";

const LABELS = ["GitHub", "LinkedIn", "GDG", "IxDF"];
const PROFILES = LABELS.map((label) => SOCIALS.find((social) => social.label === label)).filter(
  (social): social is (typeof SOCIALS)[number] => Boolean(social),
);

export default function ProfileStrip() {
  return (
    <section
      id="profiles"
      aria-labelledby="home-profiles-heading"
      className="border-t border-line pt-8 sm:pt-10"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="home-profiles-heading" className="text-[14px] font-medium text-muted">
          Find me online
        </h2>
        <Link
          href="/network"
          className="group inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-muted transition-colors hover:text-ink"
        >
          All profiles
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <p className="mt-3 max-w-[54ch] text-[14px] leading-relaxed text-muted">
        Code on GitHub, the professional record on LinkedIn, and the communities where I keep
        learning. The full index lives on the network page.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
        {PROFILES.map((social) => (
          <a
            key={social.label}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${social.label} profile`}
            style={{ outlineColor: "var(--border-strong)" }}
            className="group block focus-visible:outline-none"
          >
            <span className="relative block aspect-[16/9] w-full overflow-hidden">
              <Image
                src={social.image}
                alt={`${social.label} profile preview`}
                fill
                sizes="(max-width: 640px) 45vw, 22vw"
                className="object-cover drop-shadow-[0_1px_6px_rgba(0,0,0,0.10)] transition-[transform,filter] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.05] group-hover:brightness-[1.04] group-hover:drop-shadow-[0_16px_26px_rgba(0,0,0,0.22)] group-focus-visible:-translate-y-1 group-focus-visible:scale-[1.05] dark:drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] motion-reduce:transition-none"
              />
              <span
                aria-hidden="true"
                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center border border-white/25 bg-black/40 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
              >
                <ExternalLink className="h-3 w-3" />
              </span>
            </span>
            <span className="mt-3 flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                {social.label}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-[transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
