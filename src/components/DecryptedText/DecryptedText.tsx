"use client";

import {
  type ComponentPropsWithoutRef,
  useEffect,
  useRef,
  useState,
} from "react";

const CHARACTERS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+";

const styles = {
  wrapper: {
    display: "inline-block",
    whiteSpace: "pre-wrap",
  },
  srOnly: {
    position: "absolute" as const,
    width: "1px",
    height: "1px",
    padding: 0,
    margin: "-1px",
    overflow: "hidden",
    clip: "rect(0,0,0,0)",
    border: 0,
  },
};

interface DecryptedTextProps extends ComponentPropsWithoutRef<"span"> {
  text: string;
  speed?: number;
  revealDirection?: "start" | "end" | "center";
}

function getNextIndex(
  revealedIndices: Set<number>,
  textLength: number,
  direction: NonNullable<DecryptedTextProps["revealDirection"]>,
) {
  if (direction === "start") return revealedIndices.size;
  if (direction === "end") return textLength - 1 - revealedIndices.size;

  const middle = Math.floor(textLength / 2);
  const offset = Math.floor(revealedIndices.size / 2);
  const nextIndex =
    revealedIndices.size % 2 === 0 ? middle + offset : middle - offset - 1;

  if (
    nextIndex >= 0 &&
    nextIndex < textLength &&
    !revealedIndices.has(nextIndex)
  ) {
    return nextIndex;
  }

  return Array.from({ length: textLength }, (_, index) => index).find(
    (index) => !revealedIndices.has(index),
  );
}

function scrambleText(text: string, revealedIndices: Set<number>) {
  return text
    .split("")
    .map((character, index) => {
      if (character === " " || revealedIndices.has(index)) return character;
      return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
    })
    .join("");
}

export default function DecryptedText({
  text,
  speed = 200,
  revealDirection = "start",
  style,
  ...props
}: DecryptedTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    let interval: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();
        const revealedIndices = new Set<number>();

        interval = setInterval(() => {
          const nextIndex = getNextIndex(
            revealedIndices,
            text.length,
            revealDirection,
          );

          if (nextIndex === undefined) {
            clearInterval(interval);
            setDisplayText(text);
            return;
          }

          revealedIndices.add(nextIndex);
          setDisplayText(scrambleText(text, revealedIndices));
        }, speed);
      },
      { threshold: 0.1 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (interval) clearInterval(interval);
    };
  }, [revealDirection, speed, text]);

  return (
    <span ref={containerRef} style={{ ...styles.wrapper, ...style }} {...props}>
      <span style={styles.srOnly}>{text}</span>
      <span aria-hidden="true">{displayText}</span>
    </span>
  );
}
