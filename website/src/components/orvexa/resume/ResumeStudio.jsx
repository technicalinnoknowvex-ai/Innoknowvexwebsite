"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  FileText,
  FileUp,
  LayoutTemplate,
  Plus,
  RefreshCw,
  Sparkles,
  Trash2,
  Wand2,
  X,
  ZoomIn,
} from "lucide-react";
import {
  RESUME_TEMPLATES,
  SAMPLE_PREVIEW_RESUME,
  computeQuickAtsScore,
  createEmptyResume,
  seedResumeFromProfile,
} from "../../../lib/resume-schema";
import {
  analyzeResumeFileWithOrvexa,
  tailorResumeWithOrvexa,
} from "../../../lib/assistant-api";
import ResumeTemplates from "./ResumeTemplates";
import styles from "./ResumeStudio.module.css";

const SECTION_TABS = [
  { id: "contact", label: "Contact" },
  { id: "summary", label: "Summary" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
];

const TEMPLATE_CATEGORIES = ["All", "Modern", "Two-Column", "Minimal", "Freshers"];

const STUDIO_GOALS = [
  {
    id: "create",
    title: "Build with a Template",
    description: "Pick any visual layout below, customize your details, preview & export PDF.",
    icon: LayoutTemplate,
  },
  {
    id: "tailor",
    title: "Tailor for a Job (JD)",
    description: "Match your skills & projects to a job description with ATS keywords.",
    icon: Wand2,
  },
  {
    id: "upload",
    title: "Upload & ATS Refine",
    description: "Upload an existing PDF or DOCX resume and get an instant ATS upgrade.",
    icon: FileUp,
  },
];

function AtsScoreRing({ score, grade }) {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(100, Number(score) || 0));
  const dashOffset = circumference - (progress / 100) * circumference;
  const tier = progress >= 82 ? "ready" : progress >= 62 ? "strong" : "polish";

  return (
    <div className={styles.atsBadge} data-tier={tier}>
      <svg viewBox="0 0 50 50" aria-hidden="true">
        <circle className={styles.atsTrack} cx="25" cy="25" r={radius} />
        <circle
          className={styles.atsArc}
          cx="25"
          cy="25"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <div className={styles.atsMeta}>
        <strong>{progress}% ATS</strong>
        <span>{grade}</span>
      </div>
    </div>
  );
}

