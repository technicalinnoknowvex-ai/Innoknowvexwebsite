import Image from "next/image";
import roboBody from "../../assets/images/orvexa/orvexa-robo-body.png";
import roboHead from "../../assets/images/orvexa/orvexa-robo-head.png";
import roboThumbArm from "../../assets/images/orvexa/orvexa-robo-arm.png";
import roboWaveArm from "../../assets/images/orvexa/orvexa-robo-wave-arm.png";
import styles from "./OrvexaRobotGesture.module.css";

/**
 * Renders the studio-cutout ORVEXA mascot performing expressive "Hi" wave,
 * thumbs-up, head-nod, breathing, and blinking visor eye gestures.
 */
export default function OrvexaRobotGesture({
  className = "",
  priority = false,
  sizes = "(max-width: 700px) 80vw, 38vw",
}) {
  return (
    <div
      aria-label="Friendly ORVEXA AI robot waving hello and giving a thumbs-up gesture"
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
            viewBox="0 0 900 1300"
          >
            <defs>
              <radialGradient id="orvexaEyeGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#9cf4ff" stopOpacity="0.85" />
                <stop offset="55%" stopColor="#1bc4ff" stopOpacity="0.36" />
                <stop offset="100%" stopColor="#1bc4ff" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle
              className={styles.eyeGlow}
              cx="471"
              cy="176"
              r="28"
              fill="url(#orvexaEyeGlow)"
            />
            <circle
              className={styles.eyeGlow}
              cx="568"
              cy="198"
              r="28"
              fill="url(#orvexaEyeGlow)"
            />
            <ellipse
              className={styles.eyelid}
              cx="471"
              cy="176"
              rx="22"
              ry="17"
              fill="#07101d"
            />
            <ellipse
              className={styles.eyelid}
              cx="568"
              cy="198"
              rx="22"
              ry="17"
              fill="#07101d"
            />
          </svg>
        </div>

        <div className={styles.thumbArmLayer} aria-hidden="true">
          <Image
            alt=""
            className={styles.layer}
            draggable={false}
            fill
            priority={priority}
            sizes={sizes}
            src={roboThumbArm}
            unoptimized
          />
        </div>

        <div className={styles.waveArmLayer} aria-hidden="true">
          <Image
            alt=""
            className={styles.layer}
            draggable={false}
            fill
            priority={priority}
            sizes={sizes}
            src={roboWaveArm}
            unoptimized
          />
        </div>
      </div>
    </div>
  );
}
