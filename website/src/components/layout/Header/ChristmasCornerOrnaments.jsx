import styles from "./ChristmasCornerOrnaments.module.css";

function OrnamentCluster({ side }) {
  const redGradId = `christmas-red-ball-${side}`;
  const whiteGradId = `christmas-white-ball-${side}`;
  const goldCapId = `christmas-gold-cap-${side}`;
  const greenBoxId = `christmas-green-box-${side}`;
  const redRibbonId = `christmas-red-ribbon-${side}`;

  const isRight = side === "right";

  // Left corner: red ball -> long green gift -> white ball (matching reference).
  // Right corner mirrors the arrangement cleanly along the right edge.
  const redX = isRight ? 92 : 20;
  const giftX = isRight ? 58 : 54;
  const whiteX = isRight ? 22 : 90;

  return (
    <svg
      className={`${styles.cluster} ${isRight ? styles.right : styles.left}`}
      viewBox="0 0 114 96"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={redGradId} cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#ff7b85" />
          <stop offset="45%" stopColor="#e11d2e" />
          <stop offset="85%" stopColor="#a30d1b" />
          <stop offset="100%" stopColor="#720712" />
        </radialGradient>

        <radialGradient id={whiteGradId} cx="34%" cy="26%" r="74%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="56%" stopColor="#f2f5fa" />
          <stop offset="86%" stopColor="#cfd7e3" />
          <stop offset="100%" stopColor="#aeb9c9" />
        </radialGradient>

        <linearGradient id={goldCapId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c48a1c" />
          <stop offset="45%" stopColor="#f8d86e" />
          <stop offset="100%" stopColor="#b17812" />
        </linearGradient>

        <linearGradient id={greenBoxId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#28ab4d" />
          <stop offset="60%" stopColor="#168335" />
          <stop offset="100%" stopColor="#0d5b23" />
        </linearGradient>

        <linearGradient id={redRibbonId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fb495b" />
          <stop offset="55%" stopColor="#dc1c33" />
          <stop offset="100%" stopColor="#9f0f20" />
        </linearGradient>
      </defs>

      {/* Glossy red bauble */}
      <g className={styles.swayRed} style={{ transformOrigin: `${redX}px 0px` }}>
        <line
          x1={redX}
          y1="0"
          x2={redX}
          y2="20"
          stroke="#cbd5e1"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <rect x={redX - 4} y="20" width="8" height="4.8" rx="1.2" fill={`url(#${goldCapId})`} />
        <circle cx={redX} cy="37" r="13" fill={`url(#${redGradId})`} />
        <ellipse
          cx={redX - 4.4}
          cy="32"
          rx="3.4"
          ry="2.6"
          transform={`rotate(-28 ${redX - 4.4} 32)`}
          fill="#ffffff"
          opacity="0.86"
        />
      </g>

      {/* Wrapped green gift box with red bow */}
      <g className={styles.swayGift} style={{ transformOrigin: `${giftX}px 0px` }}>
        <line
          x1={giftX}
          y1="0"
          x2={giftX}
          y2="48"
          stroke="#cbd5e1"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        {/* Red ribbon bow on top */}
        <path
          d={`M ${giftX} 51 C ${giftX - 5} 43, ${giftX - 13} 45, ${giftX - 8} 51.5 C ${giftX - 5.5} 54.2, ${giftX - 1.5} 52.5, ${giftX} 51 Z`}
          fill="none"
          stroke={`url(#${redRibbonId})`}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={`M ${giftX} 51 C ${giftX + 5} 43, ${giftX + 13} 45, ${giftX + 8} 51.5 C ${giftX + 5.5} 54.2, ${giftX + 1.5} 52.5, ${giftX} 51 Z`}
          fill="none"
          stroke={`url(#${redRibbonId})`}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Gift box body */}
        <rect
          x={giftX - 13}
          y="52.5"
          width="26"
          height="26"
          rx="4.8"
          fill={`url(#${greenBoxId})`}
        />
        {/* Vertical & horizontal red ribbon cross */}
        <rect x={giftX - 2.6} y="52.5" width="5.2" height="26" fill={`url(#${redRibbonId})`} />
        <rect x={giftX - 13} y="62.9" width="26" height="5.2" fill={`url(#${redRibbonId})`} />
        <circle cx={giftX} cy="51.8" r="2.2" fill="#e11d34" />
      </g>

      {/* Glossy white pearl bauble */}
      <g className={styles.swayWhite} style={{ transformOrigin: `${whiteX}px 0px` }}>
        <line
          x1={whiteX}
          y1="0"
          x2={whiteX}
          y2="25"
          stroke="#cbd5e1"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <rect x={whiteX - 4} y="25" width="8" height="4.8" rx="1.2" fill={`url(#${goldCapId})`} />
        <circle cx={whiteX} cy="41.5" r="12.5" fill={`url(#${whiteGradId})`} />
        <ellipse
          cx={whiteX - 4.2}
          cy="36.5"
          rx="3"
          ry="2.2"
          transform={`rotate(-28 ${whiteX - 4.2} 36.5)`}
          fill="#ffffff"
          opacity="0.95"
        />
      </g>
    </svg>
  );
}

/**
 * Renders festive hanging Christmas gifts and baubles on the top-left and
 * top-right corners directly beneath the navigation bar.
 */
export default function ChristmasCornerOrnaments() {
  return (
    <div className={styles.corners} aria-hidden="true">
      <OrnamentCluster side="left" />
      <OrnamentCluster side="right" />
    </div>
  );
}
