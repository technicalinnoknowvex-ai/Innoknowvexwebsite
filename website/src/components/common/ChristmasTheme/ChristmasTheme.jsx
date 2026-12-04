"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import styles from "./ChristmasTheme.module.css";

const SNOWFLAKES = [
  { id: 1, left: "2%", size: 22, duration: "10.5s", delay: "-2s", drift: "24px", depth: "near", glyph: "❄" },
  { id: 2, left: "5%", size: 13, duration: "13.5s", delay: "-6s", drift: "-18px", depth: "far", glyph: "dot" },
  { id: 3, left: "9%", size: 24, duration: "11.5s", delay: "-9s", drift: "28px", depth: "near", glyph: "❅" },
  { id: 4, left: "13%", size: 15, duration: "9.8s", delay: "-1s", drift: "-20px", depth: "mid", glyph: "dot" },
  { id: 5, left: "17%", size: 18, duration: "14.5s", delay: "-11s", drift: "22px", depth: "mid", glyph: "❆" },
  { id: 6, left: "21%", size: 12, duration: "12.8s", delay: "-4s", drift: "-24px", depth: "far", glyph: "dot" },
  { id: 7, left: "25%", size: 25, duration: "15.2s", delay: "-8s", drift: "30px", depth: "near", glyph: "❅" },
  { id: 8, left: "29%", size: 14, duration: "11.2s", delay: "-3s", drift: "-16px", depth: "mid", glyph: "dot" },
  { id: 9, left: "34%", size: 20, duration: "13s", delay: "-10s", drift: "22px", depth: "mid", glyph: "❄" },
  { id: 10, left: "38%", size: 11, duration: "10.2s", delay: "-5s", drift: "-18px", depth: "far", glyph: "dot" },
  { id: 11, left: "42%", size: 23, duration: "14s", delay: "-7s", drift: "26px", depth: "near", glyph: "❆" },
  { id: 12, left: "46%", size: 16, duration: "11.6s", delay: "-12s", drift: "-22px", depth: "mid", glyph: "dot" },
  { id: 13, left: "50%", size: 19, duration: "15s", delay: "-2.5s", drift: "20px", depth: "mid", glyph: "❅" },
  { id: 14, left: "54%", size: 12, duration: "10.8s", delay: "-6.5s", drift: "-18px", depth: "far", glyph: "dot" },
  { id: 15, left: "58%", size: 25, duration: "13.2s", delay: "-9.5s", drift: "26px", depth: "near", glyph: "❄" },
  { id: 16, left: "62%", size: 15, duration: "12s", delay: "-4.5s", drift: "-22px", depth: "mid", glyph: "dot" },
  { id: 17, left: "66%", size: 21, duration: "14.2s", delay: "-8.5s", drift: "18px", depth: "near", glyph: "❅" },
  { id: 18, left: "70%", size: 13, duration: "11.8s", delay: "-1.5s", drift: "-16px", depth: "far", glyph: "dot" },
  { id: 19, left: "74%", size: 22, duration: "12.5s", delay: "-5.2s", drift: "24px", depth: "near", glyph: "❆" },
  { id: 20, left: "78%", size: 14, duration: "10.6s", delay: "-9.1s", drift: "-20px", depth: "mid", glyph: "dot" },
  { id: 21, left: "82%", size: 19, duration: "14.8s", delay: "-3.4s", drift: "22px", depth: "mid", glyph: "❄" },
  { id: 22, left: "86%", size: 16, duration: "12.4s", delay: "-7.6s", drift: "-24px", depth: "mid", glyph: "dot" },
  { id: 23, left: "90%", size: 24, duration: "13.6s", delay: "-10.4s", drift: "20px", depth: "near", glyph: "❅" },
  { id: 24, left: "94%", size: 13, duration: "11.4s", delay: "-2.8s", drift: "-18px", depth: "far", glyph: "dot" },
  { id: 25, left: "97%", size: 18, duration: "14.4s", delay: "-6.2s", drift: "-22px", depth: "mid", glyph: "✦" },
  { id: 26, left: "31%", size: 26, duration: "16s", delay: "-13s", drift: "32px", depth: "near", glyph: "dot" },
  { id: 27, left: "64%", size: 24, duration: "15.6s", delay: "-11.5s", drift: "-28px", depth: "near", glyph: "dot" },
  { id: 28, left: "84%", size: 22, duration: "14.9s", delay: "-4.8s", drift: "26px", depth: "near", glyph: "dot" },
];

