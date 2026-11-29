import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const EVENTS = [
  {
    index: "01",
    title: "GDG DevFest",
    note: "DevFest Manila 2026",
    role: "Participant · built and showcased GrooveyyPH at App Build",
    href: "/gdg",
    image: "/Image/GDG/DevFest%20Main%20Stage/me2.png",
    alt: "John Renz with fellow attendees at DevFest",
  },
  {
    index: "02",
    title: "DEVCON Manila",
    note: "Camp Run: Go Agentic",
    role: "Volunteer · technical and AV support",
    href: "/devcon",
    image: "/Image/Devcon/Camp%20Run/Devcon3.jpg",
    alt: "DEVCON Manila Camp Run participants gathered at the event",
  },
] as const;

export default function EventParticipation() {
  return (
    <section
      id="in-the-room"
      aria-labelledby="home-community-heading"
      className="border-t border-line pt-8 sm:pt-10"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="home-community-heading" className="text-[14px] font-medium text-muted">
          In the room
        </h2>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          Two communities · one habit
        </span>
      </div>

      <p className="mt-3 max-w-[54ch] text-[14px] leading-relaxed text-muted">
        I don&apos;t just follow the local tech scene — I show up. Building beside people,
        volunteering where help is needed, and learning out loud with the community.
      </p>

      <div className="mt-8">
        {EVENTS.map((event) => (
          <Link
            key={event.href}
            href={event.href}
            style={{ outlineColor: "var(--border-strong)" }}
            className="group relative flex min-h-[104px] items-center justify-between gap-6 overflow-hidden border-b border-line py-5 focus-visible:z-10 focus-visible:outline-none sm:min-h-[124px] sm:py-7"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ink transition-[transform,height] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:h-0.5 group-hover:scale-x-100 group-focus-visible:h-0.5 group-focus-visible:scale-x-100 motion-reduce:transition-none"
            />

            <span className="relative z-10 min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                {event.index} — {event.note}
              </span>
              <span className="mt-2 block font-display text-[clamp(1.5rem,4vw,2.25rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                {event.title}
              </span>
              <span className="mt-2 block text-[13px] leading-snug text-muted">{event.role}</span>
            </span>

            <span className="pointer-events-none absolute right-[68px] top-1/2 hidden h-[88px] w-[124px] -translate-y-1/2 translate-x-3 opacity-0 transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none sm:block lg:h-[100px] lg:w-[140px]">
              <Image
                src={event.image}
                alt={event.alt}
                fill
                sizes="140px"
                className="object-cover"
              />
            </span>

            <span className="relative z-10 flex shrink-0 items-center gap-3">
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5 sm:block">
                Field notes
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-[transform,border-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-ink group-hover:text-ink group-focus-visible:border-ink group-focus-visible:text-ink">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
