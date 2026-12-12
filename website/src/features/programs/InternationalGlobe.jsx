"use client";

import { useEffect, useRef } from "react";

const DEG_TO_RAD = Math.PI / 180;

// Detailed [lon, lat] coastline polygons for recognizable 3D continents & islands
const CONTINENT_POLYGONS = [
  // North & Central America
  [
    [-168, 66], [-165, 62], [-161, 59], [-156, 57], [-150, 60], [-141, 60],
    [-135, 57], [-130, 54], [-126, 49], [-124, 43], [-122, 37], [-117, 32],
    [-112, 27], [-106, 22], [-101, 17], [-95, 16], [-90, 14], [-85, 11],
    [-79, 9], [-77, 9], [-82, 13], [-84, 15], [-88, 18], [-87, 21],
    [-91, 21], [-96, 19], [-97, 24], [-94, 29], [-89, 30], [-85, 29],
    [-82, 26], [-80, 26], [-81, 31], [-76, 35], [-74, 40], [-70, 42],
    [-67, 45], [-61, 46], [-53, 47], [-55, 52], [-61, 56], [-66, 60],
    [-73, 62], [-79, 64], [-77, 68], [-84, 70], [-95, 72], [-108, 73],
    [-124, 72], [-138, 70], [-156, 71], [-166, 68],
  ],
  // Greenland
  [
    [-52, 60], [-44, 60], [-38, 65], [-26, 69], [-19, 75], [-20, 81],
    [-36, 83], [-56, 82], [-68, 77], [-56, 70], [-52, 64],
  ],
  // South America
  [
    [-78, 9], [-74, 11], [-68, 11], [-62, 10], [-53, 5], [-49, 0],
    [-41, -3], [-35, -6], [-36, -11], [-39, -17], [-41, -22], [-47, -26],
    [-51, -31], [-56, -35], [-62, -39], [-65, -45], [-68, -52], [-67, -55],
    [-73, -54], [-75, -46], [-72, -37], [-71, -27], [-70, -18], [-76, -13],
    [-81, -6], [-80, 1],
  ],
  // UK & Ireland
  [
    [-6, 50], [-5, 54], [-6, 58], [-2, 58], [1, 53], [1, 51], [-3, 50],
  ],
  // Continental Europe
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [7, 54], [8, 57],
    [10, 58], [6, 61], [11, 65], [18, 69], [28, 71], [39, 68], [45, 66],
    [59, 69], [60, 57], [52, 50], [45, 45], [38, 45], [32, 46], [28, 42],
    [25, 40], [23, 37], [19, 40], [17, 41], [16, 38], [13, 41], [13, 45],
    [9, 44], [5, 43], [1, 41], [-2, 37], [-6, 36],
  ],
  // Africa
  [
    [-17, 15], [-17, 22], [-12, 29], [-6, 36], [3, 37], [11, 37],
    [13, 33], [21, 32], [32, 31], [34, 27], [39, 20], [43, 12],
    [51, 12], [47, 5], [41, -1], [40, -10], [36, -19], [33, -26],
    [28, -33], [19, -35], [15, -26], [12, -16], [11, -6], [9, 4],
    [3, 6], [-7, 4], [-14, 9],
  ],
  // Madagascar
  [
    [44, -25], [47, -25], [50, -16], [49, -12], [45, -17],
  ],
  // Asia + Middle East + India + Southeast Asia
  [
    [27, 40], [35, 37], [36, 32], [35, 28], [42, 14], [50, 14],
    [59, 22], [56, 26], [50, 29], [57, 25], [64, 25], [69, 23],
    [73, 19], [76, 10], [78, 8], [81, 14], [86, 20], [90, 22],
    [94, 19], [98, 15], [100, 12], [103, 2], [104, 10], [109, 13],
    [107, 20], [114, 22], [119, 25], [122, 31], [120, 36], [122, 40],
    [126, 37], [128, 35], [130, 41], [136, 44], [141, 52], [148, 59],
    [157, 52], [163, 59], [176, 65], [174, 68], [146, 72], [116, 74],
    [103, 77], [84, 74], [69, 71], [60, 69], [58, 55], [49, 46],
    [40, 43], [33, 41],
  ],
  // Japan
  [
    [130, 31], [134, 33], [138, 35], [141, 38], [145, 44], [141, 45],
    [139, 40], [136, 37], [132, 34],
  ],
  // Indonesia & Borneo
  [
    [96, 5], [102, -1], [106, -6], [114, -8], [111, -5], [104, 1],
  ],
  [
    [109, 1], [116, 6], [118, 1], [116, -3], [111, -3],
  ],
  // Philippines
  [
    [120, 18], [123, 14], [126, 8], [123, 7], [120, 14],
  ],
  // Australia
  [
    [114, -22], [121, -18], [129, -14], [136, -12], [136, -15],
    [141, -17], [143, -11], [147, -18], [153, -26], [151, -34],
    [147, -38], [140, -38], [136, -35], [129, -32], [122, -34],
    [115, -34], [113, -27],
  ],
];