const LIGHT_BULBS = [
  "gold", "red", "emerald", "cyan", "gold", "red",
  "emerald", "cyan", "gold", "red", "emerald", "cyan",
  "gold", "red", "emerald", "cyan", "gold", "red",
  "emerald", "cyan", "gold", "red", "emerald", "cyan",
];

function SantaClausIllustration() {
  return (
    <svg
      className={styles.santaSvg}
      viewBox="0 0 128 110"
      aria-hidden="true"
    >
      {/* Warm golden aura behind Santa */}
      <circle cx="64" cy="54" r="46" fill="url(#santaAura)" />
      <defs>
        <radialGradient id="santaAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe27a" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffe27a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Red Santa coat shoulders */}
      <path d="M26 102c3-22 18-32 38-32s35 10 38 32H26Z" fill="#d72638" />
      <path d="M56 70h16v32H56z" fill="#fff7ec" />
      <rect x="30" y="92" width="68" height="7" rx="3.5" fill="#182230" />
      <rect x="57" y="90" width="14" height="11" rx="2.5" fill="#f7c844" stroke="#9f7014" strokeWidth="1.5" />

      {/* Head & rosy cheeks */}
      <circle cx="64" cy="48" r="21" fill="#ffd4b8" />
      <circle cx="54" cy="51" r="3.6" fill="#ff8f8f" opacity="0.65" />
      <circle cx="74" cy="51" r="3.6" fill="#ff8f8f" opacity="0.65" />

      {/* Fluffy beard & mustache */}
      <path
        d="M42 50c0 16 10 30 22 30s22-14 22-30c-5 5-13 7-22 7s-17-2-22-7Z"
        fill="#ffffff"
      />
      <path d="M51 54c4-3 9-2 13 1 4-3 9-4 13-1-2 5-8 6-13 3-5 3-11 2-13-3Z" fill="#f3f6fb" />
      <circle cx="64" cy="50" r="3.4" fill="#ff7474" />

      {/* Twinkling eyes & eyebrows */}
      <circle cx="56" cy="44" r="2.3" fill="#172438" />
      <circle cx="72" cy="44" r="2.3" fill="#172438" />
      <circle cx="55.2" cy="43.2" r="0.8" fill="#ffffff" />
      <circle cx="71.2" cy="43.2" r="0.8" fill="#ffffff" />
      <path d="M51 39c2.5-1.5 6.5-1.5 9 0" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M68 39c2.5-1.5 6.5-1.5 9 0" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Santa hat with fluffy pom-pom */}
      <path d="M41 37c4-18 19-28 36-24 10 2 18 10 19 20-8-4-16-2-20 4H41Z" fill="#d72638" />
      <rect x="40" y="33" width="48" height="9" rx="4.5" fill="#ffffff" />
      <circle cx="96" cy="34" r="6.5" fill="#ffffff" />

      {/* Left hand holding small wrapped EdTech gift box */}
      <rect x="84" y="64" width="24" height="20" rx="3.5" fill="#16a34a" stroke="#ffd86b" strokeWidth="1.5" />
      <rect x="94" y="64" width="4" height="20" fill="#ffd86b" />
      <rect x="84" y="72" width="24" height="4" fill="#ffd86b" />
      <path d="M96 64c-4-5-8-1-4 0h4Zm0 0c4-5 8-1 4 0h-4Z" fill="#ffd86b" />
      <circle cx="84" cy="77" r="5" fill="#ffd4b8" />

      {/* Right waving hand */}
      <circle cx="29" cy="64" r="5.5" fill="#ffffff" />
      <circle cx="28" cy="59" r="5" fill="#ffd4b8" />
    </svg>
  );
}

