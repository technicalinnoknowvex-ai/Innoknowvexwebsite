"use client";

import Link from "next/link";
import Image from "next/image";
import orbitImage from "./assets/orbit-transparent.webp";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowUp, FileText, Menu, MessageSquare, Mic, Play, Plus, Sparkles, Square, X, Volume2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import styles from "./Orvexa.module.css";
import ResumeStudio from "./resume/ResumeStudio";
import {
  followUpPrompts,
  isLikelySpeechEcho,
  prepareSpeechText,
} from "./orvexa-interactions.mjs";

const EMPTY_PROFILE = {
  current_status: "",
  education_level: "",
  skills: [],
  learning_skills: [],
  projects: [],
  experience: [],
  interests: [],
  goals: [],
  ai_personalization_consent: false,
  ai_personalization_consent_provider: null,
  onboarding_completed: false,
};
const ORVEXA_RETURN_PATH = "/orvexa?openChat=1";

function profileToDraft(profile = EMPTY_PROFILE) {
  return {
    current_status: profile.current_status || "",
    education_level: profile.education_level || "",
    skills: (profile.skills || []).join("\n"),
    learning_skills: (profile.learning_skills || []).join("\n"),
    projects: (profile.projects || [])
      .map((project) => [project.title, project.description || "", (project.technologies || []).join(", "), project.url || ""].join(" | "))
      .join("\n"),
    experience: (profile.experience || [])
      .map((item) => [item.role, item.organization || "", item.description || "", item.startDate || "", item.endDate || ""].join(" | "))
      .join("\n"),
    interests: (profile.interests || []).join("\n"),
    goals: (profile.goals || []).join("\n"),
    ai_personalization_consent:
      profile.ai_personalization_consent === true &&
      profile.ai_personalization_consent_provider === "groq",
  };
}

function parseList(value) {
  return value.split(/[\n,]/).map((item) => item.trim()).filter(Boolean);
}

function draftToProfile(draft) {
  const projectRows = draft.projects.split("\n").map((row) => row.trim()).filter(Boolean);
  const experienceRows = draft.experience.split("\n").map((row) => row.trim()).filter(Boolean);

  return {
    current_status: draft.current_status,
    education_level: draft.education_level.trim() || null,
    skills: parseList(draft.skills),
    learning_skills: parseList(draft.learning_skills),
    projects: projectRows.map((row) => {
      const [projectTitle, projectDescription = "", technologies = "", url = ""] =
        row.split("|").map((part) => part.trim());
      return {
        title: projectTitle,
        description: projectDescription,
        technologies: parseList(technologies),
        url,
      };
    }),
    experience: experienceRows.map((row) => {
      const [role, organization = "", description = "", startDate = "", endDate = ""] =
        row.split("|").map((part) => part.trim());
      return { role, organization, description, startDate, endDate };
    }),
    interests: parseList(draft.interests),
    goals: parseList(draft.goals),
    ai_personalization_consent: draft.ai_personalization_consent,
    onboarding_completed: true,
  };
}

function OrbitMark({ className = "" }) {
  return <Image src={orbitImage} alt="" aria-hidden="true" width={96} height={72} className={className} draggable={false} onContextMenu={(event) => event.preventDefault()} onDragStart={(event) => event.preventDefault()} unoptimized />;
}

function getBestVoice() {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || !voices.length) return null;

  const naturalFemale = voices.find((voice) =>
    /natural|neural|online/i.test(voice.name) &&
    /en/i.test(voice.lang) &&
    /female|girl|jenny|aria|sonia|neerja/i.test(voice.name),
  );
  if (naturalFemale) return naturalFemale;

  const anyNatural = voices.find((voice) =>
    /natural|neural|online/i.test(voice.name) && /en/i.test(voice.lang),
  );
  if (anyNatural) return anyNatural;

  const googleOrApple = voices.find((voice) =>
    /google|samantha|karen|victoria|moira|serena/i.test(voice.name) && /en/i.test(voice.lang),
  );
  if (googleOrApple) return googleOrApple;

  const english = voices.find((voice) => /^en[-_]/i.test(voice.lang));
  if (english) return english;

  return voices[0];
}

