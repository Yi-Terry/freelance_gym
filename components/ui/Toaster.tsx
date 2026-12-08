"use client";

import { useToast } from "@/lib/toast-store";
import { cx } from "@/lib/cx";
import styles from "./Toaster.module.css";

/** Renders the global toast. Mounted once in the root layout. */
export function Toaster() {
  const toast = useToast();
  return (
    <div role="status" aria-live="polite" className={cx(styles.toast, toast && styles.visible)}>
      {toast?.message}
    </div>
  );
}
