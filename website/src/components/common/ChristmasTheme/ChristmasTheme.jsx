"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import styles from "./ChristmasTheme.module.css";

const SLEIGH_CLIP_START = 0.95;
const MAX_SLEIGH_HEIGHT = 270;
const GREETING_SESSION_KEY = "innoknowvex_christmas_greeting_shown";
const emptySubscribe = () => () => {};
let hasShownGreetingThisLoad = false;

function hasSeenGreetingInSession() {
  if (hasShownGreetingThisLoad) return true;
  try {
    return window.sessionStorage.getItem(GREETING_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function markGreetingSeenInSession() {
  hasShownGreetingThisLoad = true;
  try {
    window.sessionStorage.setItem(GREETING_SESSION_KEY, "1");
  } catch {
    // Ignore storage errors in restricted browser contexts
  }
}

const SNOWFLAKES = [
  { id: 1, left: "2%", size: 11, duration: "12.5s", delay: "-2s", drift: "18px", depth: "near", glyph: "❄" },
  { id: 2, left: "5%", size: 5, duration: "15.5s", delay: "-6s", drift: "-14px", depth: "far", glyph: "dot" },
  { id: 3, left: "9%", size: 8, duration: "11.5s", delay: "-9s", drift: "20px", depth: "near", glyph: "dot" },
  { id: 4, left: "13%", size: 6, duration: "10.8s", delay: "-1s", drift: "-16px", depth: "mid", glyph: "dot" },
  { id: 5, left: "17%", size: 10, duration: "14.8s", delay: "-11s", drift: "15px", depth: "mid", glyph: "❅" },
  { id: 6, left: "21%", size: 4, duration: "16.8s", delay: "-4s", drift: "-18px", depth: "far", glyph: "dot" },
  { id: 7, left: "25%", size: 9, duration: "13.2s", delay: "-8s", drift: "22px", depth: "near", glyph: "dot" },
  { id: 8, left: "29%", size: 6, duration: "12.2s", delay: "-3s", drift: "-12px", depth: "mid", glyph: "dot" },
  { id: 9, left: "34%", size: 12, duration: "13.6s", delay: "-10s", drift: "16px", depth: "mid", glyph: "❆" },
  { id: 10, left: "38%", size: 5, duration: "14.2s", delay: "-5s", drift: "-14px", depth: "far", glyph: "dot" },
  { id: 11, left: "42%", size: 8, duration: "11.8s", delay: "-7s", drift: "19px", depth: "near", glyph: "dot" },
  { id: 12, left: "46%", size: 7, duration: "12.6s", delay: "-12s", drift: "-16px", depth: "mid", glyph: "dot" },
  { id: 13, left: "50%", size: 13, duration: "15s", delay: "-2.5s", drift: "15px", depth: "near", glyph: "❄" },
  { id: 14, left: "54%", size: 5, duration: "15.8s", delay: "-6.5s", drift: "-14px", depth: "far", glyph: "dot" },
  { id: 15, left: "58%", size: 9, duration: "12.2s", delay: "-9.5s", drift: "20px", depth: "near", glyph: "dot" },
  { id: 16, left: "62%", size: 6, duration: "13s", delay: "-4.5s", drift: "-17px", depth: "mid", glyph: "dot" },
  { id: 17, left: "66%", size: 11, duration: "14.4s", delay: "-8.5s", drift: "14px", depth: "mid", glyph: "❅" },
  { id: 18, left: "70%", size: 4, duration: "16.4s", delay: "-1.5s", drift: "-13px", depth: "far", glyph: "dot" },
  { id: 19, left: "74%", size: 8, duration: "12.5s", delay: "-5.2s", drift: "18px", depth: "near", glyph: "dot" },
  { id: 20, left: "78%", size: 6, duration: "11.6s", delay: "-9.1s", drift: "-15px", depth: "mid", glyph: "dot" },
  { id: 21, left: "82%", size: 10, duration: "14.8s", delay: "-3.4s", drift: "16px", depth: "mid", glyph: "❆" },
  { id: 22, left: "86%", size: 7, duration: "12.9s", delay: "-7.6s", drift: "-18px", depth: "mid", glyph: "dot" },
  { id: 23, left: "90%", size: 9, duration: "13.4s", delay: "-10.4s", drift: "17px", depth: "near", glyph: "dot" },
  { id: 24, left: "94%", size: 5, duration: "15.4s", delay: "-2.8s", drift: "-14px", depth: "far", glyph: "dot" },
  { id: 25, left: "97%", size: 7, duration: "14s", delay: "-6.2s", drift: "-16px", depth: "mid", glyph: "dot" },
  { id: 26, left: "48%", size: 10, duration: "13.8s", delay: "-13s", drift: "21px", depth: "near", glyph: "dot" },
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

function createSleighStudioKeyer(displayCanvas) {
  const displayCtx = displayCanvas.getContext("2d", { alpha: true });
  const workCanvas = document.createElement("canvas");
  const workCtx = workCanvas.getContext("2d", { willReadFrequently: true });
  if (!displayCtx || !workCtx) return null;

  let bgMask = new Uint8Array(0);
  let queue = new Int32Array(0);

  return {
    render(video) {
      const vw = video.videoWidth;
      const vh = video.videoHeight;
      if (!vw || !vh) return;

      const scale = vh > MAX_SLEIGH_HEIGHT ? MAX_SLEIGH_HEIGHT / vh : 1;
      const width = Math.max(1, Math.round(vw * scale));
      const height = Math.max(1, Math.round(vh * scale));
      const total = width * height;

      if (workCanvas.width !== width || workCanvas.height !== height) {
        workCanvas.width = width;
        workCanvas.height = height;
        displayCanvas.width = width;
        displayCanvas.height = height;
        bgMask = new Uint8Array(total);
        queue = new Int32Array(total);
      }

      workCtx.drawImage(video, 0, 0, width, height);
      const frame = workCtx.getImageData(0, 0, width, height);
      const pixels = frame.data;

      bgMask.fill(0);
      let head = 0;
      let tail = 0;

      // Protect Santa's head/beard and gift ribbons from cream/pocket sweeps while
      // letting pure-white BFS clear all sky around his hat and gift stack.
      const santaMinX = Math.floor(width * 0.2);
      const santaMaxX = Math.floor(width * 0.43);
      const santaMinY = Math.floor(height * 0.14);
      const santaMaxY = Math.floor(height * 0.52);

      const isProtectedSantaArea = (x, y) =>
        x >= santaMinX && x <= santaMaxX && y >= santaMinY && y <= santaMaxY;

      const isOuterBackdropOrCream = (idx, x, y) => {
        const p = idx * 4;
        const r = pixels[p];
        const g = pixels[p + 1];
        const b = pixels[p + 2];
        const minC = Math.min(r, g, b);
        const maxC = Math.max(r, g, b);
        const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;

        if (luma >= 228 && maxC - minC <= 18 && minC >= 216) {
          return true;
        }
        if (isProtectedSantaArea(x, y)) {
          return false;
        }
        return luma >= 204 && minC >= 152 && r >= 210 && g >= 198;
      };

      const trySeed = (idx, x, y) => {
        if (bgMask[idx] === 0 && isOuterBackdropOrCream(idx, x, y)) {
          bgMask[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < width; x++) {
        trySeed(x, x, 0);
        trySeed((height - 1) * width + x, x, height - 1);
      }
      for (let y = 1; y < height - 1; y++) {
        trySeed(y * width, 0, y);
        trySeed(y * width + (width - 1), width - 1, y);
      }

      while (head < tail) {
        const current = queue[head++];
        const x = current % width;
        const y = (current - x) / width;

        if (x > 0) trySeed(current - 1, x - 1, y);
        if (x + 1 < width) trySeed(current + 1, x + 1, y);
        if (y > 0) trySeed(current - width, x, y - 1);
        if (y + 1 < height) trySeed(current + width, x, y + 1);
      }

      // Also clear trapped white/cream sky between reindeer legs, antlers, reins, and runners
      for (let y = 0; y < height; y++) {
        const rowOffset = y * width;
        for (let x = 0; x < width; x++) {
          const idx = rowOffset + x;
          if (bgMask[idx] === 1 || isProtectedSantaArea(x, y)) continue;

          const p = idx * 4;
          const r = pixels[p];
          const g = pixels[p + 1];
          const b = pixels[p + 2];
          const minC = Math.min(r, g, b);
          const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          if (luma >= 212 && minC >= 162 && r >= 216 && g >= 204) {
            bgMask[idx] = 1;
          }
        }
      }

      const markStartX = Math.floor(width * 0.87);
      const markStartY = Math.floor(height * 0.88);

      for (let y = 0; y < height; y++) {
        const rowOffset = y * width;
        for (let x = 0; x < width; x++) {
          const idx = rowOffset + x;
          const p = idx * 4;

          if (bgMask[idx] === 1 || (x >= markStartX && y >= markStartY)) {
            pixels[p + 3] = 0;
            continue;
          }

          const touchesBg =
            (x > 0 && bgMask[idx - 1] === 1) ||
            (x + 1 < width && bgMask[idx + 1] === 1) ||
            (y > 0 && bgMask[idx - width] === 1) ||
            (y + 1 < height && bgMask[idx + width] === 1);

          if (touchesBg && !isProtectedSantaArea(x, y)) {
            const r = pixels[p];
            const g = pixels[p + 1];
            const b = pixels[p + 2];
            const minC = Math.min(r, g, b);
            const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
            if (luma > 184 && minC > 136) {
              const alphaScale = Math.max(0, Math.min(1, (214 - luma) / 30));
              pixels[p + 3] = Math.round(alphaScale * 255);
            }
          }
        }
      }

      displayCtx.putImageData(frame, 0, 0);
    },
  };
}

function SantaSleighFlyby() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const keyer = createSleighStudioKeyer(canvas);
    if (!keyer) return undefined;

    let rafId = null;
    let vfcId = null;
    let isDisposed = false;
    let hasPaintedFirstFrame = false;
    let lastDrawTime = 0;

    const drawFrame = () => {
      if (isDisposed || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
      if (video.currentTime < SLEIGH_CLIP_START - 0.04) {
        if (!video.seeking) {
          video.currentTime = SLEIGH_CLIP_START;
        }
        return;
      }
      if (Number.isFinite(video.duration) && video.currentTime >= video.duration - 0.06) {
        video.currentTime = SLEIGH_CLIP_START;
      }
      keyer.render(video);
      if (!hasPaintedFirstFrame) {
        hasPaintedFirstFrame = true;
        setIsReady(true);
      }
    };

    const startPlayback = () => {
      if (isDisposed || document.visibilityState === "hidden") return;
      if (video.readyState >= HTMLMediaElement.HAVE_METADATA && video.currentTime < SLEIGH_CLIP_START - 0.04) {
        video.currentTime = SLEIGH_CLIP_START;
      }
      if (video.paused) {
        video.play().catch(() => {});
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (vfcId !== null && typeof video.cancelVideoFrameCallback === "function") {
        video.cancelVideoFrameCallback(vfcId);
        vfcId = null;
      }
    };

    const scheduleNextFrame = () => {
      if (isDisposed) return;

      if (typeof video.requestVideoFrameCallback === "function") {
        vfcId = video.requestVideoFrameCallback(() => {
          drawFrame();
          scheduleNextFrame();
        });
        return;
      }

      rafId = window.requestAnimationFrame((timestamp) => {
        if (timestamp - lastDrawTime >= 1000 / 28) {
          lastDrawTime = timestamp;
          drawFrame();
        }
        scheduleNextFrame();
      });
    };

    const handleLoadedMetadata = () => {
      if (video.currentTime < SLEIGH_CLIP_START) {
        video.currentTime = SLEIGH_CLIP_START;
      }
    };

    const handleLoadedData = () => {
      if (video.currentTime < SLEIGH_CLIP_START - 0.04) {
        video.currentTime = SLEIGH_CLIP_START;
        return;
      }
      drawFrame();
      startPlayback();
    };

    const handleSeeked = () => {
      drawFrame();
      startPlayback();
    };

    const handleEnded = () => {
      video.currentTime = SLEIGH_CLIP_START;
      startPlayback();
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        startPlayback();
      } else {
        video.pause();
      }
    };

    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("seeked", handleSeeked);
    video.addEventListener("ended", handleEnded);
    document.addEventListener("visibilitychange", handleVisibility);

    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
      handleLoadedMetadata();
    }
    startPlayback();
    scheduleNextFrame();

    return () => {
      isDisposed = true;
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("seeked", handleSeeked);
      video.removeEventListener("ended", handleEnded);
      document.removeEventListener("visibilitychange", handleVisibility);
      stopLoop();
    };
  }, []);

  return (
    <div className={styles.sleighTrack} aria-hidden="true">
      <div className={styles.sleighRig} data-ready={isReady}>
        <video
          ref={videoRef}
          className={styles.sleighVideoSource}
          controlsList="nodownload noremoteplayback"
          disablePictureInPicture
          muted
          playsInline
          preload="auto"
        >
          <source src="/christmas/santa-sleigh.mp4" type="video/mp4" />
        </video>
        <canvas
          ref={canvasRef}
          className={styles.sleighCanvas}
          height="270"
          width="480"
        />
      </div>
    </div>
  );
}

function SnowBank() {
  return (
    <div className={styles.snowBankWrap} aria-hidden="true">
      <svg
        className={styles.snowBankSvg}
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
      >
        {/* Subtle icy drift contour for depth against light backgrounds */}
        <path
          d="M0,22 C160,11 310,27 490,17 C670,8 840,26 1020,16 C1190,8 1330,22 1440,14 L1440,36 L0,36 Z"
          fill="#dcedff"
          opacity="0.82"
        />
        {/* Thin layer of soft collected snow */}
        <path
          d="M0,26 C140,17 280,29 450,21 C630,14 790,28 970,20 C1140,13 1300,27 1440,19 L1440,36 L0,36 Z"
          fill="#f2f8ff"
          opacity="0.94"
        />
        {/* Crisp white fresh powder dusting at the very bottom */}
        <path
          d="M0,29 C130,22 270,32 430,25 C610,18 770,31 940,24 C1120,18 1280,30 1440,23 L1440,36 L0,36 Z"
          fill="#ffffff"
        />
      </svg>
    </div>
  );
}

export default function ChristmasTheme() {
  const isClientMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const pathname = usePathname();
  const activePath =
    pathname ?? (isClientMounted ? window.location.pathname : "");
  const isUtilityRoute =
    activePath.startsWith("/checkout") || activePath.startsWith("/auth/admin");

  const [greetingVisible, setGreetingVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const dismissGreeting = useCallback(() => {
    markGreetingSeenInSession();
    setIsClosing(true);
    window.setTimeout(() => {
      setGreetingVisible(false);
    }, 340);
  }, []);

  const openGreeting = useCallback(() => {
    setIsClosing(false);
    setGreetingVisible(true);
  }, []);

  // Show the Merry Christmas wishes card once per browser session when the visitor opens the website
  useEffect(() => {
    if (!isClientMounted || isUtilityRoute || hasSeenGreetingInSession()) {
      return undefined;
    }

    const showTimer = window.setTimeout(() => {
      markGreetingSeenInSession();
      setIsClosing(false);
      setGreetingVisible(true);
    }, 300);

    return () => window.clearTimeout(showTimer);
  }, [isClientMounted, isUtilityRoute]);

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

  if (!isClientMounted) {
    return null;
  }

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

      {/* Festive greeting tab pinned to the center-left edge, reading left-to-right */}
      {!isUtilityRoute && (
        <button
          aria-label="Show Merry Christmas wishes"
          className={styles.sideTag}
          onClick={openGreeting}
          type="button"
        >
          <span className={styles.sideTagEmoji} aria-hidden="true">🎄</span>
          <span className={styles.sideTagText}>Merry Christmas</span>
        </button>
      )}

      {/* Clean Festive Santa Merry Christmas Card */}
      {!isUtilityRoute && greetingVisible && (
        <div
          className={`${styles.greetingBackdrop} ${isClosing ? styles.greetingBackdropExit : ""}`}
          onClick={dismissGreeting}
        >
          <div
            aria-label="Merry Christmas wishes from Innoknowvex"
            className={`${styles.greetingWrap} ${isClosing ? styles.greetingExit : ""}`}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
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
        </div>
      )}

    </>
  );
}
