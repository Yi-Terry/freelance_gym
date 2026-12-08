import Link from "next/link";
import { SITE } from "@/lib/data";
import { Logo } from "./Logo";
import styles from "./SiteFooter.module.css";

const COLUMNS = [
  {
    title: "Gym",
    links: [
      { href: "/schedule", label: "Schedule" },
      { href: "/#plans", label: "Membership" },
      { href: "/#locations", label: "Locations" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/#about", label: "About" },
      { href: "/#merch", label: "Shop" },
      { href: "/login", label: "Account" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Logo />
            <p>{SITE.tagline}</p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className={styles.heading}>{col.title}</h2>
              <ul className={styles.list}>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className={styles.heading}>Follow</h2>
            <ul className={styles.list}>
              {SITE.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className={styles.bottom}>© {SITE.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
