import type { ReactNode } from "react";
import styles from "./AuthPanel.module.css";

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  /** Receives the aria props to spread onto the control. */
  children: (aria: { "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode;
}

/** Label + control + hint + error, with the accessibility wiring done once. */
export function Field({ id, label, error, hint, children }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      {children({ "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {hint && <small id={hintId} className="text-muted">{hint}</small>}
      {error && <span id={errorId} className={styles.error}>{error}</span>}
    </div>
  );
}
