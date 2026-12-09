import React from "react";
import Reveal from "@/app/components/Reveal";
import ScrollExit from "@/components/ScrollExit/ScrollExit";
import BlurInText from "@/components/BlurInText/BlurInText";
import AnimatedLine from "@/components/AnimatedLine/AnimatedLine";
import styles from "./HeroSection.module.css";

type Square = { edge: "top" | "bottom"; col: number; row: number };

/*
 * Squares sit on a checkerboard grid. `col` counts cells from the right edge;
 * `row` counts cells from the top or bottom edge.
 */

/** Desktop: five squares in the bottom-right corner. */
const DESKTOP_SQUARES: Square[] = [
  { edge: "bottom", col: 1, row: 2 },
  { edge: "bottom", col: 0, row: 1 },
  { edge: "bottom", col: 2, row: 1 },
  { edge: "bottom", col: 1, row: 0 },
  { edge: "bottom", col: 3, row: 0 },
];

/** Mobile: squares at both the top and the bottom of the screen. */
const MOBILE_SQUARES: Square[] = [
  { edge: "top", col: 0, row: 0 },
  { edge: "top", col: 1, row: 1 },
  { edge: "bottom", col: 1, row: 2 },
  { edge: "bottom", col: 0, row: 1 },
  { edge: "bottom", col: 2, row: 1 },
  { edge: "bottom", col: 1, row: 0 },
  { edge: "bottom", col: 3, row: 0 },
];

function renderSquares(squares: Square[], className: string) {
  return squares.map((square, index) => (
    <span
      key={`${square.edge}-${square.col}-${square.row}`}
      className={className}
      data-edge={square.edge}
      style={
        {
          "--col": square.col,
          "--row": square.row,
          animationDelay: `${200 + index * 120}ms`,
        } as React.CSSProperties
      }
    />
  ));
}

export default function HeroSection() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.squares} aria-hidden="true">
        {renderSquares(
          DESKTOP_SQUARES,
          `${styles.square} ${styles.squareDesktop}`,
        )}
        {renderSquares(
          MOBILE_SQUARES,
          `${styles.square} ${styles.squareMobile}`,
        )}
      </div>

      <div className={styles.content}>
        <Reveal className={styles.kicker}>
          <p>Welcome</p>
        </Reveal>
        <AnimatedLine className={styles.line} delayMs={300} />
        <p className={styles.headline}>
          <BlurInText
            text="Engineering matters more than ever."
            delayMs={600}
            staggerMs={120}
          />
        </p>
        <ScrollExit className={styles.nameWrap}>
          <h1 className={styles.name}>
            <BlurInText text="Mathias Foght" delayMs={1100} staggerMs={220} />
          </h1>
        </ScrollExit>
      </div>
    </section>
  );
}
