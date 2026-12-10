export const RESUME_TEMPLATES = [
  {
    id: "modern-azure",
    name: "Modern Azure",
    category: "Modern",
    tagline: "Crisp sky header bar & pill skill badges",
    accent: "#0284c7",
  },
  {
    id: "classic-executive",
    name: "Classic ATS Serif",
    category: "Minimal",
    tagline: "Traditional centered serif layout recruiters love",
    accent: "#0f2942",
  },
  {
    id: "obsidian-sidebar",
    name: "Obsidian Sidebar",
    category: "Two-Column",
    tagline: "Dark slate left rail for skills & contact",
    accent: "#0f172a",
  },
  {
    id: "cobalt-banner",
    name: "Cobalt Executive",
    category: "Modern",
    tagline: "Deep navy full-width top banner header",
    accent: "#1d4ed8",
  },
  {
    id: "indigo-split",
    name: "Indigo Split Rail",
    category: "Two-Column",
    tagline: "Soft ice-indigo left column + clean main column",
    accent: "#4338ca",
  },
  {
    id: "fresher-spotlight",
    name: "Fresher Spotlight",
    category: "Freshers",
    tagline: "Projects prioritized first for students & interns",
    accent: "#2563eb",
  },
  {
    id: "tech-compact",
    name: "Nordic Tech",
    category: "Modern",
    tagline: "Teal precision lines with mono stack tags",
    accent: "#0f766e",
  },
  {
    id: "emerald-impact",
    name: "Emerald Minimal",
    category: "Minimal",
    tagline: "Ultra-clean single column with emerald accents",
    accent: "#059669",
  },
  {
    id: "graphite-grid",
    name: "Graphite Engineer",
    category: "Minimal",
    tagline: "Crisp technical hierarchy & bold labels",
    accent: "#334155",
  },
  {
    id: "amber-editorial",
    name: "Warm Editorial",
    category: "Freshers",
    tagline: "Editorial serif titles with warm amber-gold rules",
    accent: "#b45309",
  },
  {
    id: "midnight-timeline",
    name: "Midnight Timeline",
    category: "Modern",
    tagline: "Clean timeline markers with deep sapphire accents",
    accent: "#0369a1",
  },
  {
    id: "crimson-consulting",
    name: "Executive Crimson",
    category: "Minimal",
    tagline: "Crisp consulting-style header with sharp burgundy lines",
    accent: "#9f1239",
  },
];

export const SAMPLE_PREVIEW_RESUME = {
  fullName: "Aarav Kulkarni",
  headline: "Full Stack Software & AI Developer",
  email: "aarav.kulkarni@email.com",
  phone: "+91 98765 43210",
  location: "Bengaluru, India",
  linkedin: "linkedin.com/in/aaravk",
  github: "github.com/aaravk",
  portfolio: "",
  summary:
    "Full stack developer focused on building fast React, Node.js, and SQL applications integrated with practical AI workflows.",
  skills: [
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "PostgreSQL",
    "Python",
    "REST APIs",
    "Tailwind CSS",
  ],
  experience: [
    {
      role: "Software Engineering Intern",
      organization: "Innoknowvex Tech Labs",
      location: "Bengaluru",
      startDate: "Jan 2026",
      endDate: "Apr 2026",
      highlights: [
        "Engineered 6 reusable React dashboard modules, reducing UI load latency by 34%.",
        "Built Node.js REST endpoints backed by PostgreSQL indexing for 1,200+ learners.",
      ],
    },
  ],
  projects: [
    {
      title: "AI Placement & Resume Copilot",
      role: "Lead Developer",
      duration: "2026",
      technologies: ["Next.js", "Express", "Groq AI"],
      highlights: [
        "Implemented automated ATS keyword matching and live A4 resume templates.",
      ],
    },
  ],
  education: [
    {
      degree: "B.Tech in Computer Science",
      institution: "National Institute of Technology",
      year: "2026",
      score: "8.7 CGPA",
    },
  ],
  certifications: ["Full Stack & AI Integrated Development Certification"],
};

export function createEmptyResume() {
  return {
    fullName: "",
    headline: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    portfolio: "",
    summary: "",
    skills: [],
    projects: [],
    experience: [],
    education: [],
    certifications: [],
  };
}

