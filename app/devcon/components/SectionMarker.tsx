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
    <header className={styles.sectionMarker}>
      <div className={styles.sectionMarkerRail}>
        <span className={styles.sectionNumber}>{index}</span>
        <span className={styles.sectionRule} aria-hidden="true" />
        <span className={styles.sectionLabel}>{label}</span>
      </div>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {description ? <p className={styles.sectionDescription}>{description}</p> : null}
    </header>
  );
}
