import { profile } from "@/lib/profile";
import styles from "./StatsGrid.module.css";

export function StatsGrid() {
  return (
    <div className={styles.grid} role="list">
      {profile.stats.map((stat, i) => (
        <div key={i} className={styles.cell} role="listitem">
          <div className={styles.value}>{stat.value}</div>
          <div className={`${styles.label} mono`}>{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