export function seedResumeFromProfile(profile = {}, user = null) {
  const fullName =
    user?.user_metadata?.full_name ||
    user?.fullName ||
    user?.email?.split("@")[0] ||
    "";

  const projects = Array.isArray(profile.projects)
    ? profile.projects.map((project) => ({
        title: project?.title || "",
        role: project?.role || "",
        duration: project?.duration || "",
        url: project?.url || "",
        technologies: Array.isArray(project?.technologies)
          ? project.technologies.filter(Boolean)
          : [],
        highlights: project?.description
          ? [String(project.description).trim()]
          : [],
      }))
    : [];

  const experience = Array.isArray(profile.experience)
    ? profile.experience.map((item) => ({
        role: item?.role || "",
        organization: item?.organization || "",
        location: item?.location || "",
        startDate: item?.startDate || "",
        endDate: item?.endDate || "",
        highlights: item?.description
          ? [String(item.description).trim()]
          : [],
      }))
    : [];

  const education = profile.education_level
    ? [
        {
          degree: String(profile.education_level).trim(),
          institution: "",
          year: "",
          score: "",
        },
      ]
    : [];

  const skills = Array.isArray(profile.skills)
    ? profile.skills.filter(Boolean)
    : [];

  return {
    ...createEmptyResume(),
    fullName: String(fullName || "").trim(),
    email: String(user?.email || "").trim(),
    headline:
      profile.current_status === "working_professional"
        ? "Software & Technology Professional"
        : profile.current_status === "graduate"
          ? "Graduate · Job-Ready Candidate"
          : "Aspiring Tech & Industry Specialist",
    summary:
      Array.isArray(profile.goals) && profile.goals.length > 0
        ? `Motivated candidate focused on ${profile.goals.slice(0, 2).join(" and ")}, combining practical ${skills.slice(0, 4).join(", ") || "technical"} skills with hands-on project execution.`
        : "",
    skills,
    projects,
    experience,
    education,
  };
}

const QUICK_ACTION_VERBS = new Set([
  "accelerated", "achieved", "architected", "automated", "built", "collaborated",
  "configured", "created", "decreased", "delivered", "deployed", "designed",
  "developed", "devised", "engineered", "enhanced", "established", "executed",
  "expanded", "facilitated", "generated", "implemented", "improved", "increased",
  "integrated", "launched", "led", "managed", "migrated", "modeled", "optimized",
  "orchestrated", "pioneered", "planned", "produced", "reduced", "refactored",
  "researched", "resolved", "scaled", "shipped", "simplified", "spearheaded",
  "standardized", "streamlined", "structured", "tested", "trained", "transformed",
]);

const QUICK_STOP_WORDS = new Set([
  "about", "and", "are", "building", "candidate", "company", "could", "degree",
  "design", "develop", "developer", "development", "engineer", "engineering",
  "experience", "for", "from", "good", "have", "help", "high", "including",
  "industry", "into", "job", "join", "knowledge", "looking", "more", "must",
  "need", "our", "position", "preferred", "product", "professional", "project",
  "projects", "required", "requirements", "responsibilities", "role", "should",
  "skill", "skills", "software", "strong", "support", "system", "team",
  "teams", "technical", "technologies", "technology", "that", "the", "their",
  "them", "this", "using", "will", "with", "work", "working", "years", "your",
]);

