import { profile } from "@/lib/profile";
import styles from "./Hero.module.css";

type Props = {
  onOpenTerminal: () => void;
};

export function Hero({ onOpenTerminal }: Props) {
  return (
    <section className={styles.hero}>
      <h1 className={styles.name}>{profile.name}</h1>
      <p className={`${styles.headline} mono`}>{profile.headline}</p>

      <button
        type="button"
        className={`${styles.cta} mono`}
        onClick={onOpenTerminal}
      >
        <span aria-hidden className={styles.ctaPrompt}>
          {">_"}
        </span>
        Open AI Assistant
      </button>

      <a href="#info" className={styles.chevron} aria-label="Scroll down">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden
        >
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </section>
  );
}
