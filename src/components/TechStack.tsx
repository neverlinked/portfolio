import { profile } from "@/lib/profile";
import styles from "./TechStack.module.css";

export function TechStack() {
  return (
    <section className={styles.section}>
      <h2 className={`${styles.heading} mono`}>Technical Stack</h2>
      <dl className={styles.list}>
        {profile.tech.map((row) => (
          <div key={row.category} className={styles.row}>
            <dt className={styles.category}>{row.category}</dt>
            <dd className={`${styles.items} mono`}>
              {row.items.join("  ·  ")}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
