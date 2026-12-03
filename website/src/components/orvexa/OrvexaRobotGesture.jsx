import Image from "next/image";
import roboBody from "../../assets/images/orvexa/orvexa-robo-body.png";
import roboHead from "../../assets/images/orvexa/orvexa-robo-head.png";
import roboArm from "../../assets/images/orvexa/orvexa-robo-arm.png";
import styles from "./OrvexaRobotGesture.module.css";

/**
 * Renders the studio-cutout ORVEXA mascot with articulated thumbs-up,
 * head-nod, breathing, and blinking visor eye gestures.
 */
export default function OrvexaRobotGesture({
  className = "",
  priority = false,
  sizes = "(max-width: 700px) 80vw, 38vw",
}) {
  return (
    <div
      aria-label="Friendly ORVEXA AI robot giving a thumbs-up gesture"
      className={`${styles.stage} ${className}`.trim()}
      role="img"
    >
      <div className={styles.floorShadow} aria-hidden="true" />
      <div className={styles.mascot}>
        <Image
          alt=""
          aria-hidden="true"
          className={styles.layer}
          draggable={false}
          fill
          priority={priority}
          sizes={sizes}
          src={roboBody}
          unoptimized
        />

        <div className={styles.headLayer} aria-hidden="true">
          <Image
            alt=""
            className={styles.layer}
            draggable={false}
            fill
            priority={priority}
            sizes={sizes}
            src={roboHead}
            unoptimized
          />
          <svg
            aria-hidden="true"
            className={styles.visorOverlay}
            viewBox="0 0 720 1050"
          >
            <defs>
              <radialGradient id="orvexaEyeGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#9cf4ff" stopOpacity="0.82" />
                <stop offset="55%" stopColor="#1bc4ff" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#1bc4ff" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle
              className={styles.eyeGlow}
              cx="375"
              cy="145"
              r="22"
              fill="url(#orvexaEyeGlow)"
            />
            <circle
              className={styles.eyeGlow}
              cx="452"
              cy="162"
              r="22"
              fill="url(#orvexaEyeGlow)"
            />
            <ellipse
              className={`${styles.eyelid} ${styles.eyelidLeft}`}
              cx="375"
              cy="145"
              rx="18"
              ry="14"
              fill="#07101d"
            />
            <ellipse
              className={`${styles.eyelid} ${styles.eyelidRight}`}
              cx="452"
              cy="162"
              rx="18"
              ry="14"
              fill="#07101d"
            />
          </svg>
        </div>

        <div className={styles.armLayer} aria-hidden="true">
          <Image
            alt=""
            className={styles.layer}
            draggable={false}
            fill
            priority={priority}
            sizes={sizes}
            src={roboArm}
            unoptimized
          />
        </div>
      </div>
    </div>
  );
}
