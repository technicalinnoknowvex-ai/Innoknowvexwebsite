const ACTION_VERBS = new Set([
  "accelerated", "achieved", "architected", "automated", "built", "collaborated",
  "configured", "created", "decreased", "delivered", "deployed", "designed",
  "developed", "devised", "engineered", "enhanced", "established", "executed",
  "expanded", "facilitated", "generated", "implemented", "improved", "increased",
  "integrated", "launched", "led", "managed", "migrated", "modeled", "optimized",
  "orchestrated", "pioneered", "planned", "produced", "reduced", "refactored",
  "researched", "resolved", "scaled", "shipped", "simplified", "spearheaded",
  "standardized", "streamlined", "structured", "tested", "trained", "transformed",
]);

const JD_STOP_WORDS = new Set([
  "about", "above", "across", "after", "along", "also", "among", "and", "any",
  "are", "around", "before", "being", "between", "both", "build", "building",
  "candidate", "candidates", "collaborate", "communication", "company", "could",
  "current", "daily", "degree", "deliver", "demonstrated", "describe", "design",
  "develop", "developer", "development", "different", "during", "each", "either",
  "engineer", "engineering", "ensure", "environment", "equal", "etc", "every",
  "excellent", "experience", "experienced", "familiar", "familiarity", "fast",
  "field", "focused", "following", "for", "from", "full", "good", "great",
  "growth", "hands", "have", "having", "help", "high", "ideal", "including",
  "industry", "innovative", "into", "job", "join", "key", "knowledge", "large",
  "lead", "learn", "learning", "least", "like", "looking", "maintain", "make",
  "manage", "management", "may", "modern", "more", "most", "must", "need",
  "new", "nice", "opportunity", "organization", "other", "our", "out", "over",
  "own", "part", "passion", "passionate", "people", "per", "perform", "plus",
  "position", "preferred", "problem", "problems", "process", "product",
  "products", "professional", "project", "projects", "proven", "provide",
  "quality", "real", "related", "relevant", "required", "requirements",
  "responsibilities", "responsible", "role", "roles", "same", "scale", "self",
  "senior", "services", "should", "similar", "skill", "skills", "software",
  "solution", "solutions", "someone", "solving", "strong", "such", "support",
  "system", "systems", "take", "team", "teams", "tech", "technical", "technologies",
  "technology", "that", "the", "their", "them", "then", "there", "these",
  "they", "this", "those", "through", "time", "tools", "under", "understand",
  "understanding", "until", "use", "used", "using", "various", "very", "want",
  "well", "what", "when", "where", "which", "while", "who", "will", "with",
  "within", "without", "work", "working", "works", "world", "would", "year",
  "years", "you", "your",
]);

function httpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  error.publicMessage = message;
  return error;
}

function cleanText(value, maxLength = 300) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function cleanList(values, maxItems = 25, maxLength = 80) {
  const list = Array.isArray(values)
    ? values
    : typeof values === "string"
      ? values.split(/[\n,;]+/)
      : [];
  const seen = new Set();
  const output = [];

  for (const entry of list) {
    const cleaned = cleanText(String(entry || ""), maxLength);
    if (!cleaned) continue;
    const dedupeKey = cleaned.toLowerCase();
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    output.push(cleaned);
    if (output.length >= maxItems) break;
  }

  return output;
}

function cleanHighlights(values, maxItems = 5) {
  const list = Array.isArray(values)
    ? values
    : typeof values === "string"
      ? values.split(/\r?\n+/)
      : [];
  return list
    .map((line) => cleanText(String(line || "").replace(/^[•\-*]\s*/, ""), 260))
    .filter(Boolean)
    .slice(0, maxItems);
}

