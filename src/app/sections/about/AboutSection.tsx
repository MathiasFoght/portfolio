import React from "react";
import Reveal from "@/app/components/Reveal";
import Kicker from "@/components/Kicker/Kicker";
import styles from "./AboutSection.module.css";

const STATEMENTS = [
  { label: "Train", value: "Software Engineering" },
  { label: "Val", value: "Shipped software" },
  { label: "Test", value: "Real-world problems" },
];

export default function AboutSection() {
  return (
    <section id="about" className={styles.section}>
      <Reveal>
        <Kicker className={styles.kicker}>About</Kicker>
        <h2 className={styles.sectionTitle}>Who I am</h2>
      </Reveal>
      <Reveal delayMs={80}>
        <p className={styles.lead}>
          I’m 28, based in Aarhus, with a Software Engineering degree from
          Aarhus University. I work AI-native, with agents in my workflow every
          day. But generating code isn’t the same as building software. I
          believe deep technical knowledge always holds its value.
        </p>
      </Reveal>
      <Reveal delayMs={120}>
        <dl className={styles.statements}>
          {STATEMENTS.map((item) => (
            <div key={item.label} className={styles.statement}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
      <div className={styles.aboutGrid}>
        <Reveal delayMs={120}>
          <div className={styles.aboutCard}>
            <p className={styles.cardLabel}>Now</p>
            <h3>AI Engineer Consultant</h3>
            <p>
              I work as an AI Engineer Consultant across a range of client
              cases. The biggest lesson so far: curiosity is my most valuable
              tool, because every client brings a new domain to understand.
            </p>
          </div>
        </Reveal>
        <Reveal delayMs={200}>
          <div className={styles.aboutCard}>
            <p className={styles.cardLabel}>Approach</p>
            <h3>How I work</h3>
            <p>
              I enjoy breaking down complex problems and iterating until the
              solution clicks. I focus on writing clear, maintainable code and
              constantly look for ways to optimize and improve.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
