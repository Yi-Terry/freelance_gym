import Link from "next/link";
import styles from "./Hero.module.css";

const STATS = [
  { label: "Locations", value: "3" },
  { label: "Weekly classes", value: "80+" },
  { label: "Members", value: "2,400" },
];

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <span className="eyebrow">Strength · Conditioning · Community</span>
        <h1 id="hero-title" className={styles.title}>
          Built <span>stronger</span>
          <br />
          every day.
        </h1>
        <p className={styles.text}>
          Coached classes, open gym, and a community that shows up. No contracts you&apos;ll regret — just results
          you&apos;ll keep.
        </p>
        <div className={styles.actions}>
          <Link href="/#plans" className="btn btn--primary">See membership plans</Link>
          <Link href="/schedule" className="btn btn--outline">View class schedule</Link>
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
