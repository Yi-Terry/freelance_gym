import { SectionHeader } from "@/components/ui/SectionHeader";
import { LOCATIONS, mapsHref, telHref } from "@/lib/data";
import { cx } from "@/lib/cx";
import styles from "./Locations.module.css";

export function Locations() {
  return (
    <section id="locations" className="section" aria-labelledby="locations-title">
      <div className="container">
        <SectionHeader
          eyebrow="Locations"
          title="Find a FORGE near you"
          titleId="locations-title"
          lead="One membership, every gym. Train wherever your day takes you."
        />

        <div className="grid grid--3">
          {LOCATIONS.map((loc) => (
            <article key={loc.slug} className={cx("card", styles.card)}>
              {/* Placeholder: replace with <Image src=... alt=... /> from next/image */}
              <div
                className={styles.media}
                style={{ backgroundImage: `linear-gradient(135deg, ${loc.accent}, var(--color-bg) 70%)` }}
              >
                <h3 className={styles.name}>{loc.name}</h3>
              </div>
              <div className={styles.body}>
                <dl className={styles.meta}>
                  <div><dt>Address</dt><dd>{loc.address}</dd></div>
                  <div><dt>Hours</dt><dd>{loc.hours}</dd></div>
                  <div><dt>Phone</dt><dd><a href={telHref(loc.phone)}>{loc.phone}</a></dd></div>
                </dl>
                <a
                  className="btn btn--outline btn--sm"
                  href={mapsHref(loc.address)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions<span className="visually-hidden"> to {loc.name} (opens in new tab)</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