function SantaSleighFlyby() {
  return (
    <div className={styles.sleighTrack} aria-hidden="true">
      <div className={styles.sleighRig}>
        <svg className={styles.sleighSvg} viewBox="0 0 260 80">
          {/* Stardust trail */}
          <path d="M4 52c26 2 48-6 70-2" stroke="#ffd86b" strokeWidth="2" strokeDasharray="3 5" opacity="0.7" fill="none" />
          {/* Reindeer silhouette */}
          <g fill="#a96b3e">
            <ellipse cx="195" cy="48" rx="16" ry="9" />
            <path d="M206 44l8-14 8 2-5 14z" />
            <circle cx="222" cy="31" r="4.5" />
            <circle cx="226.5" cy="31" r="2" fill="#ff4757" />
            <path d="M214 25l-4-9m0 9l-5-6m9 6l4-9" stroke="#6f4324" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <path d="M184 55l-5 13M191 56l-2 13M204 55l5 13M209 53l7 11" stroke="#85502c" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          {/* Reins */}
          <path d="M126 42c24 8 54 6 88-10" stroke="#ffe18c" strokeWidth="1.3" fill="none" opacity="0.85" />
          {/* Sleigh */}
          <path d="M62 62c18 4 46 4 64-2" stroke="#ffd86b" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M64 38h52c4 12-4 20-16 20H72c-10 0-12-8-8-20Z" fill="#d72638" />
          {/* Gift sack in sleigh */}
          <circle cx="80" cy="34" r="10" fill="#16a34a" />
          <rect x="88" y="25" width="10" height="10" rx="1.5" fill="#38bdf8" />
          {/* Mini Santa in sleigh */}
          <circle cx="105" cy="34" r="6" fill="#ffd4b8" />
          <path d="M99 31c1-7 11-9 14-2h-14Z" fill="#d72638" />
          <circle cx="114" cy="30" r="2.2" fill="#fff" />
        </svg>
        <span className={styles.sleighTag}>🎅 Gift of Skills!</span>
      </div>
    </div>
  );
}

function SnowBank() {
  return (
    <div className={styles.snowBankWrap} aria-hidden="true">
      <svg
        className={styles.snowBankSvg}
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
      >
        {/* Distant icy blue drift shadow for realistic depth */}
        <path
          d="M0,44 C140,22 280,52 440,34 C610,16 760,48 940,32 C1110,16 1280,44 1440,26 L1440,72 L0,72 Z"
          fill="#d9ecff"
          opacity="0.88"
        />
        {/* Mid-layer soft snowbank */}
        <path
          d="M0,50 C180,32 340,56 540,40 C720,26 900,54 1100,38 C1260,26 1360,44 1440,36 L1440,72 L0,72 Z"
          fill="#eef7ff"
          opacity="0.94"
        />
        {/* Foreground fresh white fallen snow crust */}
        <path
          d="M0,56 C120,42 250,62 410,48 C590,34 740,60 920,46 C1080,34 1260,58 1440,44 L1440,72 L0,72 Z"
          fill="#ffffff"
        />
        {/* Settled snow specks along drift ridge */}
        <circle cx="95" cy="48" r="2.2" fill="#ffffff" opacity="0.95" />
        <circle cx="290" cy="54" r="1.8" fill="#dbeeff" opacity="0.9" />
        <circle cx="520" cy="43" r="2.4" fill="#ffffff" opacity="0.95" />
        <circle cx="770" cy="52" r="1.9" fill="#dbeeff" opacity="0.9" />
        <circle cx="1030" cy="42" r="2.3" fill="#ffffff" opacity="0.95" />
        <circle cx="1295" cy="50" r="2" fill="#dbeeff" opacity="0.9" />
      </svg>
    </div>
  );
}

