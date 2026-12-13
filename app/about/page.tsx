import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, GraduationCap, Mail, MapPin, Phone, ScrollText, ShieldCheck } from "lucide-react";
import { HERO_DATA } from "@/data/hero";
import { CERTIFICATIONS } from "@/data/certifications";
import PageHeader from "@/components/portfolio/ui/PageHeader";
import SectionHeading from "@/components/portfolio/ui/SectionHeading";
import Tag from "@/components/portfolio/ui/Tag";
import PhotoStack from "@/components/portfolio/ui/PhotoStack";

export const metadata: Metadata = {
  title: "About",
  description:
    "John Renz Bandianon is a website and software developer from Bulacan, Philippines, building responsive web applications and systems across frontend, backend, APIs, and databases.",
  alternates: { canonical: "/about" },
};

const PERSONAL_PHOTOS = [
  { src: "/Image/Hero/grad.png", alt: "John Renz Bandianon graduation portrait" },
  { src: "/Image/Journey/ME.jpg", alt: "John Renz Bandianon personal portrait" },
];

const PROFESSIONAL_IDENTITY =
  "Website Developer · Software Developer · BSIT Graduate";

const FOCUS = [
  {
    index: "01",
    title: "Website & application development",
    body: "Responsive frontends with Next.js, React, TypeScript and Tailwind, backed by Laravel/PHP, Supabase and PostgreSQL. I build the path from interface to API to data.",
    tags: ["Next.js", "React", "Laravel", "Supabase"],
  },
  {
    index: "02",
    title: "Systems & application logic",
    body: "Requirements, data models, authentication, role-based access and workflows. I care about how the pieces behave together, not just how a screen looks.",
    tags: ["System development", "REST APIs", "PostgreSQL", "RBAC"],
  },
  {
    index: "03",
    title: "Usability & quality",
    body: "UI/UX and manual QA as supporting strengths: clear flows, test cases, defect tracking and fixes verified before release.",
    tags: ["UI/UX", "QA testing", "Documentation"],
  },
];

