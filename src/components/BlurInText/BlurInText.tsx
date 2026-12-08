"use client";

import React, { useRef } from "react";
import { useIntersectionObserver } from "@/lib/hooks/useIntersectionObserver";
import styles from "./BlurInText.module.css";

interface BlurInTextProps {
  text: string;
  /** Delay before the first word starts, in ms. */
  delayMs?: number;
  /** Delay between each word, in ms. */
  staggerMs?: number;
}

/**
 * Reveals text word by word: each word fades in from a slight blur and
 * offset when the text scrolls into view.
 */
export default function BlurInText({
  text,
  delayMs = 0,
  staggerMs = 120,
}: BlurInTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isVisible = useIntersectionObserver(
    ref as React.RefObject<HTMLElement>,
  );
  const words = text.split(" ");

  return (
    <span ref={ref} className={styles.root} data-visible={isVisible}>
      <span className={styles.srOnly}>{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <React.Fragment key={`${word}-${index}`}>
            <span
              className={styles.word}
              style={
                {
                  "--word-delay": `${delayMs + index * staggerMs}ms`,
                } as React.CSSProperties
              }
            >
              {word}
            </span>
            {index < words.length - 1 && " "}
          </React.Fragment>
        ))}
      </span>
    </span>
  );
}
