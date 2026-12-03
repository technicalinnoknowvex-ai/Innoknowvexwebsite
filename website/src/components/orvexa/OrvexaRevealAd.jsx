"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Maximize2, Play, Sparkles, Volume2, VolumeX, X } from "lucide-react";
import styles from "./OrvexaRevealAd.module.css";

const REVEAL_VIDEO_SRC = "/orvexa/orvexa-reveal.mp4";
const FLOATING_DISMISS_KEY = "orvexa-reveal-ad-dismissed";

/**
 * Renders the "Watch Reveal" trigger button, an optional eye-catching floating
 * 9:16 teaser reel for the homepage, and a full-sound cinema theater modal.
 */
export default function OrvexaRevealAd({
  buttonLabel = "Watch Reveal",
  buttonVariant = "banner",
  showExploreInModal = true,
  showFloating = false,
}) {
  const [isFloatingVisible, setIsFloatingVisible] = useState(false);
  const [isFloatingMuted, setIsFloatingMuted] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const floatingVideoRef = useRef(null);
  const modalVideoRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!showFloating) return undefined;
    if (typeof window === "undefined") return undefined;
    if (window.sessionStorage.getItem(FLOATING_DISMISS_KEY) === "1") return undefined;

    const timerId = window.setTimeout(() => {
      setIsFloatingVisible(true);
    }, 1600);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [showFloating]);

  useEffect(() => {
    const floatVideo = floatingVideoRef.current;
    if (!floatVideo) return;

    if (isModalOpen) {
      floatVideo.pause();
    } else if (isFloatingVisible && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      floatVideo.play().catch(() => {});
    }
  }, [isFloatingVisible, isModalOpen]);

  useEffect(() => {
    if (!isModalOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    const modalVideo = modalVideoRef.current;
    if (modalVideo) {
      modalVideo.currentTime = 0;
      modalVideo.muted = false;
      modalVideo.play().catch(() => {
        modalVideo.muted = true;
        modalVideo.play().catch(() => {});
      });
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const openModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const dismissFloating = useCallback((event) => {
    event.stopPropagation();
    setIsFloatingVisible(false);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(FLOATING_DISMISS_KEY, "1");
    }
  }, []);

  const toggleFloatingMute = useCallback((event) => {
    event.stopPropagation();
    const video = floatingVideoRef.current;
    if (!video) return;
    const nextMuted = !isFloatingMuted;
    video.muted = nextMuted;
    if (!nextMuted && video.paused) {
      video.play().catch(() => {});
    }
    setIsFloatingMuted(nextMuted);
  }, [isFloatingMuted]);

  const triggerClass =
    buttonVariant === "comingSoon"
      ? `${styles.watchButton} ${styles.watchButtonCompact}`
      : styles.watchButton;

  return (
    <>
      <button className={triggerClass} onClick={openModal} type="button">
        <span className={styles.playBadge} aria-hidden="true">
          <Play size={13} fill="currentColor" />
        </span>
        <span>{buttonLabel}</span>
      </button>

      {showFloating && isFloatingVisible && !isModalOpen && (
        <aside
          aria-label="ORVEXA reveal advertisement"
          className={styles.floatingAd}
        >
          <div className={styles.floatingTopBar}>
            <span className={styles.liveTag}>
              <span className={styles.liveDot} aria-hidden="true" />
              ORVEXA REVEAL
            </span>
            <div className={styles.floatingControls}>
              <button
                aria-label={isFloatingMuted ? "Unmute reveal audio" : "Mute reveal audio"}
                className={styles.floatingIconBtn}
                onClick={toggleFloatingMute}
                title={isFloatingMuted ? "Unmute" : "Mute"}
                type="button"
              >
                {isFloatingMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
              </button>
              <button
                aria-label="Close ORVEXA reveal ad"
                className={styles.floatingIconBtn}
                onClick={dismissFloating}
                title="Close"
                type="button"
              >
                <X size={13} />
              </button>
            </div>
          </div>

          <button
            aria-label="Open ORVEXA reveal video in theater mode"
            className={styles.floatingMediaBtn}
            onClick={openModal}
            type="button"
          >
            <video
              ref={floatingVideoRef}
              autoPlay
              className={styles.floatingVideo}
              controlsList="nodownload noremoteplayback"
              disablePictureInPicture
              loop
              muted={isFloatingMuted}
              playsInline
              preload="metadata"
            >
              <source src={REVEAL_VIDEO_SRC} type="video/mp4" />
            </video>
            <div className={styles.floatingFooter}>
              <span className={styles.comingBadge}>COMING SOON</span>
              <span className={styles.expandHint}>
                <Maximize2 size={12} aria-hidden="true" /> Watch
              </span>
            </div>
          </button>
        </aside>
      )}

      {isModalOpen && (
        <div
          aria-label="ORVEXA Official Reveal Video"
          aria-modal="true"
          className={styles.modalBackdrop}
          onClick={closeModal}
          role="dialog"
        >
          <div
            className={styles.modalCard}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div className={styles.modalTitleGroup}>
                <Sparkles size={15} className={styles.sparkleIcon} aria-hidden="true" />
                <span>ORVEXA • Official Reveal</span>
              </div>
              <button
                ref={closeButtonRef}
                aria-label="Close reveal video"
                className={styles.modalCloseBtn}
                onClick={closeModal}
                type="button"
              >
                <X size={18} />
              </button>
            </div>

            <div className={styles.modalVideoWrap}>
              <video
                ref={modalVideoRef}
                autoPlay
                className={styles.modalVideo}
                controls
                controlsList="nodownload"
                playsInline
                preload="auto"
              >
                <source src={REVEAL_VIDEO_SRC} type="video/mp4" />
              </video>
            </div>

            <div className={styles.modalFooter}>
              <span className={styles.modalCaption}>
                AI that works with you — launching soon by Innoknowvex
              </span>
              {showExploreInModal && (
                <Link
                  className={styles.modalExploreLink}
                  href="/orvexa"
                  onClick={closeModal}
                >
                  Explore ORVEXA <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