function normalizeResumeData(input = {}) {
  const safe = input && typeof input === "object" ? input : {};

  const projects = Array.isArray(safe.projects)
    ? safe.projects
        .map((project) => ({
          title: cleanText(project?.title, 120),
          role: cleanText(project?.role, 90),
          duration: cleanText(project?.duration, 60),
          url: cleanText(project?.url, 220),
          technologies: cleanList(project?.technologies, 12, 50),
          highlights: cleanHighlights(
            project?.highlights?.length ? project.highlights : project?.description,
            5,
          ),
        }))
        .filter((project) => project.title || project.highlights.length > 0)
        .slice(0, 8)
    : [];

  const experience = Array.isArray(safe.experience)
    ? safe.experience
        .map((item) => ({
          role: cleanText(item?.role, 100),
          organization: cleanText(item?.organization, 120),
          location: cleanText(item?.location, 80),
          startDate: cleanText(item?.startDate, 40),
          endDate: cleanText(item?.endDate, 40),
          highlights: cleanHighlights(
            item?.highlights?.length ? item.highlights : item?.description,
            6,
          ),
        }))
        .filter((item) => item.role || item.organization || item.highlights.length > 0)
        .slice(0, 8)
    : [];

  const education = Array.isArray(safe.education)
    ? safe.education
        .map((item) => ({
          degree: cleanText(item?.degree, 120),
          institution: cleanText(item?.institution, 140),
          year: cleanText(item?.year, 40),
          score: cleanText(item?.score, 40),
        }))
        .filter((item) => item.degree || item.institution)
        .slice(0, 5)
    : [];

  return {
    fullName: cleanText(safe.fullName, 100),
    headline: cleanText(safe.headline, 140),
    email: cleanText(safe.email, 140),
    phone: cleanText(safe.phone, 40),
    location: cleanText(safe.location, 100),
    linkedin: cleanText(safe.linkedin, 200),
    github: cleanText(safe.github, 200),
    portfolio: cleanText(safe.portfolio, 200),
    summary: cleanText(safe.summary, 700),
    skills: cleanList(safe.skills, 30, 50),
    projects,
    experience,
    education,
    certifications: cleanList(safe.certifications, 12, 120),
  };
}

function resumeToPlainText(resume) {
  const parts = [
    resume.fullName,
    resume.headline,
    resume.summary,
    ...(resume.skills || []),
    ...(resume.certifications || []),
    ...(resume.projects || []).flatMap((project) => [
      project.title,
      project.role,
      ...(project.technologies || []),
      ...(project.highlights || []),
    ]),
    ...(resume.experience || []).flatMap((item) => [
      item.role,
      item.organization,
      ...(item.highlights || []),
    ]),
    ...(resume.education || []).flatMap((item) => [item.degree, item.institution]),
  ];

  return parts.filter(Boolean).join(" ").toLowerCase();
}

