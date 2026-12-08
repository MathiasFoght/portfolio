import React from "react";
import styles from "./ScrollExit.module.css";

interface ScrollExitProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Slides its content out to the left and fades it out as the page scrolls.
 * Uses a CSS scroll-driven animation, so it runs on the compositor thread
 * and stays in sync with scrolling on mobile.
 */
export default function ScrollExit({ children, className }: ScrollExitProps) {
  return (
    <div className={className ? `${styles.exit} ${className}` : styles.exit}>
      {children}
    </div>
  );
}
