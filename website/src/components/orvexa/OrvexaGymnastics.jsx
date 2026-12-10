"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./OrvexaGymnastics.module.css";

const MAX_KEY_HEIGHT = 432;

/**
 * Keys out only the outer studio-white backdrop using border-connected BFS
 * with edge feathering, so white robot armor/helmet highlights inside the
 * dark/shaded silhouette remain completely solid.
 */
function createWhiteStudioKeyer(displayCanvas) {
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

      const scale = vh > MAX_KEY_HEIGHT ? MAX_KEY_HEIGHT / vh : 1;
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

      const isOuterWhite = (idx) => {
        const p = idx * 4;
        const r = pixels[p];
        const g = pixels[p + 1];
        const b = pixels[p + 2];
        const minC = Math.min(r, g, b);
        const maxC = Math.max(r, g, b);
        const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        return luma >= 224 && maxC - minC <= 18 && minC >= 214;
      };

      const trySeed = (idx) => {
        if (bgMask[idx] === 0 && isOuterWhite(idx)) {
          bgMask[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < width; x++) {
        trySeed(x);
        trySeed((height - 1) * width + x);
      }
      for (let y = 1; y < height - 1; y++) {
        trySeed(y * width);
        trySeed(y * width + (width - 1));
      }

      while (head < tail) {
        const current = queue[head++];
        const x = current % width;
        const y = (current - x) / width;

        if (x > 0) trySeed(current - 1);
        if (x + 1 < width) trySeed(current + 1);
        if (y > 0) trySeed(current - width);
        if (y + 1 < height) trySeed(current + width);
      }

      // Clear background + faint bottom-right corner mark, and feather boundary pixels cleanly.
      const markStartX = Math.floor(width * 0.85);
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

          if (touchesBg) {
            const r = pixels[p];
            const g = pixels[p + 1];
            const b = pixels[p + 2];
            const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
            const chroma = Math.max(r, g, b) - Math.min(r, g, b);
            if (luma > 180 && chroma < 24) {
              const t = Math.max(0, Math.min(1, (232 - luma) / 52));
              pixels[p + 3] = Math.round(t * 255);
            }
          }
        }
      }

      displayCtx.putImageData(frame, 0, 0);
    },
  };
}

export default function OrvexaGymnastics({ className = "" }) {
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!stage || !video || !canvas) return undefined;

    const keyer = createWhiteStudioKeyer(canvas);
    if (!keyer) return undefined;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = null;
    let vfcId = null;
    let isDisposed = false;
    let isVisible = true;
    let hasPaintedFirstFrame = false;
    let lastDrawTime = 0;

    const drawCurrentFrame = () => {
      if (isDisposed || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
      keyer.render(video);
      if (!hasPaintedFirstFrame) {
        hasPaintedFirstFrame = true;
        setIsReady(true);
      }
    };

    const startVideo = () => {
      if (prefersReducedMotion || isDisposed || !isVisible || document.visibilityState === "hidden") {
        return;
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
      if (prefersReducedMotion || isDisposed || !isVisible) return;

      if (typeof video.requestVideoFrameCallback === "function") {
        vfcId = video.requestVideoFrameCallback(() => {
          drawCurrentFrame();
          scheduleNextFrame();
        });
        return;
      }

      rafId = window.requestAnimationFrame((timestamp) => {
        if (timestamp - lastDrawTime >= 1000 / 30) {
          lastDrawTime = timestamp;
          drawCurrentFrame();
        }
        scheduleNextFrame();
      });
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              if (isVisible) {
                startVideo();
                stopLoop();
                scheduleNextFrame();
              } else {
                video.pause();
                stopLoop();
              }
            },
            { threshold: 0.05 },
          )
        : null;

    const handleLoadedData = () => {
      drawCurrentFrame();
      startVideo();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && isVisible) {
        startVideo();
      } else {
        video.pause();
      }
    };

    observer?.observe(stage);
    video.addEventListener("loadeddata", handleLoadedData);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      handleLoadedData();
    } else {
      startVideo();
    }
    scheduleNextFrame();

    return () => {
      isDisposed = true;
      observer?.disconnect();
      video.removeEventListener("loadeddata", handleLoadedData);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      stopLoop();
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className={`${styles.stage} ${className}`.trim()}
      data-ready={isReady}
      onContextMenu={(event) => event.preventDefault()}
      onDragStart={(event) => event.preventDefault()}
    >
      <div className={styles.floorShadow} aria-hidden="true" />
      <video
        ref={videoRef}
        aria-hidden="true"
        className={styles.videoSource}
        controlsList="nodownload noremoteplayback"
        disablePictureInPicture
        loop
        muted
        playsInline
        preload="auto"
      >
        <source src="/orvexa/orvexa-gymnastics.mp4" type="video/mp4" />
      </video>
      <canvas
        ref={canvasRef}
        aria-label="Animated ORVEXA AI robot performing gymnastics"
        className={styles.videoCanvas}
        height="432"
        role="img"
        width="768"
      />
    </div>
  );
}
