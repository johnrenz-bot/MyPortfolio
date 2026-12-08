export default function SectionMarker({
  index,
  label,
  title,
  description,
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="mb-10 sm:mb-12">
      <div className="mb-5 flex items-center gap-3">
        <span className="font-mono text-[10px] tracking-[0.2em] text-muted">{index}</span>
        <span className="h-px w-9 bg-line-strong" aria-hidden="true" />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          {label}
        </span>
      </div>
      <h2 className="heading-section text-[clamp(1.9rem,4.8vw,3rem)] text-ink">{title}</h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </header>
  );
}
