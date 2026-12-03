"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./OrvexaRobotGesture.module.css";

const VERTEX_SHADER_SOURCE = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = vec2((aPos.x + 1.0) * 0.5, 1.0 - (aPos.y + 1.0) * 0.5);
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER_SOURCE = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif
  uniform sampler2D uTex;
  uniform float uGlow;
  varying vec2 vUv;

  void main() {
    if (vUv.x > 0.85 && vUv.y > 0.88) {
      gl_FragColor = vec4(0.0);
      return;
    }

    vec4 tex = texture2D(uTex, vUv);
    float r = tex.r;
    float g = tex.g;
    float b = tex.b;

    float maxRB = max(r, b);
    float greenExcess = g - maxRB;
    float greenRatio = greenExcess / max(g, 0.08);

    float alpha = 1.0;
    if (g > 0.16 && greenExcess > 0.075) {
      float alphaRatio = 1.0 - smoothstep(0.20, 0.38, greenRatio);
      float alphaExcess = 1.0 - smoothstep(0.075, 0.20, greenExcess);
      alpha = max(alphaRatio, alphaExcess);
    }

    if (greenExcess > 0.015) {
      float spill = smoothstep(0.015, 0.14, greenExcess);
      g = mix(g, maxRB, spill * 0.94);

      float minC = min(r, min(g, b));
      float maxC = max(r, max(g, b));
      if (minC > 0.35 && (maxC - minC) < 0.25) {
        float luma = r * 0.2126 + g * 0.7152 + b * 0.0722;
        float mixAmt = smoothstep(0.35, 0.72, minC) * spill * 0.65;
        float whiteShell = min(1.0, luma * 1.04);
        r = mix(r, whiteShell, mixAmt);
        g = mix(g, whiteShell, mixAmt);
        b = mix(b, whiteShell, mixAmt);
      }
    }

    // Smooth elliptical LED eye-glow boost strictly on saturated cyan eye pixels
    vec2 dv = (vUv - vec2(0.50, 0.21)) / vec2(0.11, 0.055);
    float visorFalloff = 1.0 - smoothstep(0.55, 1.0, dot(dv, dv));
    if (alpha > 0.5 && visorFalloff > 0.01) {
      float cyanChroma = min(b - r, g - r);
      if (cyanChroma > 0.14 && b > 0.35) {
        float boost = uGlow * visorFalloff * smoothstep(0.14, 0.45, cyanChroma);
        r = mix(r, min(1.0, r + 0.24), boost * 0.45);
        g = min(1.0, g + 0.18 * boost);
        b = min(1.0, b + 0.24 * boost);
      } else if (max(r, max(g, b)) < 0.16 && greenExcess < 0.05) {
        float halo = 0.0;
        vec2 o1 = vec2(0.004, 0.006);
        vec4 s1 = texture2D(uTex, vUv + vec2(o1.x, 0.0));
        vec4 s2 = texture2D(uTex, vUv - vec2(o1.x, 0.0));
        vec4 s3 = texture2D(uTex, vUv + vec2(0.0, o1.y));
        vec4 s4 = texture2D(uTex, vUv - vec2(0.0, o1.y));
        halo += smoothstep(0.40, 0.85, s1.b) * smoothstep(0.12, 0.35, s1.b - s1.r);
        halo += smoothstep(0.40, 0.85, s2.b) * smoothstep(0.12, 0.35, s2.b - s2.r);
        halo += smoothstep(0.40, 0.85, s3.b) * smoothstep(0.12, 0.35, s3.b - s3.r);
        halo += smoothstep(0.40, 0.85, s4.b) * smoothstep(0.12, 0.35, s4.b - s4.r);
        float glowStrength = clamp(halo / 3.2, 0.0, 1.0) * uGlow * visorFalloff * 0.38;
        r = min(1.0, r + glowStrength * 0.10);
        g = min(1.0, g + glowStrength * 0.72);
        b = min(1.0, b + glowStrength * 1.0);
      }
    }

    gl_FragColor = vec4(r * alpha, g * alpha, b * alpha, alpha);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function initWebGLKeyer(canvas) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    powerPreference: "high-performance",
  });
  if (!gl) return null;

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
  if (!vs || !fs) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const posLoc = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  const glowLoc = gl.getUniformLocation(program, "uGlow");

  return {
    render(video, glow = 0.5) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (glowLoc) gl.uniform1f(glowLoc, glow);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    dispose() {
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function init2DKeyer(canvas) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  return {
    render(video, glow = 0.5) {
      const { width, height } = canvas;
      ctx.drawImage(video, 0, 0, width, height);
      const frame = ctx.getImageData(0, 0, width, height);
      const pixels = frame.data;
      const wmMinX = Math.floor(width * 0.85);
      const wmMinY = Math.floor(height * 0.88);

      for (let y = 0; y < height; y += 1) {
        const uvY = y / height;
        const dy = (uvY - 0.21) / 0.055;
        for (let x = 0; x < width; x += 1) {
          const i = (y * width + x) * 4;
          if (x > wmMinX && y > wmMinY) {
            pixels[i + 3] = 0;
            continue;
          }

          let r = pixels[i] / 255;
          let g = pixels[i + 1] / 255;
          let b = pixels[i + 2] / 255;
          const rawG = g;

          const maxRB = Math.max(r, b);
          const greenExcess = g - maxRB;

          let alpha = 1;
          if (rawG > 0.16 && greenExcess > 0.075) {
            const greenRatio = greenExcess / Math.max(rawG, 0.08);
            const alphaRatio = 1 - smoothstep(0.2, 0.38, greenRatio);
            const alphaExcess = 1 - smoothstep(0.075, 0.2, greenExcess);
            alpha = Math.max(alphaRatio, alphaExcess);
          }

          if (greenExcess > 0.015) {
            const spill = smoothstep(0.015, 0.14, greenExcess);
            g = g + (maxRB - g) * (spill * 0.94);

            const minC = Math.min(r, g, b);
            const maxC = Math.max(r, g, b);
            if (minC > 0.35 && maxC - minC < 0.25) {
              const luma = r * 0.2126 + g * 0.7152 + b * 0.0722;
              const mixAmt = smoothstep(0.35, 0.72, minC) * spill * 0.65;
              const whiteShell = Math.min(1, luma * 1.04);
              r += (whiteShell - r) * mixAmt;
              g += (whiteShell - g) * mixAmt;
              b += (whiteShell - b) * mixAmt;
            }
          }

          if (alpha > 0.5) {
            const dx = (x / width - 0.5) / 0.11;
            const visorFalloff = 1 - smoothstep(0.55, 1, dx * dx + dy * dy);
            const cyanChroma = Math.min(b - r, g - r);
            if (visorFalloff > 0.01 && cyanChroma > 0.14 && b > 0.35) {
              const boost = glow * visorFalloff * smoothstep(0.14, 0.45, cyanChroma);
              r += (Math.min(1, r + 0.24) - r) * (boost * 0.45);
              g = Math.min(1, g + 0.18 * boost);
              b = Math.min(1, b + 0.24 * boost);
            }
          }

          pixels[i] = Math.round(r * 255);
          pixels[i + 1] = Math.round(g * 255);
          pixels[i + 2] = Math.round(b * 255);
          pixels[i + 3] = Math.round(alpha * 255);
        }
      }

      ctx.putImageData(frame, 0, 0);
    },
    dispose() {},
  };
}

const CLIP_START_TIME = 1.05;

function getEyeGlowLevel(currentTime) {
  const wave = 0.5 - 0.5 * Math.cos(currentTime * Math.PI * 1.15);
  return 0.25 + 0.75 * wave;
}

/**
 * Renders the animated full-body ORVEXA robot video with hardware-accelerated
 * studio chroma-key transparency and pulsing cyan visor glow.
 */
export default function OrvexaRobotGesture({ className = "" }) {
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!stage || !video || !canvas) return undefined;

    const keyer = initWebGLKeyer(canvas) || init2DKeyer(canvas);
    if (!keyer) return undefined;

    let rafId = null;
    let vfcId = null;
    let isDisposed = false;
    let isVisible = true;
    let hasPaintedFirstFrame = false;
    let lastDrawTime = 0;

    const syncCanvasDimensions = () => {
      if (!video.videoWidth || !video.videoHeight) return;
      const targetHeight = Math.min(1280, video.videoHeight);
      const targetWidth = Math.round((video.videoWidth / video.videoHeight) * targetHeight);
      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }
    };

    const drawCurrentFrame = () => {
      if (isDisposed || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
      if (video.currentTime < CLIP_START_TIME - 0.04) {
        if (!video.seeking) {
          video.currentTime = CLIP_START_TIME;
        }
        return;
      }
      if (Number.isFinite(video.duration) && video.currentTime >= video.duration - 0.06) {
        video.currentTime = CLIP_START_TIME;
      }
      syncCanvasDimensions();
      keyer.render(video, getEyeGlowLevel(video.currentTime));
      if (!hasPaintedFirstFrame) {
        hasPaintedFirstFrame = true;
        setIsReady(true);
      }
    };

    const startVideo = () => {
      if (isDisposed || !isVisible || document.visibilityState === "hidden") return;
      if (video.readyState >= HTMLMediaElement.HAVE_METADATA && video.currentTime < CLIP_START_TIME - 0.04) {
        video.currentTime = CLIP_START_TIME;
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
      if (isDisposed || !isVisible) return;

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

    const handleLoadedMetadata = () => {
      if (video.currentTime < CLIP_START_TIME) {
        video.currentTime = CLIP_START_TIME;
      }
    };

    const handleLoadedData = () => {
      if (video.currentTime < CLIP_START_TIME - 0.04) {
        video.currentTime = CLIP_START_TIME;
        return;
      }
      syncCanvasDimensions();
      drawCurrentFrame();
      startVideo();
    };

    const handleSeeked = () => {
      drawCurrentFrame();
      startVideo();
    };

    const handleEnded = () => {
      video.currentTime = CLIP_START_TIME;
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
    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("seeked", handleSeeked);
    video.addEventListener("ended", handleEnded);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
      handleLoadedMetadata();
    }
    startVideo();
    scheduleNextFrame();

    return () => {
      isDisposed = true;
      observer?.disconnect();
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("seeked", handleSeeked);
      video.removeEventListener("ended", handleEnded);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      stopLoop();
      keyer.dispose();
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className={`${styles.stage} ${className}`.trim()}
      data-ready={isReady}
    >
      <div className={styles.floorShadow} aria-hidden="true" />
      <video
        ref={videoRef}
        aria-hidden="true"
        className={styles.videoSource}
        controlsList="nodownload noremoteplayback"
        disablePictureInPicture
        muted
        playsInline
        preload="auto"
      >
        <source src="/orvexa/orvexa-robo.mp4" type="video/mp4" />
      </video>
      <canvas
        ref={canvasRef}
        aria-label="Animated ORVEXA AI robot waving hello and giving a thumbs-up"
        className={styles.videoCanvas}
        height="1280"
        role="img"
        width="720"
      />
    </div>
  );
}
