"use client";

import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import styles from "./TerminalInput.module.css";

type Props = {
  onSubmit: (text: string) => void;
  disabled?: boolean;
};

export type TerminalInputHandle = {
  setValue: (text: string) => void;
  focus: () => void;
};

export const TerminalInput = forwardRef<TerminalInputHandle, Props>(
  function TerminalInput({ onSubmit, disabled }, ref) {
    const [value, setValue] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(ref, () => ({
      setValue: (text: string) => {
        setValue(text);
        inputRef.current?.focus();
      },
      focus: () => inputRef.current?.focus(),
    }));

    function handleSubmit(e: React.FormEvent) {
      e.preventDefault();
      if (!value.trim() || disabled) return;
      onSubmit(value);
      setValue("");
    }

    return (
      <form className={styles.form} onSubmit={handleSubmit}>
        <span className={styles.prompt} aria-hidden>
          ›
        </span>
        <input
          ref={inputRef}
          type="text"
          className={styles.input}
          placeholder="Ask me anything..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
          autoComplete="off"
          spellCheck={false}
          aria-label="Chat with the AI assistant"
        />
      </form>
    );
  }
);
