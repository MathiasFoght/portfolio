"use client";

import React, { useRef } from "react";
import { useIntersectionObserver } from "@/lib/hooks/useIntersectionObserver";
import styles from "./AnimatedLine.module.css";

interface AnimatedLineProps {
  className?: string;
}

export default function AnimatedLine({ className }: AnimatedLineProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isVisible = useIntersectionObserver(
    ref as React.RefObject<HTMLElement>,
  );

  return (
    <span
      ref={ref}
      className={className ? `${styles.line} ${className}` : styles.line}
      data-visible={isVisible}
      aria-hidden="true"
    />
  );
}