function extractKeywordsFromJobDescription(jobDescription = "") {
  if (typeof jobDescription !== "string" || !jobDescription.trim()) {
    return [];
  }

  const tokens = jobDescription
    .toLowerCase()
    .replace(/[^a-z0-9+#.\-/ ]+/g, " ")
    .split(/\s+/)
    .map((word) => word.replace(/^[./-]+|[./-]+$/g, ""))
    .filter(
      (word) =>
        word.length >= 2 &&
        word.length <= 32 &&
        !/^\d+$/.test(word) &&
        !JD_STOP_WORDS.has(word),
    );

  const counts = new Map();
  for (const token of tokens) {
    counts.set(token, (counts.get(token) || 0) + 1);
  }

  return [...counts.entries()]
    .sort((first, second) => second[1] - first[1] || first[0].localeCompare(second[0]))
    .slice(0, 22)
    .map(([keyword]) => keyword);
}

function evaluateAtsScore(resumeInput, jobDescription = "") {
  const resume = normalizeResumeData(resumeInput);
  const plainText = resumeToPlainText(resume);
  const allBullets = [
    ...resume.projects.flatMap((project) => project.highlights),
    ...resume.experience.flatMap((item) => item.highlights),
  ];

  const hasName = Boolean(resume.fullName);
  const hasEmail = Boolean(resume.email);
  const hasPhone = Boolean(resume.phone);
  const hasLink = Boolean(resume.linkedin || resume.github || resume.portfolio || resume.location);
  const contactScore =
    (hasName ? 6 : 0) + (hasEmail ? 6 : 0) + (hasPhone ? 4 : 0) + (hasLink ? 4 : 0);

  const hasSummary = resume.summary.length >= 60;
  const hasSkills = resume.skills.length >= 5;
  const hasWorkOrProjects = resume.projects.length > 0 || resume.experience.length > 0;
  const hasEducation = resume.education.length > 0;
  const structureScore =
    (hasSummary ? 5 : resume.summary ? 2 : 0) +
    (hasSkills ? 5 : resume.skills.length > 0 ? 2 : 0) +
    (hasWorkOrProjects ? 6 : 0) +
    (hasEducation ? 4 : 0);

  const verbHits = allBullets.filter((bullet) => {
    const firstWord = bullet.toLowerCase().split(/\s+/)[0]?.replace(/[^a-z]/g, "");
    return ACTION_VERBS.has(firstWord);
  }).length;
  const metricHits = allBullets.filter((bullet) => /\d+[%+kKmMxX]?/.test(bullet)).length;

  const actionRatio = allBullets.length ? verbHits / allBullets.length : 0;
  const metricRatio = allBullets.length ? metricHits / allBullets.length : 0;
  const impactScore = allBullets.length
    ? Math.min(25, Math.round(actionRatio * 14 + Math.min(1, metricRatio * 1.4) * 11))
    : 0;

  const conciseBullets = allBullets.filter((bullet) => {
    const words = bullet.split(/\s+/).filter(Boolean).length;
    return words >= 6 && words <= 34;
  }).length;
  const densityRatio = allBullets.length ? conciseBullets / allBullets.length : 0;
  const summaryGoodLength = resume.summary.length >= 60 && resume.summary.length <= 420;
  const formattingScore = Math.min(
    15,
    (summaryGoodLength ? 5 : resume.summary ? 2 : 0) + Math.round(densityRatio * 10),
  );

  const jdKeywords = extractKeywordsFromJobDescription(jobDescription);
  const matchedKeywords = jdKeywords.filter((keyword) => plainText.includes(keyword));
  const missingKeywords = jdKeywords.filter((keyword) => !plainText.includes(keyword));

  let keywordScore = 0;
  if (jdKeywords.length > 0) {
    keywordScore = Math.round((matchedKeywords.length / jdKeywords.length) * 20);
  } else {
    const richness =
      Math.min(10, resume.skills.length) +
      Math.min(6, resume.projects.length * 3 + resume.experience.length * 3) +
      (resume.headline ? 4 : 0);
    keywordScore = Math.min(20, richness);
  }

  const totalScore = Math.max(
    0,
    Math.min(100, contactScore + structureScore + impactScore + formattingScore + keywordScore),
  );

  const checks = [
    {
      label: "Contact & links complete",
      passed: hasName && hasEmail && hasPhone && hasLink,
      detail: "Includes name, email, phone, and location or LinkedIn/GitHub link.",
    },
    {
      label: "ATS core sections present",
      passed: hasSummary && hasSkills && hasWorkOrProjects && hasEducation,
      detail: "Summary, 5+ skills, projects/experience, and education filled.",
    },
    {
      label: "Action-oriented & quantified bullets",
      passed: allBullets.length >= 3 && verbHits >= Math.ceil(allBullets.length * 0.5) && metricHits >= 1,
      detail: `${verbHits}/${allBullets.length || 0} strong action verbs · ${metricHits} measurable outcomes.`,
    },
    {
      label: jdKeywords.length ? "Job description keyword alignment" : "Skill & project depth",
      passed: jdKeywords.length ? matchedKeywords.length >= Math.ceil(jdKeywords.length * 0.55) : resume.skills.length >= 6,
      detail: jdKeywords.length
        ? `Matched ${matchedKeywords.length} of ${jdKeywords.length} key JD terms.`
        : `${resume.skills.length} skills & ${resume.projects.length + resume.experience.length} projects/roles listed.`,
    },
  ];

  return {
    score: totalScore,
    grade: totalScore >= 82 ? "ATS Ready" : totalScore >= 62 ? "Strong" : "Needs Polish",
    breakdown: {
      contact: contactScore,
      structure: structureScore,
      impact: impactScore,
      formatting: formattingScore,
      keywords: keywordScore,
    },
    matchedKeywords,
    missingKeywords,
    checks,
  };
}

function stripMarkdownJsonFence(raw) {
  const text = String(raw || "").trim();
  const match = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  return match ? match[1].trim() : text;
}

async function callGroqJson({
  fetchImpl = globalThis.fetch,
  apiKey,
  model,
  systemPrompt,
  userPrompt,
  maxTokens = 1800,
}) {
  if (!apiKey) {
    throw httpError(503, "ORVEXA AI provider is not configured on the backend.");
  }

  let providerResponse;
  try {
    providerResponse = await fetchImpl("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        response_format: { type: "json_object" },
        temperature: 0.25,
        max_completion_tokens: maxTokens,
      }),
      signal: AbortSignal.timeout(35000),
    });
  } catch (error) {
    const timedOut = error?.name === "TimeoutError" || error?.name === "AbortError";
    throw httpError(
      timedOut ? 504 : 502,
      timedOut
        ? "ORVEXA timed out while processing your resume. Please retry."
        : "ORVEXA could not reach its AI provider right now.",
    );
  }

  const result = await providerResponse.json().catch(() => null);
  if (!providerResponse.ok || !result) {
    const providerMessage = result?.error?.message;
    throw httpError(
      providerResponse.status === 429 ? 503 : 502,
      providerMessage || "ORVEXA could not complete the resume request.",
    );
  }

  const content = result?.choices?.[0]?.message?.content;
  if (typeof content !== "string" || !content.trim()) {
    throw httpError(502, "ORVEXA received an empty AI response.");
  }

  try {
    return JSON.parse(stripMarkdownJsonFence(content));
  } catch {
    throw httpError(502, "ORVEXA could not parse structured resume data.");
  }
}

