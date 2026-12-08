import { OWNER } from "@/lib/data";
import styles from "./AboutOwner.module.css";

export function AboutOwner() {
  return (
    <section id="about" className="section section--alt" aria-labelledby="about-title">
      <div className={`container ${styles.about}`}>
        {/* Placeholder: replace with <Image src="/owner.jpg" alt={`Portrait of ${OWNER.name}`} ... /> */}
        <div className={styles.photo} role="img" aria-label={`Photo of ${OWNER.name} (placeholder)`}>
          <span aria-hidden="true">Owner photo</span>
        </div>

        <div>
          <span className="eyebrow">Meet the owner</span>
          <h2 id="about-title" className={styles.name}>{OWNER.name}</h2>
          <p className={styles.role}>{OWNER.title}</p>
          <p>{OWNER.bio}</p>
          <blockquote className={styles.quote}>“{OWNER.quote}”</blockquote>
          <ul className={styles.creds} aria-label="Certifications">
            {OWNER.credentials.map((c) => <li key={c} className={styles.chip}>{c}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