// Global learning & career destination hubs
const GLOBAL_HUBS = [
  { id: "IN", label: "INDIA", lat: 20.6, lon: 78.9, isOrigin: true },
  { id: "AE", label: "UAE", lat: 24.5, lon: 54.4 },
  { id: "SG", label: "SINGAPORE", lat: 1.35, lon: 103.8 },
  { id: "DE", label: "GERMANY", lat: 51.2, lon: 10.4 },
  { id: "GB", label: "UK", lat: 53.5, lon: -1.8 },
  { id: "US", label: "USA", lat: 39.2, lon: -96.5 },
  { id: "CA", label: "CANADA", lat: 55.0, lon: -102.0 },
  { id: "JP", label: "JAPAN", lat: 36.2, lon: 138.2 },
  { id: "AU", label: "AUSTRALIA", lat: -25.2, lon: 134.5 },
  { id: "BR", label: "BRAZIL", lat: -14.2, lon: -51.9 },
];

const COUNTRY_ARCS = [
  { from: "IN", to: "AE", phase: 0.05, speed: 0.2 },
  { from: "IN", to: "SG", phase: 0.18, speed: 0.19 },
  { from: "IN", to: "DE", phase: 0.32, speed: 0.18 },
  { from: "IN", to: "GB", phase: 0.45, speed: 0.17 },
  { from: "IN", to: "JP", phase: 0.58, speed: 0.18 },
  { from: "IN", to: "AU", phase: 0.72, speed: 0.17 },
  { from: "IN", to: "US", phase: 0.85, speed: 0.15 },
];

function latLonToUnitVector(lat, lon) {
  const phi = (90 - lat) * DEG_TO_RAD;
  const theta = (lon + 180) * DEG_TO_RAD;
  const sinPhi = Math.sin(phi);
  return {
    x: -sinPhi * Math.cos(theta),
    y: Math.cos(phi),
    z: sinPhi * Math.sin(theta),
  };
}

function rotatePoint(vec, rotY, tiltX) {
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = vec.x * cosY - vec.z * sinY;
  const z1 = vec.x * sinY + vec.z * cosY;

  const cosX = Math.cos(tiltX);
  const sinX = Math.sin(tiltX);
  const y2 = vec.y * cosX - z1 * sinX;
  const z2 = vec.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

// Subdivide coastline edges along great-circle arcs so continents wrap smoothly around the sphere
function buildSmoothContinentVectors() {
  return CONTINENT_POLYGONS.map((polygon) => {
    const vectors = [];
    for (let i = 0; i < polygon.length; i++) {
      const [lonA, latA] = polygon[i];
      const [lonB, latB] = polygon[(i + 1) % polygon.length];
      const span = Math.hypot(lonB - lonA, latB - latA);
      const segments = Math.max(1, Math.ceil(span / 3.5));
      for (let s = 0; s < segments; s++) {
        const t = s / segments;
        vectors.push(
          latLonToUnitVector(
            latA + (latB - latA) * t,
            lonA + (lonB - lonA) * t,
          ),
        );
      }
    }
    return vectors;
  });
}

// Build evenly spaced interior land points for subtle digital terrain dots over filled continents
function pointInPolygon(lon, lat, polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0];
    const yi = polygon[i][1];
    const xj = polygon[j][0];
    const yj = polygon[j][1];
    const intersects =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi || 1e-7) + xi;
    if (intersects) inside = !inside;
  }
  return inside;
}

