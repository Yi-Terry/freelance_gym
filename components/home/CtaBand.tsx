import Link from "next/link";
import styles from "./CtaBand.module.css";

export function CtaBand() {
  return (
    <section className={styles.section} aria-labelledby="cta-title">
      <div className="container">
        <div className={styles.cta}>
          <h2 id="cta-title">Your first session is on me</h2>
          <p>Book a free intro session and let’s build your plan.</p>
          <Link href="/schedule" className={`btn ${styles.button}`}>Book a class</Link>
        </div>
      </div>
    </section>
  );
}