export default function ResumeStudio({ profile, user, getAccessToken, isSignedIn }) {
  const initialResume = useMemo(
    () => seedResumeFromProfile(profile, user),
    [profile, user],
  );
  const [step, setStep] = useState("gallery");
  const [studioTab, setStudioTab] = useState("create");
  const [templateCategory, setTemplateCategory] = useState("All");
  const [activeSection, setActiveSection] = useState("contact");
  const [templateId, setTemplateId] = useState(RESUME_TEMPLATES[0].id);
  const [resumeDraft, setResumeDraft] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [skillInput, setSkillInput] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [guidanceNotes, setGuidanceNotes] = useState([]);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [previewOriginal, setPreviewOriginal] = useState(false);
  const [showAtsDetails, setShowAtsDetails] = useState(false);
  const [zoomScale, setZoomScale] = useState(0.84);
  const [zoomedTemplateId, setZoomedTemplateId] = useState(null);
  const fileInputRef = useRef(null);

  const resume = resumeDraft ?? initialResume;

  function setResume(updater) {
    setResumeDraft((previous) => {
      const base = previous ?? initialResume;
      return typeof updater === "function" ? updater(base) : updater;
    });
  }

  useEffect(() => {
    const cleanPrint = () => {
      document.body.classList.remove("orvexa-printing");
    };
    window.addEventListener("afterprint", cleanPrint);
    return () => {
      window.removeEventListener("afterprint", cleanPrint);
      cleanPrint();
    };
  }, []);

  const displayedResume = useMemo(() => {
    if (studioTab === "upload" && previewOriginal && analysisResult?.originalResume) {
      return analysisResult.originalResume;
    }
    return resume;
  }, [analysisResult, previewOriginal, resume, studioTab]);

  // Always display complete realistic sample data on the gallery thumbnails so
  // learners clearly see each template's layout before choosing and filling details.
  const gallerySampleResume = SAMPLE_PREVIEW_RESUME;

  const filteredTemplates = useMemo(() => {
    if (templateCategory === "All") return RESUME_TEMPLATES;
    return RESUME_TEMPLATES.filter((item) => item.category === templateCategory);
  }, [templateCategory]);

  const activeTemplate = useMemo(
    () => RESUME_TEMPLATES.find((item) => item.id === templateId) || RESUME_TEMPLATES[0],
    [templateId],
  );

  const liveAts = useMemo(
    () => computeQuickAtsScore(displayedResume, jobDescription),
    [displayedResume, jobDescription],
  );

  const activeSectionIndex = SECTION_TABS.findIndex((item) => item.id === activeSection);

  const zoomedTemplate = useMemo(
    () => RESUME_TEMPLATES.find((item) => item.id === zoomedTemplateId) || null,
    [zoomedTemplateId],
  );

  useEffect(() => {
    if (!zoomedTemplateId) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setZoomedTemplateId(null);
        return;
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        const list = filteredTemplates.length ? filteredTemplates : RESUME_TEMPLATES;
        const currentIndex = list.findIndex((item) => item.id === zoomedTemplateId);
        if (currentIndex === -1) return;
        const stepOffset = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (currentIndex + stepOffset + list.length) % list.length;
        setZoomedTemplateId(list[nextIndex].id);
      }
    };

    window.addEventListener("keydown", handleKeyDown, true);
    return () => {
      window.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [filteredTemplates, zoomedTemplateId]);

  function stepZoomedTemplate(direction) {
    const list = filteredTemplates.length ? filteredTemplates : RESUME_TEMPLATES;
    const currentIndex = list.findIndex((item) => item.id === zoomedTemplateId);
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + direction + list.length) % list.length;
    setZoomedTemplateId(list[nextIndex].id);
  }

  function selectTemplateAndContinue(chosenId, targetTab = studioTab) {
    setZoomedTemplateId(null);
    setTemplateId(chosenId);
    setStudioTab(targetTab);
    setPreviewOriginal(false);
    setStep("workspace");
  }

  function startWithGoal(goalId) {
    setStudioTab(goalId);
    setPreviewOriginal(false);
    if (goalId !== "create") {
      setStep("workspace");
    }
  }

  function syncFromProfile() {
    setResume(seedResumeFromProfile(profile, user));
    setPreviewOriginal(false);
    setStatusMessage("Loaded your latest ORVEXA profile details.");
    setErrorMessage("");
  }

  function addSkill(rawValue) {
    const cleaned = String(rawValue || "").trim();
    if (!cleaned) return;
    setResume((previous) => {
      const exists = (previous.skills || []).some(
        (item) => item.toLowerCase() === cleaned.toLowerCase(),
      );
      if (exists) return previous;
      return { ...previous, skills: [...(previous.skills || []), cleaned] };
    });
    setSkillInput("");
  }

  function removeSkill(skillToRemove) {
    setResume((previous) => ({
      ...previous,
      skills: (previous.skills || []).filter((item) => item !== skillToRemove),
    }));
  }

  function addProject() {
    setResume((previous) => ({
      ...previous,
      projects: [
        ...(previous.projects || []),
        { title: "", role: "", duration: "", url: "", technologies: [], highlights: [""] },
      ],
    }));
  }

  function updateProject(index, field, value) {
    setResume((previous) => ({
      ...previous,
      projects: (previous.projects || []).map((project, itemIndex) =>
        itemIndex === index ? { ...project, [field]: value } : project,
      ),
    }));
  }

  function removeProject(index) {
    setResume((previous) => ({
      ...previous,
      projects: (previous.projects || []).filter((_, itemIndex) => itemIndex !== index),
    }));
  }

  function addExperience() {
    setResume((previous) => ({
      ...previous,
      experience: [
        ...(previous.experience || []),
        { role: "", organization: "", location: "", startDate: "", endDate: "", highlights: [""] },
      ],
    }));
  }

  function updateExperience(index, field, value) {
    setResume((previous) => ({
      ...previous,
      experience: (previous.experience || []).map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    }));
  }

  function removeExperience(index) {
    setResume((previous) => ({
      ...previous,
      experience: (previous.experience || []).filter((_, itemIndex) => itemIndex !== index),
    }));
  }

  function addEducation() {
    setResume((previous) => ({
      ...previous,
      education: [
        ...(previous.education || []),
        { degree: "", institution: "", year: "", score: "" },
      ],
    }));
  }

  function updateEducation(index, field, value) {
    setResume((previous) => ({
      ...previous,
      education: (previous.education || []).map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    }));
  }

  function removeEducation(index) {
    setResume((previous) => ({
      ...previous,
      education: (previous.education || []).filter((_, itemIndex) => itemIndex !== index),
    }));
  }

  async function handleTailorWithAi() {
    setErrorMessage("");
    setStatusMessage("");

    const token = getAccessToken?.();
    if (!isSignedIn || !token) {
      setErrorMessage("Sign in to your student account to run AI job-description tailoring.");
      return;
    }

    setIsBusy(true);
    try {
      const result = await tailorResumeWithOrvexa(token, {
        resume,
        jobDescription,
      });
      setResume(result.resume);
      setGuidanceNotes(result.guidanceNotes || []);
      setPreviewOriginal(false);
      setShowAtsDetails(true);
      setStatusMessage(
        `Tailored for your target job! ATS Score: ${result.ats.score}% (${result.ats.grade}).`,
      );
    } catch (error) {
      setErrorMessage(error.message || "Could not tailor your resume right now.");
    } finally {
      setIsBusy(false);
    }
  }

  function handleFileSelection(file) {
    if (!file) return;
    const lowerName = file.name.toLowerCase();
    if (!lowerName.endsWith(".pdf") && !lowerName.endsWith(".docx")) {
      setErrorMessage("Upload a text-based .pdf or .docx resume file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage("Resume files must be 5 MB or smaller.");
      return;
    }
    setErrorMessage("");
    setSelectedFile(file);
  }

  async function handleAnalyzeUploadedResume() {
    setErrorMessage("");
    setStatusMessage("");

    if (!selectedFile) {
      setErrorMessage("Choose a .pdf or .docx resume file first.");
      return;
    }

    const token = getAccessToken?.();
    if (!isSignedIn || !token) {
      setErrorMessage("Sign in to your student account to analyze and ATS-refine an uploaded resume.");
      return;
    }

    setIsBusy(true);
    try {
      const result = await analyzeResumeFileWithOrvexa(token, selectedFile, jobDescription);
      setAnalysisResult(result);
      setResume(result.refinedResume);
      setPreviewOriginal(false);
      setGuidanceNotes(result.improvements || []);
      setShowAtsDetails(true);
      setStatusMessage(
        `ATS refined from ${result.originalAts.score}% to ${result.refinedAts.score}%. Review the preview and download when ready.`,
      );
    } catch (error) {
      setErrorMessage(error.message || "Could not analyze that resume file.");
    } finally {
      setIsBusy(false);
    }
  }

  function handleDownloadPdf() {
    setErrorMessage("");
    document.body.classList.add("orvexa-printing");
    window.requestAnimationFrame(() => {
      window.print();
    });
  }

  function handleResetDraft() {
    setResume(createEmptyResume());
    setAnalysisResult(null);
    setGuidanceNotes([]);
    setPreviewOriginal(false);
    setStatusMessage("Cleared draft fields.");
  }

  return (
    <div className={styles.studio}>
      {/* Stepper Bar */}
      <div className={styles.stepperBar}>
        <div className={styles.stepTrail}>
          <button
            type="button"
            className={`${styles.stepPill} ${step === "gallery" ? styles.stepPillActive : styles.stepPillDone}`}
            onClick={() => setStep("gallery")}
          >
            <span className={styles.stepNum}>{step === "gallery" ? "1" : <Check size={12} />}</span>
            <span>Choose Template ({RESUME_TEMPLATES.length})</span>
          </button>
          <span className={styles.stepDivider} aria-hidden="true" />
          <button
            type="button"
            className={`${styles.stepPill} ${step === "workspace" ? styles.stepPillActive : ""}`}
            onClick={() => setStep("workspace")}
          >
            <span className={styles.stepNum}>2</span>
            <span>Edit, Tailor &amp; Download</span>
          </button>
        </div>

        <div className={styles.topActions}>
          <button type="button" className={styles.subtleButton} onClick={syncFromProfile}>
            <RefreshCw size={13} />
            <span>Sync profile</span>
          </button>
          {step === "workspace" && (
            <button type="button" className={styles.downloadButton} onClick={handleDownloadPdf}>
              <Download size={15} />
              <span>Download PDF</span>
            </button>
          )}
        </div>
      </div>

      {/* Status / Error Feedback */}
      {(errorMessage || statusMessage) && (
        <div
          className={`${styles.banner} ${errorMessage ? styles.bannerError : styles.bannerSuccess}`}
          role={errorMessage ? "alert" : "status"}
        >
          {errorMessage ? <AlertCircle size={15} /> : <CheckCircle2 size={15} />}
          <span>{errorMessage || statusMessage}</span>
        </div>
      )}

      {/* STAGE 1: CLEAR GOAL CHOICES + VISUAL 10-TEMPLATE GALLERY */}
      {step === "gallery" ? (
        <div className={styles.galleryScroll}>
          <div className={styles.goalGrid}>
            {STUDIO_GOALS.map((goal) => {
              const Icon = goal.icon;
              const isActive = studioTab === goal.id;
              return (
                <button
                  type="button"
                  key={goal.id}
                  className={`${styles.goalCard} ${isActive ? styles.goalCardActive : ""}`}
                  onClick={() => startWithGoal(goal.id)}
                >
                  <span className={styles.goalIcon}>
                    <Icon size={18} />
                  </span>
                  <div className={styles.goalText}>
                    <strong>{goal.title}</strong>
                    <p>{goal.description}</p>
                  </div>
                  <ArrowRight size={16} className={styles.goalArrow} />
                </button>
              );
            })}
          </div>

          <div className={styles.galleryHeader}>
            <div>
              <h3>Preview &amp; Pick Your Resume Template</h3>
              <p>See the exact layout of all {RESUME_TEMPLATES.length} ATS-friendly templates before starting.</p>
            </div>
            <div className={styles.categoryPills} role="tablist" aria-label="Filter resume templates">
              {TEMPLATE_CATEGORIES.map((category) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={templateCategory === category}
                  key={category}
                  className={`${styles.categoryPill} ${templateCategory === category ? styles.categoryPillActive : ""}`}
                  onClick={() => setTemplateCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.visualTemplateGrid}>
            {filteredTemplates.map((tpl) => {
              const isSelected = tpl.id === templateId;
              return (
                <div
                  key={tpl.id}
                  className={`${styles.visualTemplateCard} ${isSelected ? styles.visualTemplateSelected : ""}`}
                >
                  <button
                    type="button"
                    className={styles.thumbButton}
                    onClick={() => setZoomedTemplateId(tpl.id)}
                    aria-label={`Zoom preview ${tpl.name} template`}
                  >
                    <div className={styles.thumbViewport}>
                      <div className={styles.thumbScale} aria-hidden="true">
                        <ResumeTemplates resume={gallerySampleResume} templateId={tpl.id} />
                      </div>
                      <span className={styles.thumbHoverCta}>
                        <ZoomIn size={13} /> Click to Zoom Preview
                      </span>
                    </div>
                  </button>

                  <div className={styles.templateCardMeta}>
                    <div className={styles.templateTitleRow}>
                      <span
                        className={styles.colorDot}
                        style={{ background: tpl.accent }}
                        aria-hidden="true"
                      />
                      <strong>{tpl.name}</strong>
                      <span className={styles.categoryTag}>{tpl.category}</span>
                    </div>
                    <p>{tpl.tagline}</p>
                    <div className={styles.templateCardActions}>
                      <button
                        type="button"
                        className={styles.zoomTplBtn}
                        onClick={() => setZoomedTemplateId(tpl.id)}
                      >
                        <ZoomIn size={13} /> Zoom
                      </button>
                      <button
                        type="button"
                        className={styles.chooseTplBtn}
                        onClick={() => selectTemplateAndContinue(tpl.id)}
                      >
                        {isSelected ? "Use selected" : "Use template"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* STAGE 2: CLEAN UNCLUTTERED EDITOR + LIVE A4 PREVIEW */
        <div className={styles.workspace}>
          {/* Left Focused Editor Pane */}
          <div className={styles.editorPane}>
            <div className={styles.workspaceSubHeader}>
              <button
                type="button"
                className={styles.backToGalleryBtn}
                onClick={() => setStep("gallery")}
              >
                <ArrowLeft size={14} />
                <span>All Templates</span>
              </button>
              <span className={styles.selectedTemplatePill}>
                <i style={{ background: activeTemplate.accent }} aria-hidden="true" />
                {activeTemplate.name}
              </span>
              <button type="button" className={styles.linkAction} onClick={handleResetDraft}>
                Clear draft
              </button>
            </div>

            {/* Compact Mode Switcher inside Workspace */}
            <div className={styles.modePills} role="tablist" aria-label="Workspace tools">
              <button
                type="button"
                role="tab"
                aria-selected={studioTab === "create"}
                className={`${styles.modeTab} ${studioTab === "create" ? styles.modeTabActive : ""}`}
                onClick={() => {
                  setStudioTab("create");
                  setPreviewOriginal(false);
                }}
              >
                <LayoutTemplate size={14} />
                <span>Details</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={studioTab === "tailor"}
                className={`${styles.modeTab} ${studioTab === "tailor" ? styles.modeTabActive : ""}`}
                onClick={() => {
                  setStudioTab("tailor");
                  setPreviewOriginal(false);
                }}
              >
                <Wand2 size={14} />
                <span>JD Tailor</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={studioTab === "upload"}
                className={`${styles.modeTab} ${studioTab === "upload" ? styles.modeTabActive : ""}`}
                onClick={() => setStudioTab("upload")}
              >
                <FileUp size={14} />
                <span>Upload &amp; ATS</span>
              </button>
            </div>

            {/* Mode-Specific Clean Panel */}
            {studioTab === "tailor" && (
              <div className={styles.aiCard}>
                <div className={styles.blockHeader}>
                  <h3>
                    <Sparkles size={15} /> Paste Job Description
                  </h3>
                  <span className={styles.pillTag}>Reorders &amp; aligns your real facts</span>
                </div>
                <textarea
                  className={styles.jdTextarea}
                  rows={4}
                  placeholder="Paste the role requirements, skills, and job description here…"
                  value={jobDescription}
                  onChange={(event) => setJobDescription(event.target.value)}
                />
                <div className={styles.aiCardFooter}>
                  <small>Keeps your real companies, dates, and projects — zero fabricated facts.</small>
                  <button
                    type="button"
                    className={styles.primaryAiButton}
                    disabled={isBusy}
                    onClick={handleTailorWithAi}
                  >
                    <Wand2 size={14} />
                    <span>{isBusy ? "Tailoring…" : "Tailor Resume"}</span>
                  </button>
                </div>
              </div>
            )}

            {studioTab === "upload" && (
              <div className={styles.aiCard}>
                <div className={styles.blockHeader}>
                  <h3>
                    <FileUp size={15} /> Upload Existing Resume
                  </h3>
                  <span className={styles.pillTag}>.pdf or .docx · max 5 MB</span>
                </div>
                <div
                  className={`${styles.dropZone} ${isDraggingFile ? styles.dropZoneActive : ""}`}
                  onDragOver={(event) => {
                    event.preventDefault();
                    setIsDraggingFile(true);
                  }}
                  onDragLeave={() => setIsDraggingFile(false)}
                  onDrop={(event) => {
                    event.preventDefault();
                    setIsDraggingFile(false);
                    handleFileSelection(event.dataTransfer.files?.[0]);
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    hidden
                    onChange={(event) => handleFileSelection(event.target.files?.[0])}
                  />
                  <FileText size={20} />
                  <div>
                    <strong>
                      {selectedFile ? selectedFile.name : "Drop PDF or DOCX resume here"}
                    </strong>
                    <span>
                      {selectedFile
                        ? `${Math.max(1, Math.round(selectedFile.size / 1024))} KB ready`
                        : "Click to browse from your device"}
                    </span>
                  </div>
                </div>
                <textarea
                  className={styles.jdTextarea}
                  rows={2}
                  placeholder="Optional: Paste a target Job Description for keyword refinement…"
                  value={jobDescription}
                  onChange={(event) => setJobDescription(event.target.value)}
                />
                <div className={styles.aiCardFooter}>
                  {analysisResult && (
                    <div className={styles.compareStats}>
                      <span>Before: <strong>{analysisResult.originalAts.score}%</strong></span>
                      <span aria-hidden="true">→</span>
                      <span className={styles.refinedScore}>
                        Refined: <strong>{analysisResult.refinedAts.score}%</strong>
                      </span>
                      <button
                        type="button"
                        className={styles.linkAction}
                        onClick={() => setPreviewOriginal((prev) => !prev)}
                      >
                        {previewOriginal ? "Show Refined" : "Compare Original"}
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    className={styles.primaryAiButton}
                    disabled={isBusy || !selectedFile}
                    onClick={handleAnalyzeUploadedResume}
                  >
                    <Sparkles size={14} />
                    <span>{isBusy ? "Analyzing…" : "Analyze & Refine ATS"}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Section Pills */}
            <div className={styles.sectionPills} role="tablist" aria-label="Resume sections">
              {SECTION_TABS.map((tab, index) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeSection === tab.id}
                  key={tab.id}
                  className={`${styles.sectionPill} ${activeSection === tab.id ? styles.sectionPillActive : ""}`}
                  onClick={() => setActiveSection(tab.id)}
                >
                  {index + 1}. {tab.label}
                </button>
              ))}
            </div>

            {/* Active Section Inputs */}
            <div className={styles.formCard}>
              {activeSection === "contact" && (
                <div className={styles.fieldGrid}>
                  <label>
                    <span>Full Name</span>
                    <input
                      value={resume.fullName}
                      onChange={(event) =>
                        setResume((prev) => ({ ...prev, fullName: event.target.value }))
                      }
                      placeholder="Aarav Kulkarni"
                    />
                  </label>
                  <label>
                    <span>Target Role Headline</span>
                    <input
                      value={resume.headline}
                      onChange={(event) =>
                        setResume((prev) => ({ ...prev, headline: event.target.value }))
                      }
                      placeholder="Full Stack Software Developer"
                    />
                  </label>
                  <label>
                    <span>Email</span>
                    <input
                      type="email"
                      value={resume.email}
                      onChange={(event) =>
                        setResume((prev) => ({ ...prev, email: event.target.value }))
                      }
                      placeholder="aarav@email.com"
                    />
                  </label>
                  <label>
                    <span>Phone</span>
                    <input
                      value={resume.phone}
                      onChange={(event) =>
                        setResume((prev) => ({ ...prev, phone: event.target.value }))
                      }
                      placeholder="+91 98765 43210"
                    />
                  </label>
                  <label>
                    <span>Location</span>
                    <input
                      value={resume.location}
                      onChange={(event) =>
                        setResume((prev) => ({ ...prev, location: event.target.value }))
                      }
                      placeholder="Bengaluru, India"
                    />
                  </label>
                  <label>
                    <span>LinkedIn</span>
                    <input
                      value={resume.linkedin}
                      onChange={(event) =>
                        setResume((prev) => ({ ...prev, linkedin: event.target.value }))
                      }
                      placeholder="linkedin.com/in/yourname"
                    />
                  </label>
                  <label>
                    <span>GitHub</span>
                    <input
                      value={resume.github}
                      onChange={(event) =>
                        setResume((prev) => ({ ...prev, github: event.target.value }))
                      }
                      placeholder="github.com/yourname"
                    />
                  </label>
                  <label>
                    <span>Portfolio</span>
                    <input
                      value={resume.portfolio}
                      onChange={(event) =>
                        setResume((prev) => ({ ...prev, portfolio: event.target.value }))
                      }
                      placeholder="yourportfolio.dev"
                    />
                  </label>
                </div>
              )}

              {activeSection === "summary" && (
                <div className={styles.fieldStack}>
                  <label>
                    <span>Professional Summary (2–3 concise sentences)</span>
                    <textarea
                      rows={4}
                      value={resume.summary}
                      onChange={(event) =>
                        setResume((prev) => ({ ...prev, summary: event.target.value }))
                      }
                      placeholder="Results-oriented developer experienced in React, Node.js, and SQL databases…"
                    />
                  </label>
                  <label>
                    <span>Certifications (one per line)</span>
                    <textarea
                      rows={3}
                      value={(resume.certifications || []).join("\n")}
                      onChange={(event) =>
                        setResume((prev) => ({
                          ...prev,
                          certifications: event.target.value.split("\n"),
                        }))
                      }
                      placeholder="Innoknowvex Full Stack Internship Certification"
                    />
                  </label>
                </div>
              )}

              {activeSection === "skills" && (
                <div className={styles.fieldStack}>
                  <div className={styles.skillInputRow}>
                    <input
                      value={skillInput}
                      onChange={(event) => setSkillInput(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          addSkill(skillInput);
                        }
                      }}
                      placeholder="Type a skill (e.g. React, Python, SQL) and press Enter"
                    />
                    <button
                      type="button"
                      className={styles.addMiniButton}
                      onClick={() => addSkill(skillInput)}
                    >
                      <Plus size={14} /> Add
                    </button>
                  </div>
                  <div className={styles.skillChips}>
                    {(resume.skills || []).map((skill) => (
                      <span className={styles.skillChip} key={skill}>
                        {skill}
                        <button
                          type="button"
                          aria-label={`Remove ${skill}`}
                          onClick={() => removeSkill(skill)}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                    {!(resume.skills || []).length && (
                      <p className={styles.emptyHint}>Add 6+ core skills for a strong ATS match.</p>
                    )}
                  </div>
                </div>
              )}

              {activeSection === "projects" && (
                <div className={styles.fieldStack}>
                  <div className={styles.blockHeader}>
                    <span>Projects ({resume.projects?.length || 0})</span>
                    <button type="button" className={styles.addMiniButton} onClick={addProject}>
                      <Plus size={14} /> Add Project
                    </button>
                  </div>
                  {(resume.projects || []).map((project, index) => (
                    <div className={styles.repeaterCard} key={index}>
                      <div className={styles.repeaterTop}>
                        <strong>Project #{index + 1}</strong>
                        <button
                          type="button"
                          aria-label="Remove project"
                          className={styles.deleteButton}
                          onClick={() => removeProject(index)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <div className={styles.fieldGrid}>
                        <input
                          placeholder="Project title"
                          value={project.title}
                          onChange={(event) => updateProject(index, "title", event.target.value)}
                        />
                        <input
                          placeholder="Role (optional)"
                          value={project.role}
                          onChange={(event) => updateProject(index, "role", event.target.value)}
                        />
                        <input
                          placeholder="Duration"
                          value={project.duration}
                          onChange={(event) => updateProject(index, "duration", event.target.value)}
                        />
                        <input
                          placeholder="Technologies (comma separated)"
                          value={(project.technologies || []).join(", ")}
                          onChange={(event) =>
                            updateProject(
                              index,
                              "technologies",
                              event.target.value
                                .split(",")
                                .map((part) => part.trim())
                                .filter(Boolean),
                            )
                          }
                        />
                      </div>
                      <textarea
                        rows={3}
                        placeholder="Bullet highlights (one per line — action verb + measurable outcome)"
                        value={(project.highlights || []).join("\n")}
                        onChange={(event) =>
                          updateProject(index, "highlights", event.target.value.split("\n"))
                        }
                      />
                    </div>
                  ))}
                </div>
              )}

              {activeSection === "experience" && (
                <div className={styles.fieldStack}>
                  <div className={styles.blockHeader}>
                    <span>Experience ({resume.experience?.length || 0})</span>
                    <button type="button" className={styles.addMiniButton} onClick={addExperience}>
                      <Plus size={14} /> Add Role
                    </button>
                  </div>
                  {(resume.experience || []).map((item, index) => (
                    <div className={styles.repeaterCard} key={index}>
                      <div className={styles.repeaterTop}>
                        <strong>Role #{index + 1}</strong>
                        <button
                          type="button"
                          aria-label="Remove experience"
                          className={styles.deleteButton}
                          onClick={() => removeExperience(index)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <div className={styles.fieldGrid}>
                        <input
                          placeholder="Role / Title"
                          value={item.role}
                          onChange={(event) => updateExperience(index, "role", event.target.value)}
                        />
                        <input
                          placeholder="Company / Organization"
                          value={item.organization}
                          onChange={(event) =>
                            updateExperience(index, "organization", event.target.value)
                          }
                        />
                        <input
                          placeholder="Start date"
                          value={item.startDate}
                          onChange={(event) =>
                            updateExperience(index, "startDate", event.target.value)
                          }
                        />
                        <input
                          placeholder="End date (or Present)"
                          value={item.endDate}
                          onChange={(event) =>
                            updateExperience(index, "endDate", event.target.value)
                          }
                        />
                      </div>
                      <textarea
                        rows={3}
                        placeholder="Impact bullets (one per line)"
                        value={(item.highlights || []).join("\n")}
                        onChange={(event) =>
                          updateExperience(index, "highlights", event.target.value.split("\n"))
                        }
                      />
                    </div>
                  ))}
                </div>
              )}

              {activeSection === "education" && (
                <div className={styles.fieldStack}>
                  <div className={styles.blockHeader}>
                    <span>Education ({resume.education?.length || 0})</span>
                    <button type="button" className={styles.addMiniButton} onClick={addEducation}>
                      <Plus size={14} /> Add Education
                    </button>
                  </div>
                  {(resume.education || []).map((item, index) => (
                    <div className={styles.repeaterCard} key={index}>
                      <div className={styles.repeaterTop}>
                        <strong>Degree #{index + 1}</strong>
                        <button
                          type="button"
                          aria-label="Remove education"
                          className={styles.deleteButton}
                          onClick={() => removeEducation(index)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <div className={styles.fieldGrid}>
                        <input
                          placeholder="Degree / Program"
                          value={item.degree}
                          onChange={(event) => updateEducation(index, "degree", event.target.value)}
                        />
                        <input
                          placeholder="College / University"
                          value={item.institution}
                          onChange={(event) =>
                            updateEducation(index, "institution", event.target.value)
                          }
                        />
                        <input
                          placeholder="Graduation year"
                          value={item.year}
                          onChange={(event) => updateEducation(index, "year", event.target.value)}
                        />
                        <input
                          placeholder="CGPA / Percentage"
                          value={item.score}
                          onChange={(event) => updateEducation(index, "score", event.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className={styles.sectionNavFooter}>
                <button
                  type="button"
                  className={styles.subtleButton}
                  disabled={activeSectionIndex <= 0}
                  onClick={() => setActiveSection(SECTION_TABS[activeSectionIndex - 1].id)}
                >
                  <ArrowLeft size={13} /> Previous
                </button>
                {activeSectionIndex < SECTION_TABS.length - 1 ? (
                  <button
                    type="button"
                    className={styles.nextSectionBtn}
                    onClick={() => setActiveSection(SECTION_TABS[activeSectionIndex + 1].id)}
                  >
                    Next: {SECTION_TABS[activeSectionIndex + 1].label} <ArrowRight size={13} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className={styles.downloadButton}
                    onClick={handleDownloadPdf}
                  >
                    <Download size={14} /> Download PDF
                  </button>
                )}
              </div>
            </div>

            {guidanceNotes.length > 0 && (
              <div className={styles.notesCard}>
                <strong>ORVEXA Recommendations</strong>
                <ul>
                  {guidanceNotes.map((note, index) => (
                    <li key={index}>{note}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Clean Live Preview Pane */}
          <div className={styles.previewPane}>
            <div className={styles.previewToolbar}>
              <AtsScoreRing score={liveAts.score} grade={liveAts.grade} />
              <div className={styles.toolbarControls}>
                <button
                  type="button"
                  className={styles.subtleButton}
                  onClick={() => setShowAtsDetails((prev) => !prev)}
                >
                  <span>ATS Audit</span>
                  {showAtsDetails ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                <div className={styles.zoomGroup} aria-label="Preview zoom">
                  {[
                    ["Fit", 0.84],
                    ["100%", 1],
                  ].map(([label, factor]) => (
                    <button
                      type="button"
                      key={label}
                      className={zoomScale === factor ? styles.zoomActive : ""}
                      onClick={() => setZoomScale(factor)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {showAtsDetails && (
              <div className={styles.atsDrawer}>
                <div className={styles.atsCheckGrid}>
                  {liveAts.checks.map((check) => (
                    <div
                      key={check.label}
                      className={`${styles.atsCheckItem} ${check.passed ? styles.atsCheckPass : styles.atsCheckWarn}`}
                    >
                      <strong>{check.passed ? "✓" : "•"} {check.label}</strong>
                      <span>{check.detail}</span>
                    </div>
                  ))}
                </div>
                {liveAts.missingKeywords.length > 0 && (
                  <div className={styles.keywordSuggestRow}>
                    <span>Missing JD keywords (click to add if you know them):</span>
                    <div className={styles.keywordChips}>
                      {liveAts.missingKeywords.slice(0, 8).map((keyword) => (
                        <button
                          type="button"
                          key={keyword}
                          onClick={() => addSkill(keyword)}
                          title={`Add "${keyword}" to Skills`}
                        >
                          + {keyword}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className={styles.previewCanvas}>
              <div
                className={styles.sheetScaleBox}
                style={{
                  transform: `scale(${zoomScale})`,
                  width: `${100 / zoomScale}%`,
                }}
              >
                <ResumeTemplates resume={displayedResume} templateId={templateId} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Zoom Preview Modal for Gallery Templates */}
      {typeof document !== "undefined" &&
        zoomedTemplate &&
        createPortal(
          <div
            className={styles.zoomModalBackdrop}
            role="dialog"
            aria-modal="true"
            aria-labelledby="zoom-template-title"
            onClick={() => setZoomedTemplateId(null)}
          >
            <div
              className={styles.zoomModalDialog}
              onClick={(event) => event.stopPropagation()}
            >
              <div className={styles.zoomModalHeader}>
                <div className={styles.zoomTitleGroup}>
                  <span
                    className={styles.colorDot}
                    style={{ background: zoomedTemplate.accent }}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 id="zoom-template-title">{zoomedTemplate.name}</h3>
                    <p>{zoomedTemplate.category} · {zoomedTemplate.tagline}</p>
                  </div>
                </div>

                <div className={styles.zoomModalActions}>
                  <button
                    type="button"
                    className={styles.zoomNavBtn}
                    onClick={() => stepZoomedTemplate(-1)}
                    aria-label="Previous template"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className={styles.zoomNavBtn}
                    onClick={() => stepZoomedTemplate(1)}
                    aria-label="Next template"
                  >
                    <ChevronRight size={16} />
                  </button>
                  <button
                    type="button"
                    className={styles.downloadButton}
                    onClick={() => selectTemplateAndContinue(zoomedTemplate.id)}
                  >
                    <span>Use This Template</span>
                    <ArrowRight size={15} />
                  </button>
                  <button
                    type="button"
                    className={styles.zoomCloseBtn}
                    onClick={() => setZoomedTemplateId(null)}
                    aria-label="Close template zoom"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className={styles.zoomModalBody}>
                <div className={styles.zoomSheetWrap}>
                  <ResumeTemplates
                    resume={gallerySampleResume}
                    templateId={zoomedTemplate.id}
                  />
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}

      {/* Print Portal for Text-Selectable ATS PDF Export */}
      {typeof document !== "undefined" &&
        createPortal(
          <div id="orvexa-print-resume" aria-hidden="true">
            <ResumeTemplates resume={displayedResume} templateId={templateId} forPrint />
          </div>,
          document.body,
        )}
    </div>
  );
}
