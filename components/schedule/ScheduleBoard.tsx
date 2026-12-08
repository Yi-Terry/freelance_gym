"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { Tabs } from "@/components/ui/Tabs";
import {
  CLASS_TYPES,
  DAYS,
  LOCATION_NAMES,
  formatTime,
  type ClassType,
  type Day,
  type GymClass,
} from "@/lib/data";
import { cx } from "@/lib/cx";
import styles from "./ScheduleBoard.module.css";

const DAY_TABS = DAYS.map((d) => ({ value: d, label: d }));
const PANEL_ID = "schedule-panel";
const LOW_SPOTS = 3;

/**
 * Today's weekday, read only in the browser. The server snapshot ("Mon") is used
 * for prerendering, and React switches to the real day right after hydration.
 */
const noopSubscribe = () => () => {};
const getToday = (): Day => DAYS[(new Date().getDay() + 6) % 7]; // getDay(): 0 = Sunday
const useToday = () => useSyncExternalStore(noopSubscribe, getToday, (): Day => "Mon");

export function ScheduleBoard({ classes }: { classes: GymClass[] }) {
  const today = useToday();
  const [pickedDay, setPickedDay] = useState<Day | null>(null);
  const [location, setLocation] = useState("all");
  const [type, setType] = useState<ClassType | "all">("all");

  const day = pickedDay ?? today;

  const visible = classes
    .filter((c) => c.day === day)
    .filter((c) => location === "all" || c.location === location)
    .filter((c) => type === "all" || c.type === type)
    .sort((a, b) => a.time.localeCompare(b.time));

  return (
    <>
      <div className={styles.toolbar}>
        <Tabs
          label="Day of week"
          items={DAY_TABS}
          selected={day}
          onSelect={setPickedDay}
          tabId={(d) => `day-tab-${d}`}
          panelId={() => PANEL_ID}
        />

        <div className={styles.filters}>
          <label className="visually-hidden" htmlFor="filter-location">Location</label>
          <select id="filter-location" className={styles.select} value={location} onChange={(e) => setLocation(e.target.value)}>
            <option value="all">All locations</option>
            {LOCATION_NAMES.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>

          <label className="visually-hidden" htmlFor="filter-type">Class type</label>
          <select
            id="filter-type"
            className={styles.select}
            value={type}
            onChange={(e) => setType(e.target.value as ClassType | "all")}
          >
            <option value="all">All classes</option>
            {Object.entries(CLASS_TYPES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>
      </div>

      <div role="tabpanel" id={PANEL_ID} aria-labelledby={`day-tab-${day}`} tabIndex={0} className={styles.panel}>
        {visible.length === 0 ? (
          <p className={styles.empty}>No classes match these filters. Try another day or location.</p>
        ) : (
          <ul className={styles.list}>
            {visible.map((c) => (
              <li key={c.id} className={styles.row}>
                <div className={styles.time}>
                  {formatTime(c.time)}
                  <small>{c.durationMin} min</small>
                </div>
                <div>
                  <div className={styles.name}>{c.name}</div>
                  <div className={styles.meta}>
                    {c.coach} · {c.location} ·{" "}
                    <span className={cx(c.spotsLeft <= LOW_SPOTS && styles.low)}>
                      {c.spotsLeft} spot{c.spotsLeft === 1 ? "" : "s"} left
                    </span>
                  </div>
                </div>
                <span className={cx(styles.tag, styles[c.type])}>{CLASS_TYPES[c.type]}</span>
                {/* TODO: replace with a booking action once auth + booking API exist */}
                <Link href="/login" className="btn btn--primary btn--sm">
                  Book<span className="visually-hidden"> {c.name} at {formatTime(c.time)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
