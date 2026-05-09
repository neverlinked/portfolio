"use client";

import { useEffect, useRef } from "react";
import type { ChatMessage } from "./useChat";
import styles from "./TerminalMessages.module.css";

type Props = {
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
};

export function TerminalMessages({ messages, isLoading, error }: Props) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading && !error) return null;

  return (
    <div className={styles.list}>
      {messages.map((m, i) => (
        <div
          key={i}
          className={m.role === "user" ? styles.user : styles.assistant}
        >
          <span className={styles.prefix} aria-hidden>
            {m.role === "user" ? ">" : "·"}
          </span>
          <span className={styles.text}>{m.content}</span>
        </div>
      ))}
      {isLoading ? (
        <div className={styles.assistant}>
          <span className={styles.prefix} aria-hidden>
            ·
          </span>
          <span className={styles.text}>
            <span className={styles.dots} aria-label="Thinking">
              <span />
              <span />
              <span />
            </span>
          </span>
        </div>
      ) : null}
      {error ? (
        <div className={styles.error}>
          <span className={styles.prefix} aria-hidden>
            !
          </span>
          <span className={styles.text}>{error}</span>
        </div>
      ) : null}
      <div ref={endRef} />
    </div>
  );
}
