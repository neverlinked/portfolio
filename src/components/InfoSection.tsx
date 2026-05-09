import { Bio } from "./Bio";
import { StatsGrid } from "./StatsGrid";
import { TechStack } from "./TechStack";
import styles from "./InfoSection.module.css";

export function InfoSection() {
  return (
    <section id="info" className={styles.info}>
      <div className={styles.divider} aria-hidden />
      <Bio />
      <StatsGrid />
      <TechStack />
    </section>
  );
}
