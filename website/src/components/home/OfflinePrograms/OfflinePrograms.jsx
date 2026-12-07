"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import programData from "../../../data/offlinePrograms";
import styles from "./OfflinePrograms.module.css";

const SPIRAL_COILS = Array.from({ length: 12 }, (_, index) => index);
const COVER_COILS = Array.from({ length: 10 }, (_, index) => index);
const PAGE_TURN_INTERVAL_MS = 5000;
const PAGE_FLIP_DURATION_MS = 950;
const COVER_OPEN_DURATION_MS = 1120;

function LeftPageContent({
  program,
  total,
  onPrev,
  onClose,
  interactive = true,
}) {
  return (
    <>
      <div className={styles.pageTopBar}>
        <span className={styles.pageTag}>
          <span className={styles.liveDot} />
          Classroom to career
        </span>
        <span className={styles.pageNumber}>
          PAGE {program.number} / 0{total}
        </span>
      </div>

      <div className={styles.imageFrame}>
        <Image
          alt={`${program.title} offline program`}
          className={styles.courseImage}
          fill
          priority={program.number === "01"}
          sizes="(max-width: 760px) 88vw, 40vw"
          src={program.image}
          unoptimized
        />
        <div className={styles.imageShade} aria-hidden="true" />
        <span className={styles.imageNumber} aria-hidden="true">
          {program.number}
        </span>
      </div>

      <div className={styles.leftTextBlock}>
        <h3 className={styles.courseTitle}>{program.title}</h3>
        <p className={styles.courseDescription}>{program.description}</p>
      </div>

      <div className={styles.leftFooter}>
        {interactive ? (
          <div className={styles.leftFooterActions}>
            <button
              aria-label="Previous program page"
              className={styles.turnBtn}
              onClick={onPrev}
              type="button"
            >
              ← Prev page
            </button>
            {onClose && (
              <button
                aria-label="Close Offline Programs book"
                className={styles.closeBookBtn}
                onClick={onClose}
                type="button"
              >
                Close book
              </button>
            )}
          </div>
        ) : (
          <span className={styles.turnBtnPlaceholder} aria-hidden="true">
            ← Prev page
          </span>
        )}
        <span className={styles.leftHint}>In-person · Bengaluru</span>
      </div>
    </>
  );
}

