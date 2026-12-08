import Link from "next/link";
import { CLASSES, TRAINER } from "@/lib/data";
import styles from "./Hero.module.css";

const STATS = [
  { label: "Years coaching", value: `${TRAINER.yearsCoaching}+` },
  { label: "Weekly classes", value: String(CLASSES.length) },
  { label: "Clients coached", value: "2,400" },
];

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <span className="eyebrow">Personal training with {TRAINER.name}</span>
        <h1 id="hero-title" className={styles.title}>
          Built <span>stronger</span>
          <br />
          every day.
        </h1>
        <p className={styles.text}>
          One-on-one coaching and small-group classes built around you. Real programming, real accountability,
          and results you&apos;ll keep.
        </p>
        <div className={styles.actions}>
          <Link href="/schedule" className="btn btn--primary">Train with me</Link>
          <Link href="/about" className="btn btn--outline">About {TRAINER.firstName}</Link>
        </div>
        <dl className={styles.stats}>
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className={styles.statLabel}>{s.label}</dt>
              <dd className={styles.statValue}>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