function buildContinentGridDots() {
  const dots = [];
  for (let lat = -64; lat <= 78; lat += 6) {
    const cosLat = Math.max(0.22, Math.cos(lat * DEG_TO_RAD));
    const lonStep = 6 / cosLat;
    for (let lon = -180; lon < 180; lon += lonStep) {
      let inside = false;
      for (let p = 0; p < CONTINENT_POLYGONS.length; p++) {
        if (pointInPolygon(lon, lat, CONTINENT_POLYGONS[p])) {
          inside = true;
          break;
        }
      }
      if (inside) dots.push(latLonToUnitVector(lat, lon));
    }
  }
  return dots;
}

const SMOOTH_CONTINENTS = buildSmoothContinentVectors();
const LAND_TEXTURE_DOTS = buildContinentGridDots();

const HUB_VECTORS = Object.fromEntries(
  GLOBAL_HUBS.map((hub) => [hub.id, { ...hub, vec: latLonToUnitVector(hub.lat, hub.lon) }]),
);

const PRECOMPUTED_ARCS = COUNTRY_ARCS.map((arc) => {
  const a = HUB_VECTORS[arc.from].vec;
  const b = HUB_VECTORS[arc.to].vec;
  const steps = 34;
  const chordDist = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
  const peakBoost = 0.14 + chordDist * 0.17;
  const points = [];

  for (let s = 0; s <= steps; s++) {
    const t = s / steps;
    const lx = a.x + (b.x - a.x) * t;
    const ly = a.y + (b.y - a.y) * t;
    const lz = a.z + (b.z - a.z) * t;
    const len = Math.hypot(lx, ly, lz) || 1;
    const lift = 1 + Math.sin(t * Math.PI) * peakBoost;
    points.push({
      x: (lx / len) * lift,
      y: (ly / len) * lift,
      z: (lz / len) * lift,
    });
  }

  return { ...arc, points };
});

function drawGraticule(ctx, cx, cy, radius, rotY, tiltX) {
  ctx.strokeStyle = "rgba(110, 208, 255, 0.13)";
  ctx.lineWidth = 0.75;

  // Latitude parallels every 30°
  for (let lat = -60; lat <= 60; lat += 30) {
    let drawing = false;
    ctx.beginPath();
    for (let lon = -180; lon <= 180; lon += 6) {
      const p = rotatePoint(latLonToUnitVector(lat, lon), rotY, tiltX);
      if (p.z > 0.02) {
        const sx = cx + p.x * radius;
        const sy = cy - p.y * radius;
        if (!drawing) {
          ctx.moveTo(sx, sy);
          drawing = true;
        } else {
          ctx.lineTo(sx, sy);
        }
      } else {
        drawing = false;
      }
    }
    ctx.stroke();
  }

  // Longitude meridians every 30°
  for (let lon = -180; lon < 180; lon += 30) {
    let drawing = false;
    ctx.beginPath();
    for (let lat = -84; lat <= 84; lat += 6) {
      const p = rotatePoint(latLonToUnitVector(lat, lon), rotY, tiltX);
      if (p.z > 0.02) {
        const sx = cx + p.x * radius;
        const sy = cy - p.y * radius;
        if (!drawing) {
          ctx.moveTo(sx, sy);
          drawing = true;
        } else {
          ctx.lineTo(sx, sy);
        }
      } else {
        drawing = false;
      }
    }
    ctx.stroke();
  }
}

