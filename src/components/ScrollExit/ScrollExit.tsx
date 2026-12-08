"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

interface ScrollExitProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Slides its content out to the left and fades it out as it scrolls
 * from the middle of the viewport up past the top.
 */
export default function ScrollExit({ children, className }: ScrollExitProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["center center", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduceMotion ? undefined : { x, opacity }}
    >
      {children}
    </motion.div>
  );
}
