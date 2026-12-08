import { cx } from "@/lib/cx";
import styles from "./SectionHeader.module.css";

interface Props {
  eyebrow: string;
  title: string;
  titleId: string;
  lead?: string;
  center?: boolean;
  /** Use "h1" on pages where this is the main heading. */
  as?: "h1" | "h2";
}

export function SectionHeader({ eyebrow, title, titleId, lead, center, as: Heading = "h2" }: Props) {
  return (
    <header className={cx(styles.header, center && styles.center)}>
      <span className="eyebrow">{eyebrow}</span>
      <Heading id={titleId} className={styles.title}>{title}</Heading>
      {lead && <p className={styles.lead}>{lead}</p>}
    </header>
  );
}
