import Link from "next/link";
import styles from "./CtaBand.module.css";

export function CtaBand() {
  return (
    <section className={styles.section} aria-labelledby="cta-title">
      <div className="container">
        <div className={styles.cta}>
          <h2 id="cta-title">Your first class is on us</h2>
          <p>Book a free intro session and meet your coach.</p>
          <Link href="/schedule" className={`btn ${styles.button}`}>Book a class</Link>
        </div>
      </div>
    </section>
  );
}
