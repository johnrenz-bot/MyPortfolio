import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE_TIMELINE } from "@/data/experience";
import SectionHeading from "@/components/portfolio/ui/SectionHeading";
import Tag from "@/components/portfolio/ui/Tag";
import GrowthTimeline from "@/components/portfolio/ui/GrowthTimeline";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Internships and professional experience of John Renz Bandianon across financial services, apparel e-commerce, IT support and software development.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto w-full max-w-[960px] space-y-20 sm:space-y-24">
      <GrowthTimeline />

      <section className="mt-16 sm:mt-24">
        <SectionHeading
          index="04.1"
          label="Growth timeline"
          title="The work behind the roles"
          description="A compact record of the projects and turning points that ran alongside the internships."
          aside={
            <Link
              href="/Journey"
              className="group inline-flex items-center gap-1.5 text-[14px] font-bold uppercase tracking-[0.14em] text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-strong rounded"
            >
              Full journey
              <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          }
        />
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {EXPERIENCE_TIMELINE.map((item, index) => (
            <article
              key={`${item.period}-${item.title}`}
              className="reveal surface-card flex flex-col gap-4 p-5 transition-colors duration-300 hover:border-line-strong"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[14px] font-semibold uppercase tracking-[0.12em] text-muted">
                  {item.period}
                </span>
                <span className="text-[14px] tabular-nums text-subtle">
                  0{index + 1}
                </span>
              </div>
              <h3 className="text-[14px] font-bold leading-snug text-ink">{item.title}</h3>
              <p className="text-[12px] leading-relaxed text-muted">{item.description}</p>
              <div className="mt-auto flex flex-wrap gap-1.5">
                {item.focus.map((focus) => (
                  <Tag key={focus}>{focus}</Tag>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