function drawContinents(ctx, cx, cy, radius, rotY, tiltX, isLarge) {
  // Clip cleanly inside the visible ocean sphere
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius - 0.5, 0, Math.PI * 2);
  ctx.clip();

  // Fill and stroke real continent coastlines clamped smoothly to the horizon limb
  for (let c = 0; c < SMOOTH_CONTINENTS.length; c++) {
    const poly = SMOOTH_CONTINENTS[c];
    let hasFrontPoint = false;
    ctx.beginPath();

    for (let i = 0; i < poly.length; i++) {
      const p = rotatePoint(poly[i], rotY, tiltX);
      let px = p.x;
      let py = p.y;
      if (p.z >= 0) {
        hasFrontPoint = true;
      } else {
        // Project backside points onto the spherical rim so polygons never slice straight across
        const rimLen = Math.hypot(px, py) || 1;
        px /= rimLen;
        py /= rimLen;
      }
      const sx = cx + px * radius;
      const sy = cy - py * radius;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }

    if (!hasFrontPoint) continue;
    ctx.closePath();

    ctx.fillStyle = "rgba(24, 138, 218, 0.44)";
    ctx.fill();

    ctx.strokeStyle = "rgba(128, 228, 255, 0.85)";
    ctx.lineWidth = isLarge ? 1.25 : 0.9;
    ctx.stroke();
  }

  // Crisp luminous land texture dots over visible continents
  for (let i = 0; i < LAND_TEXTURE_DOTS.length; i++) {
    const p = rotatePoint(LAND_TEXTURE_DOTS[i], rotY, tiltX);
    if (p.z <= 0.08) continue;
    const sx = cx + p.x * radius;
    const sy = cy - p.y * radius;
    ctx.fillStyle = `rgba(176, 240, 255, ${(0.22 + p.z * 0.42).toFixed(3)})`;
    ctx.fillRect(sx - 0.7, sy - 0.7, 1.4, 1.4);
  }

  ctx.restore();
}

// Shared rotation state so overlay and hero globes stay pixel-locked across handoff
const INDIA_HUB =
  GLOBAL_HUBS.find((hub) => hub.isOrigin) ?? { lat: 20.6, lon: 78.9 };
// Nudge India slightly left of center at launch so it stays in view longer
// while the globe rotates (it drifts across the centre towards the right).
const INDIA_START_OFFSET = 0.35;
// Longitude-derived angle that frames India on the front face, offset left
const INDIA_START_ROTATION = (() => {
  const indiaVector = latLonToUnitVector(INDIA_HUB.lat, INDIA_HUB.lon);
  return Math.atan2(indiaVector.x, indiaVector.z) + INDIA_START_OFFSET;
})();
const TWO_PI = Math.PI * 2;

const SHARED_GLOBE_STATE = {
  rotY: INDIA_START_ROTATION,
  orbitAngle: -Math.PI * 0.5,
  lastTickMs: 0,
  settle: null, // Smooth re-orientation back to India after the reveal handoff
};

/**
 * Eases the shared globe rotation back to the India-centered angle using the
 * shortest path. Called once the opening reveal has docked into the hero.
 */
export function alignGlobeToIndia(durationMs = 1100) {
  const from = SHARED_GLOBE_STATE.rotY;
  let delta = (INDIA_START_ROTATION - from) % TWO_PI;
  if (delta > Math.PI) delta -= TWO_PI;
  if (delta < -Math.PI) delta += TWO_PI;

  SHARED_GLOBE_STATE.settle = {
    from,
    delta,
    startMs: performance.now(),
    durationMs: Math.max(0, durationMs),
  };
}

/** Instantly re-centers the globe on India (used when the reveal is skipped). */
export function resetGlobeRotation() {
  SHARED_GLOBE_STATE.rotY = INDIA_START_ROTATION;
  SHARED_GLOBE_STATE.settle = null;
  SHARED_GLOBE_STATE.lastTickMs = 0;
}

