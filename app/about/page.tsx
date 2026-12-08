import type { Metadata } from "next";
import Link from "next/link";
import { TrainerPortrait } from "@/components/ui/TrainerPortrait";
import { CLASS_TYPES, TRAINER, formatTime, weeklyClasses } from "@/lib/data";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: `About ${TRAINER.name}`,
  description: `${TRAINER.name} — ${TRAINER.role}. ${TRAINER.yearsCoaching}+ years coaching strength, conditioning and mobility.`,
};

export default function AboutPage() {
  const classes = weeklyClasses();

  return (
    <section className="section" style={{ paddingTop: "var(--space-16)" }} aria-labelledby="about-title">
      <div className={`container ${styles.layout}`}>
        <aside className={styles.sidebar}>
          <TrainerPortrait preload />
          <dl className={styles.facts}>
            <div><dt>Experience</dt><dd>{TRAINER.yearsCoaching}+ years coaching</dd></div>
            <div><dt>Certifications</dt><dd>{TRAINER.certifications.join(" · ")}</dd></div>
          </dl>
          {/* TODO: link to a real booking / contact flow for 1:1 sessions */}
          <Link href="/login?tab=signup" className="btn btn--primary btn--block">Book a session</Link>
        </aside>

        <div>
          <span className="eyebrow">About</span>
          <h1 id="about-title" className={styles.name}>{TRAINER.name}</h1>
          <p className={styles.role}>{TRAINER.role}</p>

          <ul className={styles.chips} aria-label="Specialties">
            {TRAINER.specialties.map((s) => <li key={s} className={styles.chip}>{s}</li>)}
          </ul>

          <div className={styles.bio}>
            {TRAINER.bio.map((para) => <p key={para}>{para}</p>)}
          </div>

          <blockquote className={styles.quote}>“{TRAINER.quote}”</blockquote>

          <h2 className={styles.subheading}>Weekly classes</h2>
          <ul className={styles.classes}>
            {classes.map((c) => (
              <li key={c.id}>
                <span className={styles.when}>{c.day} {formatTime(c.time)}</span>
                <span>{c.name}</span>
                <span className="text-muted">{CLASS_TYPES[c.type]}</span>
              </li>
            ))}
          </ul>
          <Link href="/schedule" className="btn btn--outline btn--sm">See the full schedule</Link>
        </div>
      </div>
    </section>
  );
}