function buildResumeSchemaDescription() {
  return `{
  "fullName": "string",
  "headline": "string (concise target role headline)",
  "email": "string",
  "phone": "string",
  "location": "string",
  "linkedin": "string",
  "github": "string",
  "portfolio": "string",
  "summary": "string (2-3 crisp ATS sentences grounded in facts)",
  "skills": ["string"],
  "projects": [
    {
      "title": "string",
      "role": "string",
      "duration": "string",
      "url": "string",
      "technologies": ["string"],
      "highlights": ["string (strong action-verb bullet)"]
    }
  ],
  "experience": [
    {
      "role": "string",
      "organization": "string",
      "location": "string",
      "startDate": "string",
      "endDate": "string",
      "highlights": ["string (strong action-verb bullet)"]
    }
  ],
  "education": [
    {
      "degree": "string",
      "institution": "string",
      "year": "string",
      "score": "string"
    }
  ],
  "certifications": ["string"]
}`;
}

async function tailorResumeWithAi({
  resume: rawResume,
  jobDescription = "",
  apiKey,
  model,
  fetchImpl = globalThis.fetch,
}) {
  const baseResume = normalizeResumeData(rawResume);
  const cleanedJd = cleanText(jobDescription, 6000);

  if (
    !baseResume.skills.length &&
    !baseResume.projects.length &&
    !baseResume.experience.length &&
    !baseResume.summary
  ) {
    throw httpError(400, "Add at least your skills, projects, or experience before tailoring.");
  }

  const systemPrompt = [
    "You are ORVEXA, a strict ATS resume editor.",
    "STRICT ANTI-HALLUCINATION RULE: Never invent companies, job titles, degrees, dates, certifications, URLs, or numeric metrics that are not supported by the user's input.",
    "You may rewrite summaries, reorder skills/projects by relevance to the job description, refine bullet phrasing with strong action verbs, and propose a truthful role headline.",
    "If important JD keywords or quantifiable metrics are missing from the user's facts, list them separately in `guidanceNotes` instead of fabricating them inside the resume.",
    "Return valid JSON only matching the requested schema.",
  ].join(" ");

  const userPrompt = [
    "Tailor this candidate resume for the target job description (or general ATS impact if no JD is provided).",
    `OUTPUT JSON SHAPE:\n{\n  "resume": ${buildResumeSchemaDescription()},\n  "guidanceNotes": ["string (short actionable tip or missing detail to add)"]\n}`,
    `CANDIDATE RESUME JSON:\n${JSON.stringify(baseResume)}`,
    `TARGET JOB DESCRIPTION:\n${cleanedJd || "(None provided — optimize for clean ATS readability and impact.)"}`,
  ].join("\n\n");

  const aiResult = await callGroqJson({
    fetchImpl,
    apiKey,
    model,
    systemPrompt,
    userPrompt,
  });

  const tailoredResume = normalizeResumeData({
    ...baseResume,
    ...(aiResult.resume && typeof aiResult.resume === "object" ? aiResult.resume : {}),
    // Preserve exact contact fields if model left them blank
    fullName: cleanText(aiResult?.resume?.fullName, 100) || baseResume.fullName,
    email: cleanText(aiResult?.resume?.email, 140) || baseResume.email,
    phone: cleanText(aiResult?.resume?.phone, 40) || baseResume.phone,
    location: cleanText(aiResult?.resume?.location, 100) || baseResume.location,
    linkedin: cleanText(aiResult?.resume?.linkedin, 200) || baseResume.linkedin,
    github: cleanText(aiResult?.resume?.github, 200) || baseResume.github,
    portfolio: cleanText(aiResult?.resume?.portfolio, 200) || baseResume.portfolio,
  });

  const ats = evaluateAtsScore(tailoredResume, cleanedJd);
  const guidanceNotes = cleanList(aiResult.guidanceNotes, 6, 220);

  return {
    resume: tailoredResume,
    ats,
    guidanceNotes,
  };
}

