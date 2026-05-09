import { profile } from "@/lib/profile";
import styles from "./Logo.module.css";

export function Logo() {
  return (
    <div className={styles.logo} aria-label={`${profile.name} logo`}>
      <span className={styles.glyph} aria-hidden>
        {profile.glyph}
      </span>
      <span className={styles.initial}>{profile.initials.charAt(0)}</span>
    </div>
  );
}
