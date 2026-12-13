import styles from "../devcon.module.css";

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
    <header className={`reveal-left ${styles.sectionMarker}`}>
      <div className={styles.markerRail}>
        <span className={styles.markerIndex}>{index}</span>
        <span className={styles.markerLine} aria-hidden="true" />
        <span className={styles.markerLabel}>{label}</span>
      </div>
      <h2 className={styles.markerTitle}>{title}</h2>
      {description ? <p className={styles.markerDescription}>{description}</p> : null}
    </header>
  );
}
