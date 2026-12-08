import React from "react";
import Reveal from "@/app/components/Reveal";
import Kicker from "@/components/Kicker/Kicker";
import ScrollExit from "@/components/ScrollExit/ScrollExit";
import BlurInText from "@/components/BlurInText/BlurInText";
import AnimatedLine from "@/components/AnimatedLine/AnimatedLine";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.content}>
        <Reveal>
          <Kicker className={styles.kicker} showLine={false}>
            Welcome
          </Kicker>
        </Reveal>
        <ScrollExit>
          <h1 className={styles.title}>
            <BlurInText text="Mathias Foght" delayMs={150} staggerMs={220} />
          </h1>
        </ScrollExit>
        <Reveal delayMs={450}>
          <p className={styles.subtitle}>Engineering matters more than ever.</p>
          <AnimatedLine className={styles.line} />
        </Reveal>
      </div>
    </section>
  );
}
