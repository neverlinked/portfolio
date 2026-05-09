import { profile } from "@/lib/profile";
import styles from "./Footer.module.css";

export function Footer() {
  const { email, github, linkedin, site } = profile.links;
  return (
    <footer className={`${styles.footer} mono`}>
      {site ? (
        <a href={site.href} target="_blank" rel="noopener noreferrer">
          {site.label} <span className={styles.arrow}>↗</span>
        </a>
      ) : null}
      <a href={linkedin} target="_blank" rel="noopener noreferrer">
        LinkedIn <span className={styles.arrow}>↗</span>
      </a>
      <a href={github} target="_blank" rel="noopener noreferrer">
        GitHub <span className={styles.arrow}>↗</span>
      </a>
      <a href={`mailto:${email}`}>
        Email <span className={styles.arrow}>↗</span>
      </a>
    </footer>
  );
}
