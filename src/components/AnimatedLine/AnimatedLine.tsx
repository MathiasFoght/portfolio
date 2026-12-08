"use client";

import React, { useRef } from "react";
import { useIntersectionObserver } from "@/lib/hooks/useIntersectionObserver";
import styles from "./AnimatedLine.module.css";

interface AnimatedLineProps {
  className?: string;
  delayMs?: number;
}

export default function AnimatedLine({
  className,
  delayMs,
}: AnimatedLineProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isVisible = useIntersectionObserver(
    ref as React.RefObject<HTMLElement>,
  );

  return (
    <span
      ref={ref}
      className={className ? `${styles.line} ${className}` : styles.line}
      data-visible={isVisible}
      style={
        delayMs === undefined
          ? undefined
          : ({ "--line-delay": `${delayMs}ms` } as React.CSSProperties)
      }
      aria-hidden="true"
    />
  );
}
