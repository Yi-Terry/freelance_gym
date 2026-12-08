import Link from "next/link";
import { TrainerPortrait } from "@/components/ui/TrainerPortrait";
import { TRAINER } from "@/lib/data";
import styles from "./MeetTrainer.module.css";

export function MeetTrainer() {
  return (
    <section id="about" className="section section--alt" aria-labelledby="about-title">
      <div className={`container ${styles.layout}`}>
        <TrainerPortrait className={styles.photo} />

        <div>
          <span className="eyebrow">Meet your trainer</span>
          <h2 id="about-title" className={styles.name}>{TRAINER.name}</h2>
          <p className={styles.role}>{TRAINER.role}</p>
          <p>{TRAINER.intro}</p>
          <blockquote className={styles.quote}>“{TRAINER.quote}”</blockquote>
          <ul className={styles.chips} aria-label="Specialties">
            {TRAINER.specialties.map((s) => <li key={s} className={styles.chip}>{s}</li>)}
          </ul>
          <div className={styles.actions}>
            <Link href="/about" className="btn btn--primary btn--sm">Read my story</Link>
            <Link href="/schedule" className="btn btn--outline btn--sm">Train with me</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
