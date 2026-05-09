import { profile } from "@/lib/profile";
import styles from "./Bio.module.css";

export function Bio() {
  return (
    <div className={styles.bio}>
      <p>
        <strong className={styles.lead}>{profile.bioLead}</strong>{" "}
        {profile.bioRest}
      </p>
    </div>
  );
}
