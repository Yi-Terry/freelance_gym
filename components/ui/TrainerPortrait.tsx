import Image from "next/image";
import { TRAINER } from "@/lib/data";
import { cx } from "@/lib/cx";
import styles from "./TrainerPortrait.module.css";

interface Props {
  className?: string;
  /** Set when the portrait is visible on page load (it is the LCP image). */
  preload?: boolean;
}

export function TrainerPortrait({ className, preload }: Props) {
  return (
    <div className={cx(styles.portrait, className)}>
      <Image
        src={TRAINER.photo}
        alt={`${TRAINER.name}, ${TRAINER.role.toLowerCase()}`}
        placeholder="blur"
        sizes="300px"
        preload={preload}
        className={styles.image}
      />
    </div>
  );
}
