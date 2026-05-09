"use client";

import { profile } from "@/lib/profile";
import styles from "./TerminalBanner.module.css";

const ASCII = `
   ##  ##
   ##  ##
   ##\\\\##
   ## \\##
   ##  ##
`;

type Props = {
  onPick: (text: string) => void;
};

export function TerminalBanner({ onPick }: Props) {
  return (
    <div className={styles.banner}>
      <div className={styles.left}>
        <div className={styles.welcome}>Welcome!</div>
        <pre className={styles.ascii} aria-hidden>
          {ASCII}
        </pre>
        <div className={styles.meta}>
          <div>{profile.name}</div>
        </div>
      </div>

      <div className={styles.right}>
        <h2 className={styles.heading}>Getting started</h2>
        <p className={styles.intro}>{profile.terminal.welcomeLine}</p>
        <p className={styles.helpHint}>
          Type <span className={styles.kbd}>/help</span> for commands.
        </p>

        <h3 className={styles.subheading}>Suggested prompts</h3>
        <ul className={styles.suggestions}>
          {profile.terminal.suggestions.map((s) => (
            <li key={s}>
              <button
                type="button"
                className={styles.suggestionBtn}
                onClick={() => onPick(s)}
              >
                <span className={styles.arrow}>→</span> {s}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