export default function OrvexaPage({
  Header,
  authApi,
  assistantApi,
  getAccessToken,
}) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [canPlayGreeting, setCanPlayGreeting] = useState(false);
  const [stage, setStage] = useState("intro");
  const stuntEnabled = true;
  const [robotMode, setRobotMode] = useState("idle");
  const [draft, setDraft] = useState("");
  const [notice, setNotice] = useState("");
  const [messages, setMessages] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [loadingConversationId, setLoadingConversationId] = useState(null);
  const [historyError, setHistoryError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isVoiceSessionActive, setIsVoiceSessionActive] = useState(false);
  const [voiceSessionStatus, setVoiceSessionStatus] = useState("idle");
  const [voiceTranscriptPreview, setVoiceTranscriptPreview] = useState("");
  const [speakingMessageId, setSpeakingMessageId] = useState(null);
  const [profileStatus, setProfileStatus] = useState("loading");
  const [profileError, setProfileError] = useState("");
  const [profile, setProfile] = useState(EMPTY_PROFILE);
  const [profileDraft, setProfileDraft] = useState(profileToDraft());
  const [profileStep, setProfileStep] = useState(0);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [skipProfileSetup, setSkipProfileSetup] = useState(false);
  const [studioMode, setStudioMode] = useState("chat");
  const [currentUser, setCurrentUser] = useState(null);
  const launchRef = useRef(null);
  const closeRef = useRef(null);
  const inputRef = useRef(null);
  const voiceOrbRef = useRef(null);
  const conversationRef = useRef(null);
  const audioRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const sideCanvasRef = useRef(null);
  const stuntVideoRef = useRef(null);
  const helloVideoRef = useRef(null);
  const helloStartedRef = useRef(false);
  const stuntPlayingRef = useRef(false);
  const openingStuntPendingRef = useRef(false);
  const openingStuntPlayingRef = useRef(false);
  const returnedToChatRef = useRef(false);
  const stageRef = useRef("intro");
  const recognitionRef = useRef(null);
  const speechUtteranceRef = useRef(null);
  const voiceModeActiveRef = useRef(false);
  const voiceCaptureRef = useRef(null);
  const voiceTranscriptRef = useRef("");
  const voiceInterimRef = useRef("");
  const voiceRecognitionFailedRef = useRef(false);
  const voiceBargeInRef = useRef(false);
  const voiceSpokenTextRef = useRef("");
  const voiceRestartTimerRef = useRef(null);
  const voiceSilenceTimerRef = useRef(null);
  const voiceBargeInTimerRef = useRef(null);
  const voiceSpeechStartTimeRef = useRef(0);
  const mediaStreamRef = useRef(null);

  const stopVoiceOutput = useCallback(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (voiceBargeInTimerRef.current) {
      window.clearTimeout(voiceBargeInTimerRef.current);
      voiceBargeInTimerRef.current = null;
    }
    speechUtteranceRef.current = null;
    voiceSpokenTextRef.current = "";
    setSpeakingMessageId(null);
  }, []);

  const speakMessage = useCallback((messageId, content) => {
    if (typeof window === "undefined" || !window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      setNotice("Spoken replies are not available in this browser.");
      return;
    }
    stopVoiceOutput();
    const text = prepareSpeechText(content);
    if (!text) {
      setNotice("There isn’t any text in that reply to read aloud.");
      return;
    }
    voiceSpokenTextRef.current = text;
    const utterance = new window.SpeechSynthesisUtterance(text);
    const voice = getBestVoice();
    if (voice) utterance.voice = voice;
    utterance.rate = 1.0;
    utterance.pitch = 1.04;

    utterance.onstart = () => {
      setSpeakingMessageId(messageId);
      voiceSpeechStartTimeRef.current = Date.now();
      if (voiceModeActiveRef.current) {
        setVoiceSessionStatus("speaking");
        if (voiceBargeInTimerRef.current) window.clearTimeout(voiceBargeInTimerRef.current);
        // Start barge-in listening after 300ms grace period so audio output stabilizes
        voiceBargeInTimerRef.current = window.setTimeout(() => {
          voiceBargeInTimerRef.current = null;
          if (speechUtteranceRef.current === utterance && voiceModeActiveRef.current) {
            voiceCaptureRef.current?.({ bargeIn: true });
          }
        }, 300);
      }
    };
    utterance.onend = () => {
      if (speechUtteranceRef.current === utterance) {
        speechUtteranceRef.current = null;
        voiceSpokenTextRef.current = "";
        setSpeakingMessageId(null);
        if (voiceBargeInTimerRef.current) {
          window.clearTimeout(voiceBargeInTimerRef.current);
          voiceBargeInTimerRef.current = null;
        }
        if (voiceModeActiveRef.current) {
          if (voiceBargeInRef.current && recognitionRef.current) {
            voiceBargeInRef.current = false;
            const rec = recognitionRef.current;
            recognitionRef.current = null;
            try { rec.abort(); } catch {}
          }
          // Clear any interim or transcript fragments collected from the speaker
          voiceTranscriptRef.current = "";
          voiceInterimRef.current = "";
          setVoiceTranscriptPreview("");
          setVoiceSessionStatus("listening");
          setIsListening(true);
          setNotice("I’m listening. Speak naturally or ask another question.");
          if (voiceRestartTimerRef.current) window.clearTimeout(voiceRestartTimerRef.current);
          voiceRestartTimerRef.current = window.setTimeout(() => {
            voiceRestartTimerRef.current = null;
            if (voiceModeActiveRef.current && !speechUtteranceRef.current) {
              voiceCaptureRef.current?.({ bargeIn: false });
            }
          }, 200);
        }
      }
    };
    utterance.onerror = () => {
      if (speechUtteranceRef.current === utterance) {
        speechUtteranceRef.current = null;
        setSpeakingMessageId(null);
        if (voiceBargeInTimerRef.current) {
          window.clearTimeout(voiceBargeInTimerRef.current);
          voiceBargeInTimerRef.current = null;
        }
        setNotice("ORVEXA could not play that spoken reply.");
        if (voiceModeActiveRef.current) {
          if (voiceBargeInRef.current && recognitionRef.current) {
            voiceBargeInRef.current = false;
            const rec = recognitionRef.current;
            recognitionRef.current = null;
            try { rec.abort(); } catch {}
          }
          setVoiceSessionStatus("listening");
          setIsListening(true);
          if (voiceRestartTimerRef.current) window.clearTimeout(voiceRestartTimerRef.current);
          voiceRestartTimerRef.current = window.setTimeout(() => {
            voiceRestartTimerRef.current = null;
            if (voiceModeActiveRef.current) {
              voiceCaptureRef.current?.({ bargeIn: false });
            }
          }, 200);
        }
      }
    };
    speechUtteranceRef.current = utterance;
    setSpeakingMessageId(messageId);
    window.speechSynthesis.speak(utterance);
  }, [stopVoiceOutput]);

  const endVoiceSession = useCallback(() => {
    voiceModeActiveRef.current = false;
    voiceBargeInRef.current = false;
    setIsVoiceSessionActive(false);
    setVoiceSessionStatus("idle");
    setIsListening(false);
    if (voiceBargeInTimerRef.current) {
      window.clearTimeout(voiceBargeInTimerRef.current);
      voiceBargeInTimerRef.current = null;
    }
    if (voiceRestartTimerRef.current) {
      window.clearTimeout(voiceRestartTimerRef.current);
      voiceRestartTimerRef.current = null;
    }
    if (voiceSilenceTimerRef.current) {
      window.clearTimeout(voiceSilenceTimerRef.current);
      voiceSilenceTimerRef.current = null;
    }
    if (mediaStreamRef.current) {
      try {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      } catch {}
      mediaStreamRef.current = null;
    }
    const recognition = recognitionRef.current;
    recognitionRef.current = null;
    try { recognition?.stop(); } catch {}
    stopVoiceOutput();
  }, [stopVoiceOutput]);

  useEffect(() => () => {
    voiceModeActiveRef.current = false;
    if (voiceBargeInTimerRef.current) window.clearTimeout(voiceBargeInTimerRef.current);
    if (voiceRestartTimerRef.current) window.clearTimeout(voiceRestartTimerRef.current);
    if (voiceSilenceTimerRef.current) window.clearTimeout(voiceSilenceTimerRef.current);
    if (mediaStreamRef.current) {
      try {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      } catch {}
      mediaStreamRef.current = null;
    }
    try { recognitionRef.current?.stop(); } catch {}
    if (typeof window !== "undefined" && window.speechSynthesis) window.speechSynthesis.cancel();
  }, []);

  useEffect(() => {
    if (stage !== "chat") return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [stage]);

  useEffect(() => {
    if (messages.length || isSending) {
      conversationRef.current?.scrollTo({
        top: conversationRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isSending]);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("openChat") !== "1") return;
    returnedToChatRef.current = true;
    const frameId = window.requestAnimationFrame(() => {
      setIsLoadingHistory(Boolean(getAccessToken()));
      setHistoryError("");
      setStage("chat");
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    if (stage !== "chat") return undefined;
    let isCurrent = true;

    async function loadLearnerProfile() {
      const accessToken = getAccessToken();
      setProfileError("");
      setSkipProfileSetup(false);
      setProfileStatus("loading");
      setIsEditingProfile(false);

      if (!accessToken) {
        setProfileStatus("signed-out");
        return;
      }

      try {
        const [savedProfile, loadedUser] = await Promise.all([
          authApi.getStudentPortfolio(accessToken),
          typeof authApi.getCurrentUser === "function"
            ? authApi.getCurrentUser(accessToken).catch(() => null)
            : Promise.resolve(null),
        ]);
        if (!isCurrent) return;
        const nextProfile = { ...EMPTY_PROFILE, ...savedProfile };
        setCurrentUser(loadedUser?.user || loadedUser || null);
        setProfile(nextProfile);
        setProfileDraft(profileToDraft(nextProfile));
        setSkipProfileSetup(nextProfile.onboarding_completed);
        setProfileStatus(nextProfile.onboarding_completed ? "complete" : "incomplete");
      } catch (error) {
        if (!isCurrent) return;
        if (error.status === 401) {
          authApi.clearAuthStorage();
          setProfileStatus("signed-out");
          return;
        }
        setProfileError("We couldn’t load your learner profile. Please try again.");
        setProfileStatus("error");
      }
    }

    loadLearnerProfile();
    return () => {
      isCurrent = false;
    };
  }, [stage]);

  useEffect(() => {
    if (stage !== "chat") return undefined;

    const accessToken = getAccessToken();
    if (!accessToken) return undefined;

    let isCurrent = true;
    assistantApi.listAssistantConversations(accessToken)
      .then((items) => {
        if (isCurrent) setConversations(items);
      })
      .catch((error) => {
        if (!isCurrent) return;
        if (error.status === 401) {
          authApi.clearAuthStorage();
          setProfileStatus("signed-out");
          setSkipProfileSetup(false);
          return;
        }
        setHistoryError(error.message || "Saved conversations could not be loaded.");
      })
      .finally(() => {
        if (isCurrent) setIsLoadingHistory(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [stage]);

  const startRobotGreeting = useCallback(() => {
    const video = videoRef.current;
    if (!video || !video.paused) return;

    video.play().catch((error) => {
      console.error("ORVEXA robot video could not start playing.", error);
    });
  }, []);

  const startRobotIdle = useCallback(() => {
    const video = stuntVideoRef.current;
    stuntPlayingRef.current = false;
    openingStuntPlayingRef.current = false;
    setRobotMode("idle");
    if (!video || stageRef.current !== "chat") return;
    video.pause();
    const hello = helloVideoRef.current;
    if (!hello || hello.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || helloStartedRef.current) return;
    helloStartedRef.current = true;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    hello.currentTime = reducedMotion ? Math.max(0, hello.duration - 0.1) : 0;
    if (!reducedMotion) hello.play().catch(() => {});
  }, []);

  const playRobotStunt = useCallback(async () => {
    const video = stuntVideoRef.current;
    if (!stuntEnabled || stuntPlayingRef.current || stageRef.current !== "chat" || !video || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      openingStuntPendingRef.current = false;
      startRobotIdle();
      return;
    }
    openingStuntPlayingRef.current = openingStuntPendingRef.current;
    openingStuntPendingRef.current = false;
    stuntPlayingRef.current = true;
    helloStartedRef.current = false;
    helloVideoRef.current?.pause();
    setRobotMode("stunt");
    // The generated lead-in briefly crops the reference image; start at the
    // first fully framed pose, before the actual cartwheel begins.
    video.currentTime = 1.2;
    try { await video.play(); } catch { startRobotIdle(); }
  }, [startRobotIdle, stuntEnabled]);

  useEffect(() => {
    stageRef.current = stage;
    if (stage !== "chat") {
      stuntPlayingRef.current = false;
      openingStuntPlayingRef.current = false;
      openingStuntPendingRef.current = false;
      stuntVideoRef.current?.pause();
      helloVideoRef.current?.pause();
      helloStartedRef.current = false;
    }
    if (stage !== "intro") {
      videoRef.current?.pause();
      // Keep the original introduction paused while the companion uses its idle segment.
      if (stage === "chat" && videoRef.current) {
        if (Number.isFinite(videoRef.current.duration) && videoRef.current.duration > 0) {
          videoRef.current.currentTime = Math.min(6.9, Math.max(0, videoRef.current.duration - 0.1));
        }
        if (openingStuntPendingRef.current) {
          playRobotStunt();
        } else { startRobotIdle(); }
      }
    }
  }, [stage, startRobotIdle, playRobotStunt]);

  const playGreeting = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || audio.dataset.dismissed === "true") return;

    try {
      await audio.play();
      setCanPlayGreeting(false);
    } catch {
      setCanPlayGreeting(true);
    }
  }, []);

  useEffect(() => {
    if (returnedToChatRef.current) return undefined;
    const audio = audioRef.current;
    const timeoutId = window.setTimeout(playGreeting, 700);
    return () => {
      window.clearTimeout(timeoutId);
      audio?.pause();
    };
  }, [playGreeting]);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { willReadFrequently: true });

    if (!video || !canvas || !context) {
      console.error("ORVEXA video background removal could not be initialized.");
      return;
    }

    const processingCanvas = document.createElement("canvas");
    const processingContext = processingCanvas.getContext("2d", { willReadFrequently: true });
    if (!processingContext) return;

    let animationFrameId;
    let lastFrameTime = 0;
    let lastFrameSource = null;
    let lastMediaTime = -1;
    let lastSideCanvas = null;
    const frameInterval = 1000 / 24;

    const handleVisibilityChange = () => {
      if (
        document.visibilityState === "visible" &&
        audioRef.current &&
        !audioRef.current.paused
      ) {
        startRobotGreeting();
      }
    };

    const renderFrame = (time) => {
      animationFrameId = window.requestAnimationFrame(renderFrame);

      const hello = helloVideoRef.current;
      const showingHello = stageRef.current === "chat" && !stuntPlayingRef.current && helloStartedRef.current && hello?.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA;
      const sourceVideo = showingHello
        ? hello
        : stageRef.current === "chat" && stuntPlayingRef.current && stuntVideoRef.current?.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA
          ? stuntVideoRef.current
          : video;
      if (
        stageRef.current === "ready" ||
        !sourceVideo ||
        sourceVideo.readyState < HTMLMediaElement.HAVE_CURRENT_DATA ||
        time - lastFrameTime < frameInterval
      ) {
        return;
      }

      if (sourceVideo.seeking) return;
      if (sourceVideo === lastFrameSource && sourceVideo.currentTime === lastMediaTime && sideCanvasRef.current === lastSideCanvas) return;
      lastFrameTime = time;
      lastFrameSource = sourceVideo;
      lastMediaTime = sourceVideo.currentTime;
      lastSideCanvas = sideCanvasRef.current;
      // Process at the native aspect ratio: landscape stunts must not be
      // stretched or squeezed into the portrait introduction canvas.
      const resolution = Math.min(1, 1280 / Math.max(sourceVideo.videoWidth, sourceVideo.videoHeight));
      const frameWidth = Math.max(1, Math.round(sourceVideo.videoWidth * resolution));
      const frameHeight = Math.max(1, Math.round(sourceVideo.videoHeight * resolution));
      if (processingCanvas.width !== frameWidth || processingCanvas.height !== frameHeight) {
        processingCanvas.width = frameWidth;
        processingCanvas.height = frameHeight;
      }
      processingContext.drawImage(sourceVideo, 0, 0, frameWidth, frameHeight);
      const frame = processingContext.getImageData(0, 0, frameWidth, frameHeight);
      let minX = frameWidth, minY = frameHeight, maxX = -1, maxY = -1;
      const pixels = frame.data;

      for (let index = 0; index < pixels.length; index += 4) {
        const pixel = index / 4;
        const x = pixel % frameWidth;
        const y = Math.floor(pixel / frameWidth);
        if (sourceVideo === video && x >= frameWidth * 0.84 && y >= frameHeight * 0.87) {
          pixels[index + 3] = 0;
          continue;
        }
        const red = pixels[index];
        const green = pixels[index + 1];
        const blue = pixels[index + 2];
        const greenExcess = green - Math.max(red, blue);

        // Only key genuinely green background pixels. Ratio checks preserve
        // reflected green on white limbs and the dark teal hands/feet.
        const greenDominance = greenExcess / Math.max(1, green);
        const hueKey = Math.max(0, Math.min(1, (greenDominance - 0.10) / 0.14));
        const strengthKey = Math.max(0, Math.min(1, (greenExcess - 20) / 36));
        const keyAmount = hueKey * strengthKey;
        const smoothKey = keyAmount * keyAmount * (3 - 2 * keyAmount);
        pixels[index + 3] = 255 * (1 - smoothKey);
        if (keyAmount >= 1) continue;
        if (pixels[index + 3] > 96) {
          minX = Math.min(minX, x); minY = Math.min(minY, y);
          maxX = Math.max(maxX, x); maxY = Math.max(maxY, y);
        }

        // Suppress green spill at the silhouette, without whitening background.
        if (greenExcess > 0) {
          pixels[index + 1] = green - greenExcess * 0.85;
        }
        // Continuous despill avoids abrupt white/grey patches at a threshold.
        const spill = Math.min(32, Math.max(0, greenExcess));
        pixels[index] = Math.min(255, red + spill * 0.35);
        pixels[index + 2] = Math.min(255, blue + spill * 0.15);
      }

      processingContext.putImageData(frame, 0, 0);
      if (stageRef.current === "intro") {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";
        const introScale = Math.min(canvas.width / frameWidth, canvas.height / frameHeight);
        context.drawImage(processingCanvas, (canvas.width - frameWidth * introScale) / 2, (canvas.height - frameHeight * introScale) / 2, frameWidth * introScale, frameHeight * introScale);
      }
      const sideCanvas = sideCanvasRef.current;
      if (stageRef.current === "chat" && sideCanvas) {
        const sideContext = sideCanvas.getContext("2d");
        sideContext?.clearRect(0, 0, sideCanvas.width, sideCanvas.height);
        if (sideContext) { sideContext.imageSmoothingEnabled = true; sideContext.imageSmoothingQuality = "high"; }
        if (maxX >= minX && maxY >= minY) {
          const subjectWidth = maxX - minX + 1;
          const subjectHeight = maxY - minY + 1;
          const padding = 50;
          const scale = Math.min((sideCanvas.width - padding * 2) / subjectWidth, (sideCanvas.height - padding * 2) / subjectHeight);
          const width = subjectWidth * scale;
          const height = subjectHeight * scale;
          if (showingHello) {
            // Use the reference standing pose as a fixed anchor: the hand can
            // wave freely without auto-centering or resizing the entire robot.
            const fixedScale = Math.min((sideCanvas.width - padding * 2) / (292 * frameWidth / 1280), (sideCanvas.height - padding * 2) / (604 * frameHeight / 720));
            const x = sideCanvas.width / 2 - (631 * frameWidth / 1280) * fixedScale;
            const y = sideCanvas.height - padding - (694 * frameHeight / 720) * fixedScale;
            sideContext?.drawImage(processingCanvas, x, y, frameWidth * fixedScale, frameHeight * fixedScale);
          } else {
            sideContext?.drawImage(processingCanvas, minX, minY, subjectWidth, subjectHeight, (sideCanvas.width - width) / 2, sideCanvas.height - padding - height, width, height);
          }
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    animationFrameId = window.requestAnimationFrame(renderFrame);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [startRobotGreeting]);

  const stopRobotStunt = () => {
    // Let the one-time opening performance finish even when the pointer leaves.
    if (openingStuntPlayingRef.current) return;
    startRobotIdle();
  };


  const finishIntro = () => {
    if (audioRef.current) audioRef.current.dataset.dismissed = "true";
    audioRef.current?.pause();
    videoRef.current?.pause();
    setIsSpeaking(false);
    setStage("ready");
  };

  const openAssistant = () => {
    audioRef.current?.pause();
    videoRef.current?.pause();
    openingStuntPendingRef.current = true;
    const url = new URL(window.location.href);
    url.searchParams.set("openChat", "1");
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    setIsLoadingHistory(Boolean(getAccessToken()));
    setHistoryError("");
    setStage("chat");
    setNotice("");
    window.requestAnimationFrame(() => closeRef.current?.focus());
  };

  const closeAssistant = () => {
    endVoiceSession();
    const url = new URL(window.location.href);
    url.searchParams.delete("openChat");
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    setStage("ready");
    window.requestAnimationFrame(() => launchRef.current?.focus());
  };

  const startNewConversation = () => {
    if (isSending || loadingConversationId) return;
    endVoiceSession();
    setActiveConversationId(null);
    setMessages([]);
    setDraft("");
    setNotice("");
    setHistoryError("");
    setIsHistoryOpen(false);
    setSkipProfileSetup(profileStatus === "complete" || skipProfileSetup);
    if (profileStatus === "complete" || skipProfileSetup) {
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
  };

  const openSavedConversation = async (conversation) => {
    if (isSending || loadingConversationId) return;
    endVoiceSession();
    const accessToken = getAccessToken();
    if (!accessToken) {
      setProfileStatus("signed-out");
      setSkipProfileSetup(false);
      return;
    }

    setLoadingConversationId(conversation.id);
    setHistoryError("");
    setNotice("");
    try {
      const savedMessages = await assistantApi.getAssistantConversationMessages(
        accessToken,
        conversation.id,
      );
      setActiveConversationId(conversation.id);
      setMessages(savedMessages.map(({ id, role, content }) => ({
        id,
        role,
        content,
      })));
      setSkipProfileSetup(true);
      setIsHistoryOpen(false);
    } catch (error) {
      if (error.status === 401) {
        authApi.clearAuthStorage();
        setProfileStatus("signed-out");
        setSkipProfileSetup(false);
      } else {
        setHistoryError(error.message || "That conversation could not be opened.");
      }
    } finally {
      setLoadingConversationId(null);
    }
  };

  const sendMessage = async (value, { speakReply = false } = {}) => {
    const message = value.trim();
    if (!message || isSending) return;

    const accessToken = getAccessToken();
    if (!accessToken) {
      setProfileStatus("signed-out");
      setSkipProfileSetup(false);
      if (speakReply) setVoiceSessionStatus("error");
      return;
    }

    setDraft("");
    stopVoiceOutput();
    setNotice("");
    setMessages((previous) => [...previous, { role: "user", content: message }]);
    setIsSending(true);

    try {
      const result = await assistantApi.sendAssistantMessage(
        accessToken,
        message,
        activeConversationId,
        { voiceMode: speakReply },
      );
      setActiveConversationId(result.conversationId);
      if (!result.conversationId) {
        setNotice(
          "Your reply was received, but saved chat history is unavailable until the latest backend is deployed.",
        );
      }
      const assistantMessageId = `assistant-${Date.now()}`;
      setMessages((previous) => [
        ...previous,
        { id: assistantMessageId, role: "assistant", content: result.reply },
      ]);
      if (speakReply && voiceModeActiveRef.current) {
        const textToSpeak = result.spokenReply || result.reply;
        if (textToSpeak) {
          setVoiceSessionStatus("speaking");
          speakMessage(assistantMessageId, textToSpeak);
        } else {
          setVoiceSessionStatus("error");
          setNotice(result.spokenReplyError || "Your text answer is available, but ORVEXA could not prepare a natural spoken reply. Please try again.");
        }
      }
      assistantApi.listAssistantConversations(accessToken)
        .then(setConversations)
        .catch((error) => {
          setHistoryError(error.message || "Saved conversations could not be refreshed.");
        });
    } catch (error) {
      setMessages((previous) => previous.slice(0, -1));
      setDraft(message);
      if (speakReply && voiceModeActiveRef.current) setVoiceSessionStatus("error");
      if (error.status === 401) {
        authApi.clearAuthStorage();
        setProfileStatus("signed-out");
        setSkipProfileSetup(false);
      }
      setNotice(error.message || "ORVEXA could not reply. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  const submitMessage = (event) => {
    event.preventDefault();
    return sendMessage(draft);
  };

  const startVoiceCapture = ({ bargeIn = false } = {}) => {
    if (!voiceModeActiveRef.current || recognitionRef.current) return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceSessionStatus("error");
      setNotice("Voice input is not supported in this browser. You can still type your question.");
      return;
    }

    voiceTranscriptRef.current = "";
    voiceInterimRef.current = "";
    voiceRecognitionFailedRef.current = false;
    voiceBargeInRef.current = bargeIn;
    if (!bargeIn) setVoiceTranscriptPreview("");
    const recognition = new SpeechRecognition();
    recognition.lang = navigator.language || "en-IN";
    recognition.interimResults = true;
    recognition.continuous = bargeIn;
    recognition.onstart = () => {
      if (!voiceModeActiveRef.current) return;
      if (!bargeIn) {
        setIsListening(true);
        setVoiceSessionStatus("listening");
        setNotice("Listening… Speak naturally.");
      }
    };
    recognition.onresult = (event) => {
      let completed = "";
      let interim = "";
      for (let index = 0; index < event.results.length; index += 1) {
        const item = event.results[index];
        const text = item[0]?.transcript || "";
        if (item.isFinal) completed += " " + text;
        else interim += " " + text;
      }
      completed = completed.trim();
      interim = interim.trim();
      const fullTranscript = `${completed} ${interim}`.trim();
      if (!fullTranscript) return;

      if (bargeIn && voiceBargeInRef.current) {
        // Must be at least 250ms since speech started to avoid initial speaker burst
        if (Date.now() - voiceSpeechStartTimeRef.current < 250) return;

        // Check if the microphone is picking up ORVEXA's own speech
        if (isLikelySpeechEcho(fullTranscript, voiceSpokenTextRef.current)) {
          // It's the assistant's own voice coming through speakers — ignore!
          return;
        }

        // Genuine user interruption!
        voiceBargeInRef.current = false;
        stopVoiceOutput();
        setIsListening(true);
        setVoiceSessionStatus("listening");
        setNotice("I’m listening. Go ahead...");
      }

      voiceTranscriptRef.current = completed;
      voiceInterimRef.current = interim;
      setVoiceTranscriptPreview(fullTranscript);
      setDraft(fullTranscript);

      if (recognition.continuous) {
        if (voiceSilenceTimerRef.current) window.clearTimeout(voiceSilenceTimerRef.current);
        voiceSilenceTimerRef.current = window.setTimeout(() => {
          voiceSilenceTimerRef.current = null;
          if (recognitionRef.current === recognition) {
            try { recognition.stop(); } catch {}
          }
        }, 1200);
      }
    };
    recognition.onerror = (event) => {
      if (recognitionRef.current !== recognition || !voiceModeActiveRef.current) return;
      if (bargeIn && voiceBargeInRef.current) {
        if (event.error === "aborted" || event.error === "no-speech") return;
        voiceRecognitionFailedRef.current = true;
        if (["not-allowed", "service-not-allowed", "audio-capture"].includes(event.error)) {
          voiceBargeInRef.current = false;
          stopVoiceOutput();
          setVoiceSessionStatus("error");
          setNotice(event.error === "audio-capture"
            ? "A microphone could not be found. Connect one and try voice chat again."
            : "Microphone access was blocked. Allow it in your browser settings, or end voice chat to type.");
        }
        return;
      }
      if (event.error === "no-speech") {
        return;
      }
      if (event.error === "aborted") return;
      voiceRecognitionFailedRef.current = true;
      setIsListening(false);
      setVoiceSessionStatus("error");
      setNotice(event.error === "not-allowed"
        ? "Microphone access was blocked. Allow it in your browser settings, or end voice chat to type."
        : "I couldn’t hear that clearly. Tap the orb to try again.");
    };
    recognition.onend = () => {
      if (recognitionRef.current !== recognition) return;
      setIsListening(false);
      recognitionRef.current = null;
      if (voiceSilenceTimerRef.current) {
        window.clearTimeout(voiceSilenceTimerRef.current);
        voiceSilenceTimerRef.current = null;
      }
      if (!voiceModeActiveRef.current) return;
      if (bargeIn && voiceBargeInRef.current) {
        if (speechUtteranceRef.current) {
          voiceRestartTimerRef.current = window.setTimeout(() => {
            voiceRestartTimerRef.current = null;
            if (voiceModeActiveRef.current && speechUtteranceRef.current) {
              voiceCaptureRef.current?.({ bargeIn: true });
            }
          }, 300);
        }
        return;
      }
      if (voiceRecognitionFailedRef.current) return;
      const transcript = `${voiceTranscriptRef.current} ${voiceInterimRef.current}`.trim();
      voiceTranscriptRef.current = "";
      voiceInterimRef.current = "";
      if (!transcript) {
        setVoiceSessionStatus("listening");
        setNotice("I’m listening. Tap the orb or speak whenever you’re ready.");
        return;
      }
      if (/^(stop|quiet|cancel|pause|shut up|hush|silence)$/i.test(transcript.replace(/[.,!?]/g, "").trim())) {
        setVoiceSessionStatus("listening");
        setNotice("Stopped. Speak or ask whenever you’re ready.");
        return;
      }
      setVoiceTranscriptPreview(transcript);
      setDraft(transcript);
      setVoiceSessionStatus("thinking");
      setNotice("");
      void sendMessage(transcript, { speakReply: true });
    };
    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      if (recognitionRef.current === recognition) recognitionRef.current = null;
      voiceBargeInRef.current = false;
      if (!bargeIn) {
        setVoiceSessionStatus("error");
        setNotice("Voice input could not start. Tap the orb to retry or end voice chat.");
      }
    }
  };

  useEffect(() => {
    voiceCaptureRef.current = startVoiceCapture;
  });

  const startVoiceSession = () => {
    if (!getAccessToken()) {
      setProfileStatus("signed-out");
      setSkipProfileSetup(false);
      return;
    }
    if (!(window.SpeechRecognition || window.webkitSpeechRecognition)) {
      setNotice("Voice input is not supported in this browser. You can still type your question.");
      return;
    }
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      setNotice("Spoken replies are not supported in this browser. You can still use text chat.");
      return;
    }
    // Attempt browser/hardware echo cancellation
    if (typeof navigator !== "undefined" && navigator.mediaDevices?.getUserMedia) {
      navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      }).then((stream) => {
        mediaStreamRef.current = stream;
      }).catch(() => {});
    }
    voiceModeActiveRef.current = true;
    setIsVoiceSessionActive(true);
    setVoiceSessionStatus("listening");
    setVoiceTranscriptPreview("");
    setDraft("");
    setNotice("I’m listening. Speak naturally or ask anything.");
    voiceCaptureRef.current?.({ bargeIn: false });
    window.requestAnimationFrame(() => {
      voiceOrbRef.current?.focus();
    });
  };

  function editSavedProfileStep(step) {
    setProfileDraft(profileToDraft(profile));
    setProfileStep(step);
    setProfileError("");
    setIsEditingProfile(true);
    setSkipProfileSetup(false);
  }

  async function saveLearnerProfile() {
    const accessToken = getAccessToken();
    if (!accessToken) {
      setProfileStatus("signed-out");
      return;
    }
    if (!profileDraft.ai_personalization_consent && !profile.onboarding_completed) {
      setProfileError("Please agree to save your profile for personalized guidance, or skip setup.");
      return;
    }

    setIsSavingProfile(true);
    setProfileError("");
    try {
      const profileUpdate = profileDraft.ai_personalization_consent
        ? draftToProfile(profileDraft)
        : { ai_personalization_consent: false, onboarding_completed: true };
      const savedProfile = await authApi.updateStudentPortfolio(accessToken, profileUpdate);
      setProfile({ ...EMPTY_PROFILE, ...savedProfile });
      setIsEditingProfile(false);
      setProfileStatus("complete");
      setNotice("Your learner profile is saved. You can review or edit it any time.");
    } catch (error) {
      if (error.status === 401) {
        authApi.clearAuthStorage();
        setProfileStatus("signed-out");
      } else {
        setProfileError("We couldn’t save your learner profile. Please check your answers and try again.");
      }
    } finally {
      setIsSavingProfile(false);
    }
  }

  const latestUserMessage = [...messages].reverse().find((message) => message.role === "user")?.content || "";
  const suggestedFollowUps = followUpPrompts(latestUserMessage);
  const latestMessageIsAssistant = messages[messages.length - 1]?.role === "assistant";
  const assistantStatus = isVoiceSessionActive
    ? voiceSessionStatus
    : isSending
      ? "thinking"
      : speakingMessageId
        ? "speaking"
        : "ready";
  const assistantStatusLabel = {
    listening: "Listening",
    thinking: "Thinking through your question",
    speaking: "Speaking",
    error: "Tap the orb to try again",
    ready: "Here for you",
  }[assistantStatus] || "Here for you";

  return (
    <>
      <Header activeItem="ORVEXA" />
      <main className={styles.page} onContextMenu={(event) => {
        // A casual-save deterrent only, not protection from browser inspection.
        if (event.target instanceof Element && event.target.closest("img, canvas, video, [data-orvexa-art]")) event.preventDefault();
      }} onDragStart={(event) => {
        if (event.target instanceof Element && event.target.closest("img, canvas, video, [data-orvexa-art]")) event.preventDefault();
      }}>
        <section
          className={styles.scene}
          data-stage={stage}
          data-studio={stage === "chat" ? studioMode : undefined}
          aria-labelledby="orvexa-title"
        >
          <div className={styles.grid} aria-hidden="true" />
          <div className={styles.halo} aria-hidden="true" />
          <div className={styles.stageAurora} aria-hidden="true" />
          <div className={styles.orbitOne} aria-hidden="true" />
          <div className={styles.orbitTwo} aria-hidden="true" />
          <div className={styles.orbitThree} aria-hidden="true" />
          <div className={styles.floatingShards} aria-hidden="true"><i /><i /><i /></div>
          <div className={styles.topline} inert={stage === "chat"}>
            <Link href="/" className={styles.homeLink}>← Back to home</Link>
            <span className={styles.previewBadge}><span /> TEXT CHAT · AI ENABLED</span>
          </div>

          <div className={styles.heading} aria-hidden={stage === "chat"}>
            <p className={styles.eyebrow}>A LITTLE CURIOSITY. A NEW POSSIBILITY.</p>
            <h1 id="orvexa-title" aria-label="Meet ORVEXA.">Meet <span className={styles.brandWord} aria-hidden="true"><OrbitMark className={styles.brandOrbit} />RVEXA.</span></h1>
            <p>Your next chapter starts with a conversation.</p>
          </div>

          <div className={styles.robotFrame} data-speaking={isSpeaking} aria-hidden={stage !== "intro"}>
            <div className={styles.robotAura} />
            <div className={styles.robotHoloRing} />
            <video ref={videoRef} className={styles.robotVideoSource} controlsList="nodownload noremoteplayback" disablePictureInPicture loop muted playsInline preload="auto" aria-hidden="true">
              <source src="/orvexa/orvexa-intro.mp4" type="video/mp4" />
            </video>
            <canvas ref={canvasRef} aria-label="Animated ORVEXA robot" className={styles.robotVideoCanvas} height="1280" role="img" width="720" />
            <div className={styles.robotFloor} />
          </div>

          {stage === "intro" && <div className={styles.introControls}>
            <p className={styles.introStatus}>
              <span className={styles.voiceWave} data-active={isSpeaking} aria-hidden="true">
                <i /><i /><i /><i /><i />
              </span>
              <Volume2 size={15} />
              <span>{isSpeaking ? "ORVEXA is speaking — your AI guide" : "Let’s get to know each other"}</span>
            </p>
            <div className={styles.introActions}>
              {canPlayGreeting && !isSpeaking && <button type="button" className={styles.playGreetingBtn} onClick={playGreeting}><Play size={14} /> Play greeting</button>}
              <button type="button" className={styles.skipIntroBtn} onClick={finishIntro}>{isSpeaking ? "Skip intro" : "Continue"} <ArrowUpRight size={15} /></button>
            </div>
          </div>}

          <div className={styles.launchStage} inert={stage !== "ready"} aria-hidden={stage !== "ready"}>
            <div className={styles.launchCaption}><OrbitMark className={styles.captionOrbit} /><span>A SPACE FOR YOUR NEXT BIG IDEA</span></div>
            <button ref={launchRef} type="button" className={styles.launchButton} data-orvexa-art="true" onClick={openAssistant}>
              <span className={styles.launchSurface}>
              <span className={styles.launchIcon}><OrbitMark className={styles.buttonOrbit} /></span>
              <span>Talk with ORVEXA<small>YOUR NEXT STEP, TOGETHER</small></span>
              <ArrowUpRight className={styles.launchArrow} size={29} />
              </span>
            </button>
            <p className={styles.launchHint}>Type or speak. Let’s find your next step.</p>
            <div className={styles.readyCapabilities} aria-hidden="true">
              <span>✦ Learning Paths</span>
              <span>✦ ATS Resume Studio</span>
              <span>✦ Live Voice AI</span>
            </div>
            <span className={styles.previewNote}>AI-powered chat · Optional browser voice</span>
          </div>

          {stage === "chat" && <div className={styles.chatLayer} data-studio={studioMode}>
            <aside className={styles.companionDock} data-robot-mode={robotMode} aria-hidden="true" onPointerEnter={playRobotStunt} onPointerLeave={stopRobotStunt}>
              <video ref={helloVideoRef} className={styles.robotVideoSource} controlsList="nodownload noremoteplayback" disablePictureInPicture muted playsInline preload="auto" onLoadedData={() => {
                if (stageRef.current === "chat" && !stuntPlayingRef.current) startRobotIdle();
              }} aria-hidden="true"><source src="/orvexa/robot-hello.mp4" type="video/mp4" /></video>
              {stuntEnabled && <video key="robot-gymnastics-wide" ref={stuntVideoRef} className={styles.robotVideoSource} controlsList="nodownload noremoteplayback" disablePictureInPicture muted playsInline preload="auto" onLoadedData={() => {
                if (openingStuntPendingRef.current) playRobotStunt();
                else if (!stuntPlayingRef.current) startRobotIdle();
              }} onTimeUpdate={() => {
                const video = stuntVideoRef.current;
                if (stuntPlayingRef.current && video && video.currentTime >= 5.6) startRobotIdle();
              }} onEnded={startRobotIdle} onError={() => { stuntPlayingRef.current = false; openingStuntPendingRef.current = false; openingStuntPlayingRef.current = false; setRobotMode("idle"); }}><source src="/orvexa/robot-gymnastics-wide.mp4" type="video/mp4" /></video>}
              <div className={styles.dockEyebrow}><span /> YOUR ORVEXA SPACE</div>
              <div className={styles.companionStage}>
                <div className={styles.companionRing} />
                <div className={styles.companionRingTwo} />
                <div className={styles.gymnast}><canvas ref={sideCanvasRef} className={styles.companionCanvas} width="960" height="1280" /></div>
                <div className={styles.pedestal}><span /></div>
                <span className={styles.companionChip}><OrbitMark className={styles.chipOrbit} /> MADE FOR YOUR NEXT CHAPTER</span>
              </div>
              <h2>A little guidance.<br /><span>Endless possibilities.</span></h2>
              <p>Your learning & career companion.</p>
              {stuntEnabled && <p className={styles.hoverHint}>Hover over me for a little surprise.</p>}
            </aside>
            <section className={styles.chatPanel} role="dialog" aria-labelledby="chat-title"
              onKeyDown={(event) => {
                if (event.key === "Escape") { event.stopPropagation(); closeAssistant(); }
              }}>
              <header className={styles.chatHeader}>
                <div
                  className={styles.assistantMark}
                  data-orvexa-art="true"
                  data-state={assistantStatus}
                >
                  <OrbitMark className={styles.headerOrbit} />
                </div>
                <div>
                  <h2 id="chat-title">ORVEXA</h2>
                  <p className={styles.liveStatus} data-state={assistantStatus}>
                    <span aria-hidden="true" />
                    {studioMode === "resume" ? "Resume & ATS Studio" : assistantStatusLabel}
                  </p>
                </div>
                <div className={styles.studioSwitcher} role="tablist" aria-label="ORVEXA workspaces">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={studioMode === "chat"}
                    className={`${styles.studioSwitchBtn} ${studioMode === "chat" ? styles.studioSwitchActive : ""}`}
                    onClick={() => setStudioMode("chat")}
                  >
                    <MessageSquare size={14} />
                    <span>Chat</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={studioMode === "resume"}
                    className={`${styles.studioSwitchBtn} ${studioMode === "resume" ? styles.studioSwitchActive : ""}`}
                    onClick={() => {
                      setIsHistoryOpen(false);
                      setStudioMode("resume");
                    }}
                  >
                    <FileText size={14} />
                    <span>Resume Studio</span>
                  </button>
                </div>
                {studioMode === "chat" && profileStatus !== "signed-out" && (
                  <button
                    type="button"
                    className={styles.historyToggle}
                    aria-label="Open chat history"
                    aria-expanded={isHistoryOpen}
                    aria-controls="orvexa-history-sidebar"
                    onClick={() => setIsHistoryOpen(true)}
                  >
                    <Menu size={17} />
                    <span>Chats</span>
                  </button>
                )}
                {studioMode === "chat" && stuntEnabled && <button type="button" className={styles.motionToggle} aria-label="Play robot move" onClick={playRobotStunt} title="Play robot gymnastics"><Play size={14} /><span>Robot move</span></button>}
                <button ref={closeRef} type="button" className={styles.iconButton} aria-label="Close ORVEXA" onClick={closeAssistant}><X size={21} /></button>
              </header>
              {studioMode === "resume" ? (
                <ResumeStudio
                  profile={profile}
                  user={currentUser}
                  getAccessToken={getAccessToken}
                  isSignedIn={profileStatus !== "signed-out"}
                />
              ) : (
                <>
              {isVoiceSessionActive && (
                <div className={styles.voiceConversation} data-state={voiceSessionStatus} role="region" aria-label="ORVEXA voice conversation">
                  <button type="button" className={styles.endVoiceButton} onClick={endVoiceSession}>
                    End voice chat
                  </button>
                  <p className={styles.voiceEyebrow}>VOICE CONVERSATION</p>
                  <div className={styles.voiceOrbStage} data-state={voiceSessionStatus}>
                    <span className={`${styles.voiceOrbRing} ${styles.voiceOrbRingOne}`} aria-hidden="true" />
                    <span className={`${styles.voiceOrbRing} ${styles.voiceOrbRingTwo}`} aria-hidden="true" />
                    <span className={`${styles.voiceOrbRing} ${styles.voiceOrbRingThree}`} aria-hidden="true" />
                    <button
                      ref={voiceOrbRef}
                      type="button"
                      className={styles.voiceOrbButton}
                      aria-label={isListening
                        ? "Finish this speaking turn"
                        : voiceSessionStatus === "speaking"
                          ? "Interrupt ORVEXA and speak"
                          : "Start listening"}
                      disabled={!isListening && !["ready", "error", "speaking"].includes(voiceSessionStatus)}
                      onClick={() => {
                        if (voiceSessionStatus === "speaking") {
                          stopVoiceOutput();
                          if (voiceBargeInTimerRef.current) {
                            window.clearTimeout(voiceBargeInTimerRef.current);
                            voiceBargeInTimerRef.current = null;
                          }
                          voiceBargeInRef.current = false;
                          if (recognitionRef.current) {
                            const rec = recognitionRef.current;
                            recognitionRef.current = null;
                            try { rec.abort(); } catch {}
                          }
                          voiceTranscriptRef.current = "";
                          voiceInterimRef.current = "";
                          setVoiceTranscriptPreview("");
                          setVoiceSessionStatus("listening");
                          setIsListening(true);
                          setNotice("I’m listening. Speak naturally.");
                          if (voiceRestartTimerRef.current) window.clearTimeout(voiceRestartTimerRef.current);
                          voiceRestartTimerRef.current = window.setTimeout(() => {
                            voiceRestartTimerRef.current = null;
                            voiceCaptureRef.current?.({ bargeIn: false });
                          }, 100);
                        } else if (isListening) {
                          try { recognitionRef.current?.stop(); } catch {}
                        } else {
                          voiceCaptureRef.current?.({ bargeIn: false });
                        }
                      }}
                    >
                      <span className={styles.voiceOrbCore}>
                        <OrbitMark className={styles.voiceOrbMark} />
                        <span className={styles.voiceOrbPulse} aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                  <h3 className={styles.voiceStatus} role="status">
                    {voiceSessionStatus === "listening" && "I’m listening"}
                    {voiceSessionStatus === "thinking" && "Let me think about that…"}
                    {voiceSessionStatus === "speaking" && "Here’s what I think"}
                    {voiceSessionStatus === "error" && "Let’s try that again"}
                    {voiceSessionStatus === "ready" && "Your turn"}
                    {voiceSessionStatus === "idle" && "Ready when you are"}
                  </h3>
                  <p className={styles.voiceTranscript} aria-live="polite">
                    {voiceTranscriptPreview || (
                      voiceSessionStatus === "speaking"
                        ? "Listening for your interruption… Tap orb to interrupt"
                        : isListening
                          ? "Speak naturally, I'm listening…"
                          : "Tap the orb and speak naturally."
                    )}
                  </p>
                  <p className={styles.voicePrivacy}>Your message and ORVEXA’s reply are saved in this chat history.</p>
                </div>
              )}
              {isHistoryOpen && (
                <>
                  <button
                    type="button"
                    className={styles.historyBackdrop}
                    aria-label="Close chat history"
                    onClick={() => setIsHistoryOpen(false)}
                  />
                  <aside
                    className={styles.historySidebar}
                    id="orvexa-history-sidebar"
                    aria-label="Previous conversations"
                  >
                    <div className={styles.historySidebarHeader}>
                      <h3>Chat history</h3>
                      <button
                        type="button"
                        className={styles.newConversationButton}
                        onClick={startNewConversation}
                        disabled={isSending || Boolean(loadingConversationId)}
                      >
                        <Plus size={16} />
                        New chat
                      </button>
                      <button
                        type="button"
                        className={styles.historyCloseButton}
                        aria-label="Close chat history"
                        onClick={() => setIsHistoryOpen(false)}
                      >
                        <X size={18} />
                      </button>
                    </div>
                    {historyError && <p className={styles.historyError} role="alert">{historyError}</p>}
                    <div className={styles.historyList} aria-live="polite">
                      {isLoadingHistory ? (
                        <p className={styles.historyEmpty} role="status">Loading your chats…</p>
                      ) : conversations.length ? (
                        conversations.map((conversation) => (
                          <button
                            type="button"
                            className={styles.historyItem}
                            key={conversation.id}
                            aria-current={activeConversationId === conversation.id ? "true" : undefined}
                            onClick={() => openSavedConversation(conversation)}
                            disabled={isSending || Boolean(loadingConversationId)}
                            title={conversation.title}
                          >
                            <span>{conversation.title || "New chat"}</span>
                            {loadingConversationId === conversation.id && <small>Loading…</small>}
                          </button>
                        ))
                      ) : (
                        <p className={styles.historyEmpty}>Your saved chats will appear here.</p>
                      )}
                    </div>
                  </aside>
                </>
              )}
              <div
                ref={conversationRef}
                className={`${styles.conversation} ${(["incomplete", "complete", "signed-out", "error"].includes(profileStatus) && !skipProfileSetup) ? styles.conversationForm : ""} ${messages.length ? styles.conversationChat : ""}`}
              >
                {profileStatus === "loading" && (
                  <div className={styles.profileMessage} role="status">Loading your learner profile…</div>
                )}

                {profileStatus === "signed-out" && !skipProfileSetup && (
                  <div className={styles.profileMessage}>
                    <p className={styles.eyebrow}>PERSONAL GUIDANCE STARTS WITH YOU</p>
                    <h3>Sign in to start<br /><span>your ORVEXA journey.</span></h3>
                    <p className={styles.welcomeCopy}>ORVEXA uses your learner profile to make guidance relevant to your skills, projects, and goals. Sign in or create an account to continue.</p>
                    <div className={styles.suggestions}>
                      <Link href={`/auth/student/login?next=${encodeURIComponent(ORVEXA_RETURN_PATH)}`}>Sign in <ArrowUpRight size={16} /></Link>
                      <Link href={`/auth/student/signup?next=${encodeURIComponent(ORVEXA_RETURN_PATH)}`}>Create account <ArrowUpRight size={16} /></Link>
                    </div>
                  </div>
                )}

                {profileStatus === "error" && !skipProfileSetup && (
                  <div className={styles.profileMessage}>
                    <p className={styles.eyebrow}>LEARNER PROFILE</p>
                    <h3>We couldn’t load<br /><span>your saved profile.</span></h3>
                    <p className={styles.welcomeCopy}>{profileError}</p>
                    <div className={styles.suggestions}>
                      <button type="button" onClick={() => {
                        setIsLoadingHistory(Boolean(getAccessToken()));
                        setHistoryError("");
                        setStage("ready");
                        window.requestAnimationFrame(() => setStage("chat"));
                      }}>Try again <ArrowUpRight size={16} /></button>
                      <Link href={`/auth/student/login?next=${encodeURIComponent(ORVEXA_RETURN_PATH)}`}>Sign in again <ArrowUpRight size={16} /></Link>
                    </div>
                  </div>
                )}

                {(profileStatus === "incomplete" || isEditingProfile) && !skipProfileSetup && (
                  <section className={styles.onboarding} aria-labelledby="onboarding-title">
                    <p className={styles.eyebrow}>YOUR AMBITION. OUR STARTING POINT.</p>
                    <h3 id="onboarding-title">{profileStep < 4 ? "Let’s get to know you." : "Review your answers."}</h3>
                    {profileStep < 4 ? (
                      <>
                        <p className={styles.onboardingProgress}>A few optional details · Step {profileStep + 1} of 4</p>
                        <div className={styles.onboardingTrack} aria-hidden="true">
                          <span style={{ width: `${((profileStep + 1) / 4) * 100}%` }} />
                        </div>
                        {profileStep === 0 && (
                          <div className={styles.onboardingFields}>
                            <label>
                              <span>Which best describes you?</span>
                              <select value={profileDraft.current_status} onChange={(event) => setProfileDraft((previous) => ({ ...previous, current_status: event.target.value }))}>
                                <option value="">Choose one</option>
                                <option value="student">Student</option>
                                <option value="graduate">Graduate</option>
                                <option value="working_professional">Working professional</option>
                              </select>
                            </label>
                            <label>
                              <span>What is your education level? <small>Optional</small></span>
                              <input value={profileDraft.education_level} onChange={(event) => setProfileDraft((previous) => ({ ...previous, education_level: event.target.value }))} maxLength={120} placeholder="For example, studying for a bachelor's degree" />
                            </label>
                          </div>
                        )}
                        {profileStep === 1 && (
                          <div className={styles.onboardingFields}>
                            <label>
                              <span>What skills do you already know?</span>
                              <textarea value={profileDraft.skills} onChange={(event) => setProfileDraft((previous) => ({ ...previous, skills: event.target.value }))} maxLength={3000} rows={5} placeholder={"JavaScript\nCommunication\nData analysis"} />
                              <small>List skills you have used or practiced. Enter one per line.</small>
                            </label>
                            <label>
                              <span>What skills would you like to learn?</span>
                              <textarea value={profileDraft.learning_skills} onChange={(event) => setProfileDraft((previous) => ({ ...previous, learning_skills: event.target.value }))} maxLength={3000} rows={4} placeholder={"Machine learning\nCloud computing"} />
                              <small>List skills you want to develop. Enter one per line.</small>
                            </label>
                          </div>
                        )}
                        {profileStep === 2 && (
                          <div className={styles.onboardingFields}>
                            <label>
                              <span>What projects have you worked on? <small>Optional</small></span>
                              <textarea value={profileDraft.projects} onChange={(event) => setProfileDraft((previous) => ({ ...previous, projects: event.target.value }))} maxLength={12000} rows={4} placeholder={"Personal website | Built a portfolio | React, CSS"} />
                              <small>One project per line: title | description | technologies.</small>
                            </label>
                            <label>
                              <span>Any work, internship, or volunteer experience? <small>Optional</small></span>
                              <textarea value={profileDraft.experience} onChange={(event) => setProfileDraft((previous) => ({ ...previous, experience: event.target.value }))} maxLength={12000} rows={3} placeholder={"Intern | Example company | Helped build a reporting tool"} />
                              <small>One experience per line: role | organization | description | start date | end date.</small>
                            </label>
                          </div>
                        )}
                        {profileStep === 3 && (
                          <div className={styles.onboardingFields}>
                            <label>
                              <span>What topics interest you? <small>Optional</small></span>
                              <textarea value={profileDraft.interests} onChange={(event) => setProfileDraft((previous) => ({ ...previous, interests: event.target.value }))} maxLength={3000} rows={3} placeholder={"AI\nWeb development"} />
                            </label>
                            <label>
                              <span>What would you like to achieve? <small>Optional</small></span>
                              <textarea value={profileDraft.goals} onChange={(event) => setProfileDraft((previous) => ({ ...previous, goals: event.target.value }))} maxLength={3000} rows={3} placeholder={"Build my first app\nPrepare for a new role"} />
                            </label>
                            <label className={styles.consentField}>
                              <input
                                type="checkbox"
                                checked={profileDraft.ai_personalization_consent}
                                onChange={(event) => {
                                  const consent = event.target.checked;
                                  setProfileDraft((previous) => ({
                                    ...previous,
                                    ai_personalization_consent: consent,
                                  }));
                                  if (consent) setProfileError("");
                                }}
                              />
                              <span>I agree to save this profile and share these details with Groq, ORVEXA’s AI provider, for personalized guidance. I can edit my answers or withdraw consent later.</span>
                            </label>
                          </div>
                        )}
                        {profileError && <p className={styles.profileError} role="alert">{profileError}</p>}
                        <div className={styles.onboardingActions}>
                          {profileStep > 0 && <button type="button" onClick={() => { setProfileError(""); setProfileStep((step) => step - 1); }}>Back</button>}
                          <button type="button" onClick={() => {
                            setProfileError("");
                            if (profileStep === 0 && !profileDraft.current_status) {
                              setProfileError("Choose whether you are a student, graduate, or working professional.");
                              return;
                            }
                            if (profileStep === 3 && !profileDraft.ai_personalization_consent) {
                              setProfileError("Select the consent checkbox before reviewing and saving your profile.");
                              return;
                            }
                            setProfileStep((step) => step + 1);
                          }}>{profileStep === 3 ? "Review answers" : "Next question"} <ArrowUpRight size={15} /></button>
                          <button
                            type="button"
                            className={styles.textButton}
                            onClick={() => {
                              setProfileError("");
                              setSkipProfileSetup(true);
                              setIsEditingProfile(false);
                            }}
                          >
                            Skip setup for now
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className={styles.profileReview}>
                        {[
                          ["About you", `Step 1 · ${(profileDraft.current_status || "").replaceAll("_", " ")}${profileDraft.education_level ? ` · ${profileDraft.education_level}` : ""}`, 0],
                          ["Skills I know", profileDraft.skills || "Not added", 1],
                          ["Skills I want to learn", profileDraft.learning_skills || "Not added", 1],
                          ["Projects & experience", [profileDraft.projects, profileDraft.experience].filter(Boolean).join("\n") || "Not added", 2],
                          ["Interests & goals", [profileDraft.interests, profileDraft.goals].filter(Boolean).join("\n") || "Not added", 3],
                        ].map(([label, value, step]) => (
                          <div key={label}>
                            <p><strong>{label}</strong><button type="button" onClick={() => { setProfileError(""); setProfileStep(step); }}>Edit</button></p>
                            <span>{value}</span>
                          </div>
                        ))}
                        {!profileDraft.ai_personalization_consent && <p className={styles.profileError} role="alert">Consent is needed to save this profile for personalized guidance.</p>}
                        {profileError && <p className={styles.profileError} role="alert">{profileError}</p>}
                        <div className={styles.onboardingActions}>
                          <button type="button" onClick={() => { setProfileError(""); setProfileStep(3); }}>Back</button>
                          <button
                            type="button"
                            onClick={saveLearnerProfile}
                            disabled={isSavingProfile || (!profileDraft.ai_personalization_consent && !profile.onboarding_completed)}
                          >
                            {isSavingProfile ? "Saving…" : !profileDraft.ai_personalization_consent && profile.onboarding_completed ? "Save without Groq consent" : "Save profile"}
                          </button>
                          <button
                            type="button"
                            className={styles.textButton}
                            onClick={() => {
                              setProfileError("");
                              setSkipProfileSetup(true);
                              setIsEditingProfile(false);
                            }}
                          >
                            Skip for now
                          </button>
                        </div>
                      </div>
                    )}
                  </section>
                )}

                {profileStatus === "complete" && !isEditingProfile && !skipProfileSetup && (
                  <section className={styles.onboarding} aria-labelledby="saved-profile-title">
                    <span className={styles.welcomeIcon} data-orvexa-art="true"><span className={styles.orbitMotion}><OrbitMark className={styles.welcomeOrbit} /></span></span>
                    <p className={styles.eyebrow}>YOUR AMBITION. OUR STARTING POINT.</p>
                    <h3 id="saved-profile-title">Your profile,<br /><span>your next big step.</span></h3>
                    <div className={styles.profileReview}>
                      <div><p><strong>About you</strong><button type="button" onClick={() => editSavedProfileStep(0)}>Edit</button></p><span>{profile.current_status?.replaceAll("_", " ") || "Not added"}{profile.education_level ? ` · ${profile.education_level}` : ""}</span></div>
                      <div><p><strong>Skills I know</strong><button type="button" onClick={() => editSavedProfileStep(1)}>Edit</button></p><span>{profile.skills.join(", ") || "Not added"}</span></div>
                      <div><p><strong>Skills I want to learn</strong><button type="button" onClick={() => editSavedProfileStep(1)}>Edit</button></p><span>{profile.learning_skills.join(", ") || "Not added"}</span></div>
                      <div><p><strong>Projects</strong><button type="button" onClick={() => editSavedProfileStep(2)}>Edit</button></p><span>{profile.projects.map((project) => project.title).join(", ") || "Not added"}</span></div>
                      <div><p><strong>Experience</strong><button type="button" onClick={() => editSavedProfileStep(2)}>Edit</button></p><span>{profile.experience.map((item) => item.role).join(", ") || "Not added"}</span></div>
                      <div><p><strong>Interests & goals</strong><button type="button" onClick={() => editSavedProfileStep(3)}>Edit</button></p><span>{[...profile.interests, ...profile.goals].join(", ") || "Not added"}</span></div>
                    </div>
                    <div className={styles.onboardingActions}>
                      <button type="button" onClick={() => setSkipProfileSetup(true)}>Continue to chat <ArrowUpRight size={15} /></button>
                    </div>
                  </section>
                )}

                {messages.length > 0 && (
                  <div className={styles.chatMessages} aria-live="polite">
                    {messages.map((message, index) => (
                      <div
                        className={`${styles.chatMessage} ${message.role === "user" ? styles.userMessage : styles.assistantMessage}`}
                        key={message.id || `${message.role}-${index}`}
                      >
                        {message.role === "assistant" ? (
                          <>
                            <div className={styles.assistantBubbleMeta} aria-hidden="true">
                              <OrbitMark className={styles.messageOrbit} />
                              <span>ORVEXA</span>
                            </div>
                            <div className={styles.markdownMessage}>
                              <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
                            </div>
                            <button
                              type="button"
                              className={styles.speakButton}
                              aria-label={speakingMessageId === (message.id || `assistant-${index}`) ? "Stop spoken reply" : "Play spoken reply"}
                              title={speakingMessageId === (message.id || `assistant-${index}`) ? "Stop speaking" : "Listen to reply"}
                              onClick={() => {
                                if (speakingMessageId === (message.id || `assistant-${index}`)) stopVoiceOutput();
                                else speakMessage(message.id || `assistant-${index}`, message.content);
                              }}
                            >
                              {speakingMessageId === (message.id || `assistant-${index}`) ? <Square size={13} /> : <Volume2 size={15} />}
                              <span>{speakingMessageId === (message.id || `assistant-${index}`) ? "Stop" : "Listen"}</span>
                            </button>
                          </>
                        ) : <p>{message.content}</p>}
                      </div>
                    ))}
                    {isSending && (
                      <div className={styles.typingIndicator} role="status">
                        <span className={styles.typingDots} aria-hidden="true"><i /><i /><i /></span>
                        <span>ORVEXA is thinking…</span>
                      </div>
                    )}
                    {!isSending && latestMessageIsAssistant && (
                      <div className={styles.followUpPrompts} aria-label="Suggested follow-up questions">
                        {suggestedFollowUps.map((text) => (
                          <button
                            type="button"
                            key={text}
                            onClick={() => {
                              setDraft(text);
                              inputRef.current?.focus();
                            }}
                          >
                            {text}<ArrowUpRight size={14} />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {skipProfileSetup && messages.length === 0 && (
                  <div className={styles.profileMessage}>
                    <span className={styles.welcomeIcon} data-orvexa-art="true"><span className={styles.orbitMotion}><OrbitMark className={styles.welcomeOrbit} /></span></span>
                    <p className={styles.eyebrow}>YOUR AMBITION. OUR STARTING POINT.</p>
                    <h3>What’s your<br /><span>next big step?</span></h3>
                    <p className={styles.welcomeCopy}>A new skill, a career move, or a stronger resume.<br />Start with what’s on your mind.</p>
                    {profileStatus === "complete" && <button className={styles.profileEditLink} type="button" onClick={() => setSkipProfileSetup(false)}>Review your saved profile</button>}
                    {profileStatus === "incomplete" && <button className={styles.profileEditLink} type="button" onClick={() => { setSkipProfileSetup(false); setProfileStep(0); }}>Set up your learner profile</button>}
                    <div className={styles.suggestions}>
                      {["Find my learning path", "Explore my career options", "Improve my resume"].map((text) => <button type="button" key={text} onClick={() => { setDraft(text); inputRef.current?.focus(); }}><Sparkles size={13} className={styles.suggestionSparkle} aria-hidden="true" /><span>{text}</span><ArrowUpRight size={15} /></button>)}
                      <button type="button" onClick={() => setStudioMode("resume")}><FileText size={13} className={styles.suggestionSparkle} aria-hidden="true" /><span>Open Resume Studio</span><ArrowUpRight size={15} /></button>
                    </div>
                  </div>
                )}
              </div>
              {skipProfileSetup && profileStatus !== "signed-out" && profileStatus !== "loading" && profileStatus !== "error" && (
                <div className={styles.composerArea}>
                  {profileStatus === "incomplete" && (
                    <div className={styles.profileNotice} role="status">
                      Your learner profile is not set up yet. ORVEXA will answer without personal guidance.
                      <button type="button" onClick={() => { setSkipProfileSetup(false); setProfileStep(0); }}>Set up profile</button>
                    </div>
                  )}
                  {profileStatus === "complete" && profile.ai_personalization_consent_provider !== "groq" && (
                    <div className={styles.profileNotice} role="status">
                      Your saved profile won’t be shared with Groq until you review and give consent.
                      <button type="button" onClick={() => editSavedProfileStep(3)}>Review profile consent</button>
                    </div>
                  )}
                  <p className={styles.notice} role={notice ? "alert" : "status"}>{notice || "Your chats are saved to your account. Your saved profile is included only with your Groq consent."}</p>
                  <form className={styles.composer} onSubmit={submitMessage}>
                    <textarea ref={inputRef} aria-label="Message ORVEXA" placeholder="Ask anything, or use your voice…" rows={1} maxLength={4000} value={draft} disabled={isSending} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); submitMessage(event); } }} />
                    <button type="button" className={`${styles.micButton} ${isVoiceSessionActive ? styles.micListening : ""}`} aria-label="Start voice conversation" aria-pressed={isVoiceSessionActive} disabled={isSending} onClick={startVoiceSession}><Mic size={19} /></button>
                    <button type="submit" className={styles.sendButton} aria-label="Send message to ORVEXA" disabled={!draft.trim() || isSending}>{isSending ? "…" : <ArrowUp size={21} />}</button>
                  </form>
                  <p className={styles.composerFootnote}>Built for your possibilities. Designed around you.</p>
                </div>
              )}
                </>
              )}
            </section>
          </div>}
          <div className={styles.sceneFooter} aria-hidden="true"><span>LEARN. EXPLORE. BECOME.</span><span>THE FUTURE LOOKS LIKE YOU. ↗</span></div>
          <audio ref={audioRef} preload="auto"
            onPlay={() => { setIsSpeaking(true); startRobotGreeting(); }}
            onPause={() => { setIsSpeaking(false); videoRef.current?.pause(); }}
            onEnded={finishIntro}
            onError={() => setCanPlayGreeting(true)}>
            <source src="/orvexa/voice.mp3" type="audio/mpeg" />
          </audio>
        </section>
      </main>
    </>
  );
}
