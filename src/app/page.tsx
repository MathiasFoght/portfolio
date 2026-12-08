import React from "react";
import HeroSection from "@/app/sections/hero/HeroSection";
import AboutSection from "@/app/sections/about/AboutSection";
import ContactSection from "@/app/sections/contact/ContactSection";
import styles from "./page.module.css";

export default function Initialize() {
  return (
    <div className={styles.main}>
      <HeroSection />
      <AboutSection />
      <div className={styles.fullBleed}>
        <ContactSection />
      </div>
    </div>
  );
}
