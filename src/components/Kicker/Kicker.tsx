import React from "react";
import AnimatedLine from "@/components/AnimatedLine/AnimatedLine";
import styles from "./Kicker.module.css";

interface KickerProps {
  children: React.ReactNode;
  className?: string;
  showLine?: boolean;
}

export default function Kicker({
  children,
  className,
  showLine = true,
}: KickerProps) {
  return (
    <p className={className ? `${styles.kicker} ${className}` : styles.kicker}>
      {showLine && <AnimatedLine />}
      <span>{children}</span>
    </p>
  );
}