export default function ChristmasTheme() {
  const pathname = usePathname();
  const isUtilityRoute =
    pathname?.startsWith("/checkout") || pathname?.startsWith("/auth/admin");

  const [greetingVisible, setGreetingVisible] = useState(true);
  const [isClosing, setIsClosing] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const dismissGreeting = useCallback(() => {
    setIsClosing(true);
    window.setTimeout(() => {
      setGreetingVisible(false);
    }, 360);
  }, []);

  const reopenGreeting = useCallback(() => {
    setIsClosing(false);
    setHasInteracted(true);
    setGreetingVisible(true);
  }, []);

  useEffect(() => {
    if (isUtilityRoute || !greetingVisible || hasInteracted) return undefined;

    const fadeTimer = window.setTimeout(() => {
      setIsClosing(true);
    }, 9500);
    const hideTimer = window.setTimeout(() => {
      setGreetingVisible(false);
    }, 10000);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [greetingVisible, hasInteracted, isUtilityRoute]);

  useEffect(() => {
    if (!greetingVisible) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        dismissGreeting();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dismissGreeting, greetingVisible]);

  return (
    <>
      {/* Ambient falling snow, twinkling fairy lights & flying Santa sleigh */}
      <div className={styles.overlay} aria-hidden="true">
        <div className={styles.lightsStrand}>
          {LIGHT_BULBS.map((color, index) => (
            <span
              className={styles.bulb}
              data-color={color}
              key={`${color}-${index}`}
              style={{ animationDelay: `${(index % 6) * 0.25}s` }}
            />
          ))}
        </div>

        {!isUtilityRoute && <SantaSleighFlyby />}

        <div className={styles.snowField}>
          {SNOWFLAKES.map((flake) => (
            <span
              className={flake.glyph === "dot" ? styles.snowDot : styles.snowGlyph}
              data-depth={flake.depth}
              key={flake.id}
              style={{
                left: flake.left,
                fontSize: `${flake.size}px`,
                width: flake.glyph === "dot" ? `${flake.size}px` : undefined,
                height: flake.glyph === "dot" ? `${flake.size}px` : undefined,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
                "--snow-drift": flake.drift,
              }}
            >
              {flake.glyph === "dot" ? null : flake.glyph}
            </span>
          ))}
        </div>
      </div>

      {/* Collected fresh snowfall resting along the bottom edge of the screen */}
      <SnowBank />

      {/* Clean Festive Santa Merry Christmas Card */}
      {!isUtilityRoute && greetingVisible && (
        <div
          aria-label="Merry Christmas wishes from Innoknowvex"
          className={`${styles.greetingWrap} ${isClosing ? styles.greetingExit : ""}`}
          role="dialog"
        >
          <div className={styles.greetingCard}>
            <button
              aria-label="Close Merry Christmas greeting"
              className={styles.closeBtn}
              onClick={dismissGreeting}
              type="button"
            >
              <X size={16} />
            </button>

            <div className={styles.santaBadgeWrap}>
              <SantaClausIllustration />
            </div>

            <div className={styles.ornamentRow} aria-hidden="true">
              <span className={styles.ornamentLine} />
              <span className={styles.seasonEyebrow}>SEASON&apos;S GREETINGS FROM INNOKNOWVEX</span>
              <span className={styles.ornamentLine} />
            </div>

            <h2 className={styles.greetingTitle}>Merry Christmas!</h2>
            <p className={styles.greetingCopy}>
              Wishing you a joyful Merry Christmas! May this festive season unwrap{" "}
              <strong>future-ready skills</strong>, real-world internships &amp; bright career success.
            </p>
          </div>
        </div>
      )}

      {/* Discreet bottom-left pill so users can re-open Merry Christmas wishes anytime */}
      {!isUtilityRoute && !greetingVisible && (
        <button
          aria-label="Open Merry Christmas wishes"
          className={styles.reopenPill}
          onClick={reopenGreeting}
          type="button"
        >
          <span aria-hidden="true">🎅</span>
          <span>Merry Christmas</span>
        </button>
      )}
    </>
  );
}
