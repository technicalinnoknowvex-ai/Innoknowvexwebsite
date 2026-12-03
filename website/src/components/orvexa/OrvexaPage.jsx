"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "../layout/Footer/Footer";
import Header from "../layout/Header/Header";
import orbitImage from "../../assets/images/orvexa/orbit-transparent.webp";
import OrvexaRobotGesture from "./OrvexaRobotGesture";
import styles from "../../pages/Orvexa/Orvexa.module.css";

export default function OrvexaPage() {
  return (
    <>
      <Header activeItem="ORVEXA" />
      <main className={styles.page}>
        <section className={styles.comingSoon} aria-labelledby="orvexa-title">
          <div className={styles.glow} aria-hidden="true" />
          <div className={styles.content}>
            <p className={styles.eyebrow}>Introducing</p>
            <div className={styles.brand}>
              <Image
                alt=""
                className={styles.orbit}
                height={475}
                src={orbitImage}
                unoptimized
                width={640}
              />
              <h1 id="orvexa-title">
                <span aria-hidden="true">RVEXA</span>
                <span className={styles.visuallyHidden}>ORVEXA</span>
              </h1>
            </div>
            <p className={styles.tagline}>AI that works with you</p>
            <h2>Something exciting is on its way.</h2>
            <p className={styles.description}>
              ORVEXA is being built to help you learn smarter, plan your career,
              and make more of every opportunity. Stay tuned.
            </p>
            <span className={styles.comingSoonLabel}>Coming soon</span>
            <Link className={styles.homeLink} href="/">
              <span aria-hidden="true">←</span> Back to home
            </Link>
          </div>
          <div className={styles.robotFrame}>
            <OrvexaRobotGesture
              priority
              sizes="(max-width: 760px) 78vw, 38vw"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
