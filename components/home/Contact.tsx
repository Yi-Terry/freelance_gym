import { SectionHeader } from "@/components/ui/SectionHeader";
import { CONTACT, SITE, TRAINER, smsHref, telHref } from "@/lib/data";
import { cx } from "@/lib/cx";
import styles from "./Contact.module.css";

const instagram = SITE.social.find((s) => s.label === "Instagram");

export function Contact() {
  return (
    <section id="contact" className="section section--alt" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeader
          center
          eyebrow="Contact"
          title="Let’s get to work"
          titleId="contact-title"
          lead={`Questions about training, classes, or booking a session? Reach out to ${TRAINER.firstName} directly. ${CONTACT.responseTime}`}
        />

        <ul className={styles.grid}>
          <li className={cx("card", styles.card)}>
            <PhoneIcon />
            <h3 className={styles.label}>Call or text</h3>
            <a className={styles.value} href={telHref(CONTACT.phone)}>{CONTACT.phone}</a>
            <div className={styles.actions}>
              <a className="btn btn--primary btn--sm" href={telHref(CONTACT.phone)}>Call</a>
              <a className="btn btn--outline btn--sm" href={smsHref(CONTACT.phone)}>Text</a>
            </div>
          </li>

          <li className={cx("card", styles.card)}>
            <MailIcon />
            <h3 className={styles.label}>Email</h3>
            <a className={styles.value} href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <div className={styles.actions}>
              <a className="btn btn--outline btn--sm" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Training inquiry")}`}>
                Send an email
              </a>
            </div>
          </li>

          {instagram && (
            <li className={cx("card", styles.card)}>
              <InstagramIcon />
              <h3 className={styles.label}>Instagram</h3>
              <a className={styles.value} href={instagram.href} target="_blank" rel="noopener noreferrer">
                @{new URL(instagram.href).pathname.replaceAll("/", "")}
              </a>
              <div className={styles.actions}>
                <a className="btn btn--outline btn--sm" href={instagram.href} target="_blank" rel="noopener noreferrer">
                  Send a DM<span className="visually-hidden"> (opens Instagram in a new tab)</span>
                </a>
              </div>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}

const iconProps = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: styles.icon,
} as const;

function PhoneIcon() {
  return (
    <svg {...iconProps}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg {...iconProps}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg {...iconProps}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}
