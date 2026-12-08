"use client";

import { useRef, type KeyboardEvent } from "react";
import { cx } from "@/lib/cx";
import styles from "./Tabs.module.css";

export interface TabItem<T extends string> {
  value: T;
  label: string;
}

interface TabsProps<T extends string> {
  label: string;
  items: readonly TabItem<T>[];
  selected: T;
  onSelect: (value: T) => void;
  /** Builds the DOM id of each tab button. */
  tabId: (value: T) => string;
  /** Builds the DOM id of the panel each tab controls. */
  panelId: (value: T) => string;
  className?: string;
}

/**
 * WAI-ARIA tablist with roving tabindex and arrow / Home / End keys.
 * The caller renders the matching role="tabpanel" element(s).
 */
export function Tabs<T extends string>({ label, items, selected, onSelect, tabId, panelId, className }: TabsProps<T>) {
  const refs = useRef(new Map<T, HTMLButtonElement>());

  const onKeyDown = (e: KeyboardEvent) => {
    const i = items.findIndex((t) => t.value === selected);
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: items.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const value = items[(next + items.length) % items.length].value;
    onSelect(value);
    refs.current.get(value)?.focus();
  };

  return (
    <div role="tablist" aria-label={label} className={cx(styles.tabs, className)} onKeyDown={onKeyDown}>
      {items.map(({ value, label: text }) => {
        const active = value === selected;
        return (
          <button
            key={value}
            ref={(el) => {
              if (el) refs.current.set(value, el);
              else refs.current.delete(value);
            }}
            type="button"
            role="tab"
            id={tabId(value)}
            aria-controls={panelId(value)}
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            className={styles.tab}
            onClick={() => onSelect(value)}
          >
            {text}
          </button>
        );
      })}
    </div>
  );
}