const PRINCIPLES = [
  {
    index: "01",
    title: "Requirements before code",
    body: "Understand the actual flow, constraints and users first. A simple system that matches the requirement beats a clever one that does not.",
  },
  {
    index: "02",
    title: "Build the whole path",
    body: "Interface, application logic, API, database. I would rather follow a feature end to end than leave the hard part behind a mock.",
  },
  {
    index: "03",
    title: "Verify, then improve",
    body: "Test against real content and edge cases. Shipping is the start of the quality conversation, not the end.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-[960px] space-y-16 sm:space-y-24">
      <PageHeader
        index="03"
        eyebrow="About"
        title="About"
        description="I'm a website and software developer based in Bulacan, with hands-on experience across frontend development, backend logic, APIs and databases. I like turning requirements into working systems that are clear to use and maintainable to grow."
        actions={
          <>
            <Link href="/work" className="btn-primary">
              See the work
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <a href={`mailto:${HERO_DATA.email}`} className="btn-ghost">
              Get in touch
              <Mail className="h-3.5 w-3.5" />
            </a>
          </>
        }
      />

      <section className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div className="reveal">
          <PhotoStack photos={PERSONAL_PHOTOS} />
          <p className="mt-4 text-[14px] text-muted text-center">
            Personal photos — click to shuffle
          </p>
          <div className="mt-4 rounded-xl border border-line bg-surface p-4">
            <p className="text-[14px] font-semibold text-ink">{PROFESSIONAL_IDENTITY}</p>
            <p className="mt-1 inline-flex items-center gap-1 text-[14px] text-muted">
              <MapPin className="h-3.5 w-3.5" />
              {HERO_DATA.location}
            </p>
          </div>
        </div>

        <div className="reveal delay-1 flex flex-col gap-8 max-w-[640px]">
          <div>
            <p className="text-[14px] font-medium text-muted">Profile</p>
            <p className="mt-5 text-[16px] font-medium leading-[1.75] text-ink">
              Website and software developer with practical experience in full-stack web
              development, system development and software quality assurance.
            </p>
            <div className="mt-6 space-y-4 text-[16px] leading-[1.75] text-muted">
              <p>
                I graduated with a Bachelor of Science in Information Technology from
                STI College, and built hands-on experience across responsive websites,
                web-based systems, APIs and databases.
              </p>
              <p>
                My internships and projects span corporate operations, apparel e-commerce
                and mobile application QA. That range taught me how software behaves from
                the first requirement through deployment, support and the fixes that follow.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {[
              { label: "Location", value: HERO_DATA.location, href: null, icon: MapPin },
              { label: "Email", value: HERO_DATA.email, href: `mailto:${HERO_DATA.email}`, icon: Mail },
              { label: "Phone", value: HERO_DATA.phone, href: `tel:${HERO_DATA.phone.replace(/\s+/g, "")}`, icon: Phone },
              { label: "Status", value: "Open to full-time & remote roles", href: null, icon: ShieldCheck },
            ].map((item) => (
              <div key={item.label} className="bg-surface p-4 min-h-[72px]">
                <p className="text-[14px] text-muted">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="mt-2 flex items-center gap-2 text-[16px] font-medium text-ink transition-colors hover:text-muted">
                    <item.icon className="h-4 w-4 shrink-0 text-muted" />
                    <span className="truncate">{item.value}</span>
                  </a>
                ) : (
                  <p className="mt-2 flex items-start gap-2 text-[16px] font-medium leading-snug text-ink">
                    <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                    {item.value}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {["Next.js", "React", "TypeScript", "Laravel", "Supabase", "PostgreSQL", "REST APIs", "Figma"].map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>
        </div>
      </section>

      <section id="education">
        <SectionHeading
          index="03.1"
          label="Education"
          title="The academic foundation."
          description="BSIT graduate from STI College San Jose del Monte, Bulacan (2022–2026), with a background in software development, databases, and application design."
        />
        <div className="mt-8 grid grid-cols-1 items-start gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <article className="surface-card h-fit p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface-2 text-ink">
                <GraduationCap className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <span className="text-[13px] tabular-nums text-subtle">01</span>
            </div>

            <h3 className="mt-5 font-display text-xl font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-2xl">
              Bachelor of Science in Information Technology
            </h3>
            <p className="mt-1.5 text-[13px] font-medium text-ink">
              STI College San Jose del Monte, Bulacan
            </p>
            <p className="mt-1 text-[13px] text-muted">Graduated: July 2026</p>

            <p className="mt-4 text-[14px] leading-relaxed text-muted">
              Studied software development, database management, systems analysis, and
              application development. Gained practical experience through academic projects,
              capstone development, and internships.
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {[
                "Web Development",
                "Database Management",
                "Systems Analysis",
                "Software Development",
              ].map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>

            <dl className="mt-5 flex flex-wrap items-start gap-x-10 gap-y-4 border-t border-line pt-4">
              <div>
                <dt className="text-[12px] text-muted">Graduated</dt>
                <dd className="mt-1 text-[15px] font-semibold text-ink">2026</dd>
                <p className="mt-0.5 text-[12px] text-muted">BSIT · STI College</p>
              </div>
              <div>
                <dt className="text-[12px] text-muted">Credentials</dt>
                <dd className="mt-1 text-[15px] font-semibold text-ink">{CERTIFICATIONS.length}</dd>
                <p className="mt-0.5 text-[12px] text-muted">Certifications &amp; training</p>
              </div>
            </dl>
          </article>

          <div className="flex flex-col">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-subtle">Training &amp; credentials</p>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">
              Courses and programs I completed alongside the degree.
            </p>
            <ol className="mt-4 divide-y divide-line rounded-xl border border-line bg-surface">
              {CERTIFICATIONS.map((certificate, index) => (
                <li key={certificate.id} className="group flex gap-4 p-4 sm:p-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 text-[14px] font-semibold tabular-nums text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold leading-snug text-ink">{certificate.title}</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-muted">
                      {certificate.issuer}
                      {certificate.date ? ` · ${certificate.date}` : ""}
                    </p>
                  </div>
                  <ScrollText className="ml-auto h-3.5 w-3.5 shrink-0 text-subtle transition-colors group-hover:text-ink" />
                </li>
              ))}
            </ol>
            <Link
              href="/work"
              className="group mt-5 inline-flex items-center gap-2 text-[14px] font-bold uppercase tracking-[0.14em] text-ink"
            >
              See all certificates
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <section>
        <SectionHeading
          index="03.2"
          label="Focus"
          title="What I actually build"
          description="Three overlapping parts of the work."
        />
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {FOCUS.map((item) => (
            <article key={item.title} className="surface-card flex min-h-[72px] flex-col gap-4 p-5">
              <span className="text-[14px] text-muted">{item.index}</span>
              <div>
                <h3 className="text-[16px] font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-[16px] leading-[1.75] text-muted">{item.body}</p>
              </div>
              <div className="mt-auto flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
        <div className="reveal max-w-[640px]">
          <p className="text-[14px] font-medium text-muted">Principles</p>
          <h2 className="mt-4 text-[36px] font-semibold leading-tight tracking-[-0.02em] text-ink">
            Rules I keep coming back to.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.75] text-muted">
            These are the checks I run before calling a build finished.
          </p>
          <Link href="/stack" className="group mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-ink">
            See the stack
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <ol className="space-y-3">
          {PRINCIPLES.map((item) => (
            <li key={item.title} className="flex min-h-[72px] gap-5 rounded-xl border border-line bg-surface p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 text-[14px] font-medium text-muted">
                {item.index}
              </span>
              <div>
                <h3 className="text-[16px] font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-[16px] leading-[1.75] text-muted">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}