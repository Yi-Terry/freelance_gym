import Link from "next/link";
import { SITE } from "@/lib/data";
import styles from "./Logo.module.css";

export function Logo() {
  return (
    <Link href="/" className={styles.logo} aria-label={`${SITE.name} home`}>
      <span className={styles.mark} aria-hidden="true">F</span>
      {SITE.shortName}
    </Link>
  );
}
