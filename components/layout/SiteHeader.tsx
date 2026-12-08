"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { CartButton } from "@/components/cart/CartButton";
import { cx } from "@/lib/cx";
import { Logo } from "./Logo";
import { NAV_LINKS } from "./nav-links";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const navId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={cx("container", styles.inner)}>
        <Logo />

        <nav id={navId} className={cx(styles.nav, open && styles.navOpen)} aria-label="Primary">
          <ul className={styles.list}>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={styles.link}
                  aria-current={href === pathname ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <CartButton />
          <Link href="/login?tab=signup" className={cx("btn btn--primary btn--sm", styles.join)}>
            Join now
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-controls={navId}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={styles.toggleBar} />
          </button>
        </div>
      </div>
    </header>
  );
}