function RightPageContent({
  program,
  onNext,
  showTimer = false,
  timerKey = "",
  interactive = true,
}) {
  return (
    <>
      <div className={styles.courseKicker}>
        <span>TRACK {program.number}</span>
        <span className={styles.kickerLine} aria-hidden="true" />
        <span className={styles.journeyPhrase}>
          <span>Learn</span>
          <span aria-hidden="true">→</span>
          <span>Build</span>
          <span aria-hidden="true">→</span>
          <span>Practice</span>
          <span aria-hidden="true">→</span>
          <span>Career ready</span>
        </span>
      </div>

      <div className={styles.learningBlock}>
        <h4 className={styles.subheading}>Key Benefits &amp; Experience</h4>
        <ul className={styles.benefits}>
          {program.benefits.map((benefit) => (
            <li key={benefit}>
              <span className={styles.check} aria-hidden="true">
                ✓
              </span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.highlightsBlock}>
        <h4 className={styles.subheading}>Skills You’ll Master</h4>
        <div className={styles.highlights}>
          {program.highlights.map((highlight) => (
            <span className={styles.highlight} key={highlight}>
              {highlight}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.rolesBlock}>
        <h4 className={styles.subheading}>Target Career Roles</h4>
        <div className={styles.roleCluster} aria-label="Career opportunities">
          {program.careerRoles.map((role) => (
            <span className={styles.roleChip} key={role}>
              <span aria-hidden="true">↗</span>
              {role}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.rightFooter}>
        {interactive ? (
          <>
            <Link
              className={styles.exploreButton}
              href={`/programs/${program.slug}`}
            >
              Explore this program <span aria-hidden="true">→</span>
            </Link>
            <button
              aria-label="Next program page"
              className={styles.turnBtn}
              onClick={onNext}
              type="button"
            >
              Next page →
            </button>
          </>
        ) : (
          <>
            <span className={styles.exploreButton} aria-hidden="true">
              Explore this program →
            </span>
            <span className={styles.turnBtnPlaceholder} aria-hidden="true">
              Next page →
            </span>
          </>
        )}
      </div>

      {showTimer && (
        <div className={styles.turnProgressTrack} aria-hidden="true">
          <span className={styles.turnProgressFill} key={timerKey} />
        </div>
      )}
    </>
  );
}

export default function OfflinePrograms() {
  const sectionRef = useRef(null);
  const flipTimerRef = useRef(null);
  const coverTimerRef = useRef(null);
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [isCoverSwinging, setIsCoverSwinging] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [flipState, setFlipState] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  const programs = programData.programs;
  const activeProgram = programs[activeIndex];

  const turnToProgram = useCallback(
    (nextIndex, nextDirection) => {
      if (flipTimerRef.current) {
        window.clearTimeout(flipTimerRef.current);
      }

      const reducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reducedMotion) {
        setFlipState(null);
        setActiveIndex(nextIndex);
        return;
      }

      const fromIndex = activeIndex;
      setFlipState({ fromIndex, toIndex: nextIndex, direction: nextDirection });
      setActiveIndex(nextIndex);

      flipTimerRef.current = window.setTimeout(() => {
        setFlipState(null);
        flipTimerRef.current = null;
      }, PAGE_FLIP_DURATION_MS);
    },
    [activeIndex],
  );

  function handleOpenBook() {
    if (isBookOpen) return;
    if (coverTimerRef.current) window.clearTimeout(coverTimerRef.current);
    setActiveIndex(0);
    setFlipState(null);
    setIsBookOpen(true);

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reducedMotion) {
      setIsCoverSwinging(true);
      coverTimerRef.current = window.setTimeout(() => {
        setIsCoverSwinging(false);
        coverTimerRef.current = null;
      }, COVER_OPEN_DURATION_MS);
    }
  }

  function handleCloseBook() {
    if (flipTimerRef.current) {
      window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
    }
    if (coverTimerRef.current) {
      window.clearTimeout(coverTimerRef.current);
      coverTimerRef.current = null;
    }
    setFlipState(null);
    setIsCoverSwinging(false);
    setIsBookOpen(false);
  }

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) {
        window.clearTimeout(flipTimerRef.current);
      }
      if (coverTimerRef.current) {
        window.clearTimeout(coverTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (!("IntersectionObserver" in window)) {
      const frame = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.08 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Automatically turn to the next program page every 5 seconds once opened and in view
  useEffect(() => {
    if (!isVisible || !isBookOpen || programs.length < 2) return undefined;

    const timer = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % programs.length;
      turnToProgram(nextIndex, "next");
    }, PAGE_TURN_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isBookOpen, isVisible, programs.length, turnToProgram]);

  function stepProgram(delta) {
    const nextIndex = (activeIndex + delta + programs.length) % programs.length;
    turnToProgram(nextIndex, delta > 0 ? "next" : "previous");
  }

  // While a 3D forward page turn is in flight, keep the old Left Page underneath until the turning sheet lands on it
  const isFlippingNext = flipState?.direction === "next";
  const isFlippingPrev = flipState?.direction === "previous";
  const leftDisplayed = isFlippingNext
    ? programs[flipState.fromIndex]
    : activeProgram;
  const rightDisplayed = isFlippingPrev
    ? programs[flipState.fromIndex]
    : activeProgram;

  return (
    <section
      className={styles.section}
      id="offline-programs"
      aria-labelledby="offline-programs-title"
      ref={sectionRef}
      data-visible={isVisible}
    >
      <div className={styles.inner}>
        <header className={styles.heading}>
          <span className={styles.eyebrow}>{programData.heading}</span>
          <h2 className={styles.title} id="offline-programs-title">
            {programData.subHeading}
          </h2>
          <p className={styles.description}>{programData.description}</p>
        </header>

        {!isBookOpen ? (
          /* Initial Closed Hardcover Spiral-Bound Offline Programs Book */
          <div className={styles.closedBookStage}>
            <button
              aria-label="Open Offline Programs book"
              className={styles.closedBook}
              onClick={handleOpenBook}
              type="button"
            >
              <span className={styles.closedSpine} aria-hidden="true">
                {COVER_COILS.map((coil) => (
                  <span className={styles.closedCoil} key={coil} />
                ))}
              </span>

              <span className={styles.closedCoverBody}>
                <span className={styles.coverBadge}>INNOKNOWVEX · BENGALURU</span>
                <span className={styles.coverRule} aria-hidden="true" />
                <span className={styles.coverTitle}>OFFLINE PROGRAMS</span>
                <span className={styles.coverSubtitle}>
                  Build Skills. Build Your Career.
                </span>
                <span className={styles.coverTrackList}>
                  AI · Machine Learning · Data Science · Full Stack
                </span>
                <span className={styles.openBookBtn}>
                  Open Book <span aria-hidden="true">→</span>
                </span>
              </span>
            </button>
          </div>
        ) : (
          /* Open 3D Spiral-Bound Book Showcase */
          <div
            className={`${styles.bookFrame} ${isCoverSwinging ? styles.bookFrameOpening : ""}`}
            data-turning={Boolean(flipState)}
          >
            <div className={styles.bookCover} aria-hidden="true" />

            {/* Left Page */}
            <div
              className={`${styles.bookPage} ${styles.leftPage} ${
                isCoverSwinging ? styles.leftPageRevealing : ""
              }`}
            >
              <LeftPageContent
                interactive={!flipState}
                onClose={handleCloseBook}
                onPrev={() => stepProgram(-1)}
                program={leftDisplayed}
                total={programs.length}
              />
            </div>

            {/* Metallic Twin-Loop Spiral Binding Wire Connecting Left & Right Pages */}
            <div className={styles.spiralSpine} aria-hidden="true">
              {SPIRAL_COILS.map((coil) => (
                <div className={styles.spiralUnit} key={coil}>
                  <span className={styles.punchHole} />
                  <span className={styles.wireLoop} />
                  <span className={styles.punchHole} />
                </div>
              ))}
            </div>

            {/* Right Page */}
            <article
              aria-live="polite"
              className={`${styles.bookPage} ${styles.rightPage}`}
            >
              <RightPageContent
                interactive={!flipState}
                onNext={() => stepProgram(1)}
                program={rightDisplayed}
                showTimer={isVisible}
                timerKey={`timer-${activeIndex}`}
              />
            </article>

            {/* Real 3D Hinged Front Cover & Flyleaf Opening Animation */}
            {isCoverSwinging && (
              <>
                <div aria-hidden="true" className={styles.openingFlyleaf} />
                <div aria-hidden="true" className={styles.openingCoverSheet}>
                  <div className={`${styles.flipFace} ${styles.openingCoverFront}`}>
                    <span className={styles.closedCoverBody}>
                      <span className={styles.coverBadge}>INNOKNOWVEX · BENGALURU</span>
                      <span className={styles.coverRule} />
                      <span className={styles.coverTitle}>OFFLINE PROGRAMS</span>
                      <span className={styles.coverSubtitle}>
                        Build Skills. Build Your Career.
                      </span>
                      <span className={styles.coverTrackList}>
                        AI · Machine Learning · Data Science · Full Stack
                      </span>
                      <span className={styles.openBookBtn}>Open Book →</span>
                    </span>
                  </div>
                  <div
                    className={`${styles.flipFace} ${styles.openingCoverBack} ${styles.leftPage}`}
                  >
                    <LeftPageContent
                      interactive={false}
                      program={programs[0]}
                      total={programs.length}
                    />
                    <span className={styles.flipShadeBack} />
                  </div>
                </div>
              </>
            )}

            {/* True Double-Sided 3D Flipping Page Sheet */}
            {flipState && (
              <div
                aria-hidden="true"
                className={styles.flipSheet}
                data-direction={flipState.direction}
                key={`flip-${flipState.fromIndex}-${flipState.toIndex}-${flipState.direction}`}
              >
                <div
                  className={`${styles.flipFace} ${styles.flipFront} ${
                    isFlippingNext ? styles.rightPage : styles.leftPage
                  }`}
                >
                  {isFlippingNext ? (
                    <RightPageContent
                      interactive={false}
                      program={programs[flipState.fromIndex]}
                    />
                  ) : (
                    <LeftPageContent
                      interactive={false}
                      program={programs[flipState.fromIndex]}
                      total={programs.length}
                    />
                  )}
                  <span className={styles.flipShadeFront} />
                </div>

                <div
                  className={`${styles.flipFace} ${styles.flipBack} ${
                    isFlippingNext ? styles.leftPage : styles.rightPage
                  }`}
                >
                  {isFlippingNext ? (
                    <LeftPageContent
                      interactive={false}
                      program={programs[flipState.toIndex]}
                      total={programs.length}
                    />
                  ) : (
                    <RightPageContent
                      interactive={false}
                      program={programs[flipState.toIndex]}
                    />
                  )}
                  <span className={styles.flipShadeBack} />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