function drawInnoknowvexRing(ctx, cx, cy, radius, orbitAngle, isLarge) {
  const ringRadius = radius * 1.12;
  const segments = [
    { text: "INNOKNOWVEX", offset: 0 },
    { text: "LEARN · BUILD · GROW", offset: Math.PI },
  ];
  const fontSize = isLarge ? 14 : 9.5;
  const charAngularStep = isLarge ? 0.088 : 0.092;

  ctx.save();
  ctx.translate(cx, cy);

  // Subtle circular orbital track around the outside of Earth
  ctx.strokeStyle = "rgba(125, 224, 255, 0.24)";
  ctx.lineWidth = isLarge ? 1.1 : 0.8;
  ctx.beginPath();
  ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.font = `800 ${fontSize}px sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let s = 0; s < segments.length; s++) {
    const { text, offset } = segments[s];
    const halfSpan = ((text.length - 1) * charAngularStep) * 0.5;
    const isBrand = s === 0;

    for (let i = 0; i < text.length; i++) {
      const angle = orbitAngle + offset - halfSpan + i * charAngularStep;
      const tx = Math.cos(angle) * ringRadius;
      const ty = Math.sin(angle) * ringRadius;

      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(angle + Math.PI * 0.5);

      ctx.lineWidth = isLarge ? 2.4 : 1.5;
      ctx.strokeStyle = "rgba(3, 18, 40, 0.85)";
      ctx.strokeText(text[i], 0, 0);

      ctx.shadowColor = isBrand
        ? "rgba(125, 224, 255, 0.72)"
        : "rgba(56, 189, 248, 0.35)";
      ctx.shadowBlur = isBrand ? (isLarge ? 9 : 5) : 3;
      ctx.fillStyle = isBrand
        ? "rgba(240, 249, 255, 0.96)"
        : "rgba(165, 226, 255, 0.72)";
      ctx.fillText(text[i], 0, 0);
      ctx.restore();
    }
  }

  ctx.restore();
}

/**
 * Renders a real spinning 3D Earth globe on Canvas with filled continents,
 * crisp coastlines, graticule grid, INNOKNOWVEX orbital ring, and network transfer comets.
 */
export default function InternationalGlobe({
  size = 320,
  showLabels = true,
  showBrandBand = true,
  spinSpeed = 0.28,
  className = "",
}) {
  const canvasRef = useRef(null);
  const spinSpeedRef = useRef(spinSpeed);
  const dragRef = useRef({ active: false, lastX: 0 });

  useEffect(() => {
    spinSpeedRef.current = spinSpeed;
  }, [spinSpeed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);

    const cx = size * 0.5;
    const cy = size * 0.5;
    const radius = size * 0.38;
    const tiltX = 0.3;
    const isLarge = size >= 280;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    if (!SHARED_GLOBE_STATE.lastTickMs) {
      SHARED_GLOBE_STATE.lastTickMs = performance.now();
    }

    const drawFrame = (now) => {
      const elapsedSinceTick = (now - SHARED_GLOBE_STATE.lastTickMs) / 1000;
      const settle = SHARED_GLOBE_STATE.settle;

      if (settle) {
        const progress = settle.durationMs > 0
          ? Math.min(1, (now - settle.startMs) / settle.durationMs)
          : 1;
        const eased = 1 - Math.pow(1 - progress, 3);
        SHARED_GLOBE_STATE.rotY = settle.from + settle.delta * eased;
        SHARED_GLOBE_STATE.lastTickMs = now;
        if (progress >= 1) SHARED_GLOBE_STATE.settle = null;
      } else if (!reducedMotion && !dragRef.current.active && elapsedSinceTick > 0.004) {
        const dt = Math.min(0.05, elapsedSinceTick);
        SHARED_GLOBE_STATE.rotY -= spinSpeedRef.current * dt;
        SHARED_GLOBE_STATE.orbitAngle += 0.22 * dt;
        SHARED_GLOBE_STATE.lastTickMs = now;
      }

      const rotY = SHARED_GLOBE_STATE.rotY;
      const orbitAngle = SHARED_GLOBE_STATE.orbitAngle;
      const elapsedSec = now * 0.001;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      // Outer atmospheric corona
      const haloGrad = ctx.createRadialGradient(
        cx - radius * 0.2,
        cy - radius * 0.2,
        radius * 0.4,
        cx,
        cy,
        radius * 1.38,
      );
      haloGrad.addColorStop(0, "rgba(56, 189, 248, 0.26)");
      haloGrad.addColorStop(0.68, "rgba(14, 165, 233, 0.14)");
      haloGrad.addColorStop(1, "rgba(6, 24, 48, 0)");
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.38, 0, Math.PI * 2);
      ctx.fill();

      // Lit 3D oceanic sphere
      const oceanGrad = ctx.createRadialGradient(
        cx - radius * 0.36,
        cy - radius * 0.34,
        radius * 0.1,
        cx,
        cy,
        radius,
      );
      oceanGrad.addColorStop(0, "#1d6fb8");
      oceanGrad.addColorStop(0.5, "#0a366b");
      oceanGrad.addColorStop(0.88, "#051b3b");
      oceanGrad.addColorStop(1, "#031026");
      ctx.fillStyle = oceanGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      drawGraticule(ctx, cx, cy, radius, rotY, tiltX);
      drawContinents(ctx, cx, cy, radius, rotY, tiltX, isLarge);

      // Specular glass highlight & atmospheric Fresnel rim
      const rimGrad = ctx.createRadialGradient(cx, cy, radius * 0.72, cx, cy, radius);
      rimGrad.addColorStop(0, "rgba(125, 211, 252, 0)");
      rimGrad.addColorStop(1, "rgba(125, 224, 255, 0.36)");
      ctx.fillStyle = rimGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(147, 230, 255, 0.6)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Base country-to-country routes + clean traveling cyan beams launching from India
      const hubArrivalBoost = {};
      for (let i = 0; i < PRECOMPUTED_ARCS.length; i++) {
        const arc = PRECOMPUTED_ARCS[i];
        const projected = arc.points.map((pt) => {
          const p = rotatePoint(pt, rotY, tiltX);
          return {
            sx: cx + p.x * radius,
            sy: cy - p.y * radius,
            z: p.z,
          };
        });

        ctx.lineCap = "round";
        for (let s = 0; s < projected.length - 1; s++) {
          const p0 = projected[s];
          const p1 = projected[s + 1];
          const avgZ = (p0.z + p1.z) * 0.5;
          if (avgZ < -0.1) continue;
          const visibility = Math.max(0.08, Math.min(1, (avgZ + 0.1) / 1.05));
          ctx.strokeStyle = `rgba(72, 188, 248, ${(visibility * 0.28).toFixed(3)})`;
          ctx.lineWidth = avgZ > 0 ? 1.2 : 0.65;
          ctx.beginPath();
          ctx.moveTo(p0.sx, p0.sy);
          ctx.lineTo(p1.sx, p1.sy);
          ctx.stroke();
        }

        // Progressive cyan data stream traveling from India outward to destination country
        if (!reducedMotion) {
          const headT = (elapsedSec * arc.speed + arc.phase) % 1;
          const beamHead = Math.min(1, headT * 1.15);
          const beamTail = Math.max(0, beamHead - 0.34);
          const startIdx = Math.floor(beamTail * (projected.length - 1));
          const endIdx = Math.ceil(beamHead * (projected.length - 1));

          for (let s = startIdx; s < endIdx; s++) {
            const p0 = projected[s];
            const p1 = projected[s + 1];
            const avgZ = (p0.z + p1.z) * 0.5;
            if (avgZ < -0.05) continue;
            const localT = (s - startIdx) / Math.max(1, endIdx - startIdx);
            const alpha = (0.25 + localT * 0.7) * Math.min(1, (avgZ + 0.2) / 0.8);
            ctx.strokeStyle = `rgba(147, 238, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = isLarge ? 1.8 + localT * 1.1 : 1.3 + localT * 0.7;
            ctx.beginPath();
            ctx.moveTo(p0.sx, p0.sy);
            ctx.lineTo(p1.sx, p1.sy);
            ctx.stroke();
          }

          // Smooth glowing wavefront dot (cool ice-cyan, no firework sparks)
          const exactIdx = beamHead * (projected.length - 1);
          const idx0 = Math.floor(exactIdx);
          const idx1 = Math.min(projected.length - 1, idx0 + 1);
          const frac = exactIdx - idx0;
          const a = projected[idx0];
          const b = projected[idx1];
          const pz = a.z + (b.z - a.z) * frac;
          if (pz > 0) {
            const px = a.sx + (b.sx - a.sx) * frac;
            const py = a.sy + (b.sy - a.sy) * frac;
            ctx.fillStyle = "#e0f7ff";
            ctx.shadowColor = "#38bdf8";
            ctx.shadowBlur = isLarge ? 9 : 6;
            ctx.beginPath();
            ctx.arc(px, py, isLarge ? 2.5 : 1.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          }

          if (beamHead > 0.84) {
            hubArrivalBoost[arc.to] = Math.max(
              hubArrivalBoost[arc.to] || 0,
              1 - Math.abs(beamHead - 0.94) / 0.14,
            );
          }
        }
      }

      // Country destination nodes lighting up as streams arrive from India
      const placedLabels = [];
      for (let i = 0; i < GLOBAL_HUBS.length; i++) {
        const hub = HUB_VECTORS[GLOBAL_HUBS[i].id];
        const p = rotatePoint(hub.vec, rotY, tiltX);
        if (p.z < -0.02) continue;

        const sx = cx + p.x * radius;
        const sy = cy - p.y * radius;
        const alpha = Math.min(1, (p.z + 0.02) / 0.55);
        const arrival = Math.max(0, hubArrivalBoost[hub.id] || 0);
        const breathe = 0.65 + 0.35 * Math.sin(elapsedSec * 2.1 + i * 0.7);

        // Soft halo ring (widens gently when a beam from India arrives)
        ctx.strokeStyle = hub.isOrigin
          ? `rgba(165, 243, 252, ${(0.72 * breathe * alpha).toFixed(3)})`
          : `rgba(103, 224, 255, ${((0.35 * breathe + arrival * 0.55) * alpha).toFixed(3)})`;
        ctx.lineWidth = hub.isOrigin ? 1.6 : 1.2 + arrival * 0.8;
        ctx.beginPath();
        ctx.arc(
          sx,
          sy,
          (hub.isOrigin ? 8 : 5 + arrival * 4.5),
          0,
          Math.PI * 2,
        );
        ctx.stroke();

        // Crisp center node
        ctx.fillStyle = hub.isOrigin || arrival > 0.25 ? "#ffffff" : "#9be9ff";
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = hub.isOrigin ? 9 : 5 + arrival * 6;
        ctx.beginPath();
        ctx.arc(sx, sy, hub.isOrigin ? 3.8 : 2.5 + arrival * 1.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        if (showLabels && p.z > 0.36) {
          const tooClose = placedLabels.some(
            (pt) => Math.abs(pt.x - sx) < 42 && Math.abs(pt.y - sy) < 16,
          );
          if (!tooClose) {
            placedLabels.push({ x: sx, y: sy });
            ctx.font = `800 ${isLarge ? 9.5 : 8}px sans-serif`;
            ctx.fillStyle = hub.isOrigin
              ? `rgba(255, 224, 130, ${(alpha * 0.96).toFixed(3)})`
              : `rgba(232, 247, 255, ${(alpha * 0.92).toFixed(3)})`;
            ctx.fillText(hub.label, sx + 7, sy + 3);
          }
        }
      }

      if (showBrandBand) {
        drawInnoknowvexRing(ctx, cx, cy, radius, orbitAngle, isLarge);
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [showBrandBand, showLabels, size]);

  const handlePointerDown = (event) => {
    SHARED_GLOBE_STATE.settle = null;
    dragRef.current = { active: true, lastX: event.clientX };
  };

  const handlePointerMove = (event) => {
    if (!dragRef.current.active) return;
    const dx = event.clientX - dragRef.current.lastX;
    dragRef.current.lastX = event.clientX;
    SHARED_GLOBE_STATE.rotY -= dx * 0.008;
  };

  const stopDrag = () => {
    dragRef.current.active = false;
  };

  return (
    <canvas
      aria-hidden="true"
      className={className}
      onPointerCancel={stopDrag}
      onPointerDown={handlePointerDown}
      onPointerLeave={stopDrag}
      onPointerMove={handlePointerMove}
      onPointerUp={stopDrag}
      ref={canvasRef}
      style={{ width: size, height: size, touchAction: "pan-y" }}
    />
  );
}