async function extractTextFromResumeFile(file, parsers = {}) {
  if (!file || !Buffer.isBuffer(file.buffer) || file.buffer.length === 0) {
    throw httpError(400, "Upload a PDF or DOCX resume file.");
  }

  const fileName = String(file.originalname || "").toLowerCase();
  const mime = String(file.mimetype || "").toLowerCase();
  const isPdf = mime === "application/pdf" || fileName.endsWith(".pdf");
  const isDocx =
    mime === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    fileName.endsWith(".docx");

  if (!isPdf && !isDocx) {
    throw httpError(400, "Only .pdf and .docx resume files are supported.");
  }

  let extractedText = "";
  if (isPdf) {
    const header = file.buffer.subarray(0, 5).toString("ascii");
    if (header !== "%PDF-") {
      throw httpError(400, "The uploaded file is not a valid PDF.");
    }
    const pdfParse = parsers.pdfParse || require("pdf-parse");
    const parsed = await pdfParse(file.buffer);
    extractedText = String(parsed?.text || "");
  } else {
    const mammoth = parsers.mammoth || require("mammoth");
    const parsed = await mammoth.extractRawText({ buffer: file.buffer });
    extractedText = String(parsed?.value || "");
  }

  const normalized = extractedText.replace(/\r/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  if (normalized.length < 40) {
    throw httpError(
      422,
      "We could not read selectable text from that file (it may be a scanned image). Upload a text-based PDF or DOCX.",
    );
  }

  return normalized.slice(0, 18000);
}

async function parseAndRefineResumeWithAi({
  rawText,
  jobDescription = "",
  apiKey,
  model,
  fetchImpl = globalThis.fetch,
}) {
  const cleanedJd = cleanText(jobDescription, 6000);
  const systemPrompt = [
    "You are ORVEXA, an ATS resume parser and career editor.",
    "First extract the candidate's actual resume accurately into `originalResume`.",
    "Then produce `refinedResume` improving summary clarity, ATS keyword phrasing, action verbs, and structure while NEVER inventing employers, degrees, dates, or fake metrics.",
    "Also provide 3 to 6 concise, practical `improvements` explaining what was strengthened and what missing info the candidate should add.",
    "Return valid JSON only.",
  ].join(" ");

  const userPrompt = [
    `OUTPUT JSON SHAPE:\n{\n  "originalResume": ${buildResumeSchemaDescription()},\n  "refinedResume": ${buildResumeSchemaDescription()},\n  "improvements": ["string"]\n}`,
    `EXTRACTED RESUME TEXT:\n${rawText}`,
    `OPTIONAL TARGET JOB DESCRIPTION:\n${cleanedJd || "(None provided — focus on universal ATS best practices.)"}`,
  ].join("\n\n");

  const aiResult = await callGroqJson({
    fetchImpl,
    apiKey,
    model,
    systemPrompt,
    userPrompt,
    maxTokens: 2600,
  });

  const originalResume = normalizeResumeData(aiResult.originalResume);
  const refinedResume = normalizeResumeData({
    ...originalResume,
    ...(aiResult.refinedResume && typeof aiResult.refinedResume === "object"
      ? aiResult.refinedResume
      : {}),
  });

  return {
    originalResume,
    refinedResume,
    originalAts: evaluateAtsScore(originalResume, cleanedJd),
    refinedAts: evaluateAtsScore(refinedResume, cleanedJd),
    improvements: cleanList(aiResult.improvements, 8, 220),
  };
}

module.exports = {
  normalizeResumeData,
  extractKeywordsFromJobDescription,
  evaluateAtsScore,
  extractTextFromResumeFile,
  tailorResumeWithAi,
  parseAndRefineResumeWithAi,
};
