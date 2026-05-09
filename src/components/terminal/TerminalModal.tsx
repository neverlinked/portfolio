"use client";

import { useEffect, useRef } from "react";
import { profile } from "@/lib/profile";
import { TerminalBanner } from "./TerminalBanner";
import { TerminalMessages } from "./TerminalMessages";
import { TerminalInput, type TerminalInputHandle } from "./TerminalInput";
import { useChat } from "./useChat";
import styles from "./TerminalModal.module.css";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function TerminalModal({ open, onClose }: Props) {
  const { messages, isLoading, error, send } = useChat();
  const inputHandleRef = useRef<TerminalInputHandle>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    inputHandleRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  function handleSuggestion(text: string) {
    inputHandleRef.current?.setValue(text);
  }

  function handleBackdrop(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div
      className={`${styles.backdrop} terminal-scope`}
      onMouseDown={handleBackdrop}
      role="dialog"
      aria-modal="true"
      aria-label="AI Assistant terminal"
    >
      <div ref={dialogRef} className={styles.window}>
        <div className={styles.titleBar}>
          <div className={styles.dots} aria-hidden>
            <span className={styles.red} />
            <span className={styles.yellow} />
            <span className={styles.green} />
          </div>
          <div className={`${styles.title} mono`}>
            {profile.initials.toLowerCase()}@portfolio ~ ai-assistant
          </div>
          <div className={styles.dotsSpacer} />
        </div>

        <div className={styles.body}>
          <div className={styles.panel}>
            <div className={`${styles.panelLabel} mono`}>
              {profile.terminal.title}
            </div>
            <div className={styles.scroll}>
              <TerminalBanner onPick={handleSuggestion} />
              <TerminalMessages
                messages={messages}
                isLoading={isLoading}
                error={error}
              />
            </div>
            <TerminalInput
              ref={inputHandleRef}
              onSubmit={send}
              disabled={isLoading}
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        className={styles.closeChevron}
        onClick={onClose}
        aria-label="Close terminal"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M6 15l6-6 6 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
