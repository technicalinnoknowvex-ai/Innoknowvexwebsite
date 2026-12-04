"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import styles from "./ChristmasTheme.module.css";

const SNOWFLAKES = [
  { id: 1, left: "3%", size: 12, duration: "11s", delay: "-2s", drift: "18px", glyph: "❄" },
  { id: 2, left: "8%", size: 8, duration: "14s", delay: "-6s", drift: "-14px", glyph: "dot" },
  { id: 3, left: "13%", size: 14, duration: "12.5s", delay: "-9s", drift: "22px", glyph: "❅" },
  { id: 4, left: "18%", size: 7, duration: "10.5s", delay: "-1s", drift: "-16px", glyph: "dot" },
  { id: 5, left: "24%", size: 11, duration: "15s", delay: "-11s", drift: "15px", glyph: "❄" },
  { id: 6, left: "29%", size: 9, duration: "13s", delay: "-4s", drift: "-20px", glyph: "dot" },
  { id: 7, left: "35%", size: 15, duration: "16s", delay: "-8s", drift: "24px", glyph: "❅" },
  { id: 8, left: "41%", size: 7, duration: "11.5s", delay: "-3s", drift: "-12px", glyph: "dot" },
  { id: 9, left: "46%", size: 12, duration: "13.5s", delay: "-10s", drift: "18px", glyph: "❄" },
  { id: 10, left: "52%", size: 8, duration: "10s", delay: "-5s", drift: "-16px", glyph: "dot" },
  { id: 11, left: "58%", size: 14, duration: "14.5s", delay: "-7s", drift: "20px", glyph: "❅" },
  { id: 12, left: "63%", size: 9, duration: "12s", delay: "-12s", drift: "-18px", glyph: "dot" },
  { id: 13, left: "69%", size: 11, duration: "15.5s", delay: "-2.5s", drift: "14px", glyph: "❄" },
  { id: 14, left: "74%", size: 7, duration: "11s", delay: "-6.5s", drift: "-15px", glyph: "dot" },
  { id: 15, left: "80%", size: 13, duration: "13.8s", delay: "-9.5s", drift: "20px", glyph: "❅" },
  { id: 16, left: "86%", size: 8, duration: "12.2s", delay: "-4.5s", drift: "-18px", glyph: "dot" },
  { id: 17, left: "91%", size: 12, duration: "14.2s", delay: "-8.5s", drift: "14px", glyph: "❄" },
  { id: 18, left: "96%", size: 9, duration: "11.8s", delay: "-1.5s", drift: "-14px", glyph: "dot" },
];

const LIGHT_BULBS = [
  "gold", "red", "emerald", "cyan", "gold", "red",
  "emerald", "cyan", "gold", "red", "emerald", "cyan",
  "gold", "red", "emerald", "cyan", "gold", "red",
  "emerald", "cyan", "gold", "red", "emerald", "cyan",
];

function ChristmasTreeEmblem() {
  return (
    <svg className={styles.treeEmblem} viewBox="0 0 64 64" aria-hidden="true">
      <polygon
        points="32,5 34.4,10.2 40,10.9 35.8,14.8 36.9,20.4 32,17.6 27.1,20.4 28.2,14.8 24,10.9 29.6,10.2"
        fill="#ffd86b"
      />
      <path d="M32 16 18 33h28L32 16Z" fill="#187e4b" />
      <path d="M32 25 14 44h36L32 25Z" fill="#146c40" />
      <path d="M32 34 11 53h42L32 34Z" fill="#0f5b35" />
      <rect x="28.5" y="53" width="7" height="6" rx="1.5" fill="#7c4727" />
      <circle cx="27" cy="31" r="2.2" fill="#ff5b69" />
      <circle cx="37" cy="36" r="2.2" fill="#ffd86b" />
      <circle cx="24" cy="43" r="2.3" fill="#6ee7ff" />
      <circle cx="33" cy="46" r="2.3" fill="#ff5b69" />
      <circle cx="41" cy="48" r="2.2" fill="#ffd86b" />
    </svg>
  );
}

export default function ChristmasTheme() {
  const pathname = usePathname();
  const isUtilityRoute =
    pathname?.startsWith("/checkout") || pathname?.startsWith("/auth/admin");

  const [greetingVisible, setGreetingVisible] = useState(true);
  const [isClosing, setIsClosing] = useState(false);

  const dismissGreeting = useCallback(() => {
    setIsClosing(true);
    window.setTimeout(() => {
      setGreetingVisible(false);
    }, 380);
  }, []);

  useEffect(() => {
    if (isUtilityRoute || !greetingVisible) return undefined;

    const fadeTimer = window.setTimeout(() => {
      setIsClosing(true);
    }, 7800);
    const hideTimer = window.setTimeout(() => {
      setGreetingVisible(false);
    }, 8400);

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        dismissGreeting();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [dismissGreeting, greetingVisible, isUtilityRoute]);

  return (
    <>
      {/* Ambient falling snow & twinkling Christmas fairy lights */}
      <div className={styles.overlay} aria-hidden="true">
        <div className={styles.lightsStrand}>
          {LIGHT_BULBS.map((color, index) => (
            <span
              className={styles.bulb}
              data-color={color}
              key={`${color}-${index}`}
              style={{ animationDelay: `${(index % 6) * 0.28}s` }}
            />
          ))}
        </div>

        <div className={styles.snowField}>
          {SNOWFLAKES.map((flake) => (
            <span
              className={flake.glyph === "dot" ? styles.snowDot : styles.snowGlyph}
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

      {/* Opening Merry Christmas wish card */}
      {!isUtilityRoute && greetingVisible && (
        <div
          aria-label="Merry Christmas wishes from Innoknowvex"
          className={`${styles.greetingWrap} ${isClosing ? styles.greetingExit : ""}`}
          role="status"
        >
          <div className={styles.greetingCard}>
            <button
              aria-label="Close Merry Christmas greeting"
              className={styles.closeBtn}
              onClick={dismissGreeting}
              type="button"
            >
              <X size={15} />
            </button>

            <div className={styles.ornamentRow} aria-hidden="true">
              <span className={styles.ornamentLine} />
              <ChristmasTreeEmblem />
              <span className={styles.seasonEyebrow}>SEASON&apos;S GREETINGS</span>
              <ChristmasTreeEmblem />
              <span className={styles.ornamentLine} />
            </div>

            <h2 className={styles.greetingTitle}>Merry Christmas</h2>
            <p className={styles.greetingCopy}>
              Wishing you joy, wisdom &amp; bright new beginnings from Innoknowvex
            </p>

            <div className={styles.sparkleRow} aria-hidden="true">
              <span>❄</span>
              <span>✦</span>
              <span>🎄</span>
              <span>✦</span>
              <span>❄</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