export function computeQuickAtsScore(resume = createEmptyResume(), jobDescription = "") {
  const bullets = [
    ...(resume.projects || []).flatMap((project) => project.highlights || []),
    ...(resume.experience || []).flatMap((item) => item.highlights || []),
  ].filter((line) => String(line || "").trim());

  const hasName = Boolean(resume.fullName?.trim());
  const hasEmail = Boolean(resume.email?.trim());
  const hasPhone = Boolean(resume.phone?.trim());
  const hasLink = Boolean(
    resume.linkedin?.trim() ||
      resume.github?.trim() ||
      resume.portfolio?.trim() ||
      resume.location?.trim(),
  );

  const contactScore =
    (hasName ? 6 : 0) + (hasEmail ? 6 : 0) + (hasPhone ? 4 : 0) + (hasLink ? 4 : 0);

  const summaryLength = String(resume.summary || "").trim().length;
  const skillCount = (resume.skills || []).filter(Boolean).length;
  const hasWorkOrProjects =
    (resume.projects || []).length > 0 || (resume.experience || []).length > 0;
  const hasEducation = (resume.education || []).length > 0;

  const structureScore =
    (summaryLength >= 60 ? 5 : summaryLength > 0 ? 2 : 0) +
    (skillCount >= 5 ? 5 : skillCount > 0 ? 2 : 0) +
    (hasWorkOrProjects ? 6 : 0) +
    (hasEducation ? 4 : 0);

  const verbHits = bullets.filter((line) => {
    const first = String(line).trim().toLowerCase().split(/\s+/)[0]?.replace(/[^a-z]/g, "");
    return QUICK_ACTION_VERBS.has(first);
  }).length;
  const metricHits = bullets.filter((line) => /\d+[%+kKmMxX]?/.test(line)).length;
  const impactScore = bullets.length
    ? Math.min(
        25,
        Math.round(
          (verbHits / bullets.length) * 14 +
            Math.min(1, (metricHits / bullets.length) * 1.4) * 11,
        ),
      )
    : 0;

  const conciseCount = bullets.filter((line) => {
    const words = String(line).trim().split(/\s+/).filter(Boolean).length;
    return words >= 6 && words <= 34;
  }).length;
  const formattingScore = Math.min(
    15,
    (summaryLength >= 60 && summaryLength <= 420 ? 5 : summaryLength > 0 ? 2 : 0) +
      Math.round((bullets.length ? conciseCount / bullets.length : 0) * 10),
  );

  const jdTokens = [
    ...new Set(
      String(jobDescription || "")
        .toLowerCase()
        .replace(/[^a-z0-9+#.\-/ ]+/g, " ")
        .split(/\s+/)
        .map((word) => word.replace(/^[./-]+|[./-]+$/g, ""))
        .filter(
          (word) =>
            word.length >= 2 &&
            word.length <= 32 &&
            !/^\d+$/.test(word) &&
            !QUICK_STOP_WORDS.has(word),
        ),
    ),
  ].slice(0, 20);

  const searchable = [
    resume.fullName,
    resume.headline,
    resume.summary,
    ...(resume.skills || []),
    ...(resume.certifications || []),
    ...(resume.projects || []).flatMap((p) => [p.title, ...(p.technologies || []), ...(p.highlights || [])]),
    ...(resume.experience || []).flatMap((e) => [e.role, e.organization, ...(e.highlights || [])]),
    ...(resume.education || []).flatMap((ed) => [ed.degree, ed.institution]),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  const matchedKeywords = jdTokens.filter((keyword) => searchable.includes(keyword));
  const missingKeywords = jdTokens.filter((keyword) => !searchable.includes(keyword));

  const keywordScore = jdTokens.length
    ? Math.round((matchedKeywords.length / jdTokens.length) * 20)
    : Math.min(
        20,
        Math.min(10, skillCount) +
          Math.min(6, (resume.projects?.length || 0) * 3 + (resume.experience?.length || 0) * 3) +
          (resume.headline?.trim() ? 4 : 0),
      );

  const score = Math.max(
    0,
    Math.min(100, contactScore + structureScore + impactScore + formattingScore + keywordScore),
  );

  return {
    score,
    grade: score >= 82 ? "ATS Ready" : score >= 62 ? "Strong" : "Needs Polish",
    matchedKeywords,
    missingKeywords,
    checks: [
      {
        label: "Contact & links complete",
        passed: hasName && hasEmail && hasPhone && hasLink,
        detail: "Includes full name, email, phone, and location or LinkedIn/GitHub.",
      },
      {
        label: "Core ATS sections present",
        passed: summaryLength >= 60 && skillCount >= 5 && hasWorkOrProjects && hasEducation,
        detail: "Summary, 5+ skills, projects/experience, and education.",
      },
      {
        label: "Action verbs & metrics",
        passed: bullets.length >= 3 && verbHits >= Math.ceil(bullets.length * 0.5) && metricHits >= 1,
        detail: `${verbHits}/${bullets.length || 0} action verbs · ${metricHits} measurable results.`,
      },
      {
        label: jdTokens.length ? "JD keyword coverage" : "Skill & project depth",
        passed: jdTokens.length
          ? matchedKeywords.length >= Math.ceil(jdTokens.length * 0.55)
          : skillCount >= 6,
        detail: jdTokens.length
          ? `Matched ${matchedKeywords.length} of ${jdTokens.length} JD terms.`
          : `${skillCount} skills · ${(resume.projects?.length || 0) + (resume.experience?.length || 0)} entries.`,
      },
    ],
  };
}
