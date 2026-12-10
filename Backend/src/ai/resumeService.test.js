const test = require("node:test");
const assert = require("node:assert/strict");
const {
  evaluateAtsScore,
  extractKeywordsFromJobDescription,
  extractTextFromResumeFile,
  normalizeResumeData,
  parseAndRefineResumeWithAi,
  tailorResumeWithAi,
} = require("./resumeService");

test("normalizeResumeData preserves fields and deduplicates skills", () => {
  const normalized = normalizeResumeData({
    fullName: "  Ananya   Sharma ",
    email: "ananya@example.com",
    skills: ["React", "react", "Node.js", ""],
    projects: [
      {
        title: "ORVEXA Career Assistant",
        technologies: ["Next.js", "Groq"],
        highlights: ["- Built interactive resume preview"],
      },
    ],
  });

  assert.equal(normalized.fullName, "Ananya Sharma");
  assert.deepEqual(normalized.skills, ["React", "Node.js"]);
  assert.equal(normalized.projects[0].highlights[0], "Built interactive resume preview");
});

test("evaluateAtsScore rewards action verbs, metrics, and matching JD keywords", () => {
  const resume = {
    fullName: "Rohan Verma",
    headline: "Full Stack Developer",
    email: "rohan@example.com",
    phone: "+91 98765 43210",
    linkedin: "https://linkedin.com/in/rohan",
    summary:
      "Full stack software developer building fast React and Node.js web applications with clean REST APIs and SQL databases.",
    skills: ["React", "Node.js", "PostgreSQL", "TypeScript", "Docker", "REST"],
    projects: [
      {
        title: "Placement Portal",
        technologies: ["React", "Node.js", "PostgreSQL"],
        highlights: [
          "Engineered a responsive student portal used by 1200+ learners across 4 cohorts.",
          "Reduced API response latency by 38% using indexed PostgreSQL queries.",
        ],
      },
    ],
    education: [{ degree: "B.Tech Computer Science", institution: "ABC Institute", year: "2025" }],
  };

  const jd =
    "Looking for a Full Stack Developer skilled in React, Node.js, PostgreSQL, TypeScript, and Docker to build scalable web APIs.";
  const ats = evaluateAtsScore(resume, jd);

  assert.ok(ats.score >= 80, `Expected strong ATS score, got ${ats.score}`);
  assert.ok(ats.matchedKeywords.includes("react"));
  assert.ok(ats.matchedKeywords.includes("postgresql"));
  assert.equal(ats.grade, "ATS Ready");
});

test("extractKeywordsFromJobDescription filters stop words", () => {
  const keywords = extractKeywordsFromJobDescription(
    "We are looking for Python, FastAPI, Docker, and Kubernetes skills to build APIs.",
  );

  assert.ok(keywords.includes("python"));
  assert.ok(keywords.includes("fastapi"));
  assert.ok(!keywords.includes("looking"));
});

test("extractTextFromResumeFile validates PDF magic bytes and parses text", async () => {
  await assert.rejects(
    extractTextFromResumeFile({
      originalname: "fake.pdf",
      mimetype: "application/pdf",
      buffer: Buffer.from("NOT_A_PDF"),
    }),
    /valid PDF/i,
  );

  const text = await extractTextFromResumeFile(
    {
      originalname: "resume.pdf",
      mimetype: "application/pdf",
      buffer: Buffer.from("%PDF-1.4\nSample content"),
    },
    {
      pdfParse: async () => ({
        text: "Rohan Verma - Full Stack Developer with React, Node.js, SQL, and TypeScript experience.",
      }),
    },
  );

  assert.match(text, /Rohan Verma/);
});

test("tailorResumeWithAi calls Groq JSON mode and preserves contact info", async () => {
  const result = await tailorResumeWithAi({
    apiKey: "test-key",
    model: "llama-3.3-70b-versatile",
    jobDescription: "Frontend Engineer experienced with React, TypeScript, and CSS Modules.",
    resume: {
      fullName: "Meera Nair",
      email: "meera@example.com",
      phone: "+91 90000 00000",
      skills: ["React", "JavaScript", "CSS", "HTML", "Git"],
      projects: [
        {
          title: "Portfolio Builder",
          highlights: ["Built responsive portfolio templates in React."],
        },
      ],
    },
    fetchImpl: async () => ({
      ok: true,
      json: async () => ({
        choices: [
          {
            message: {
              content: JSON.stringify({
                resume: {
                  headline: "Frontend Developer | React & UI Engineering",
                  summary:
                    "Frontend developer skilled in React, modern CSS, and responsive web interfaces for student applications.",
                  skills: ["React", "CSS", "JavaScript", "HTML", "Git"],
                  projects: [
                    {
                      title: "Portfolio Builder",
                      highlights: [
                        "Built reusable React UI templates styled with modular CSS across desktop and mobile.",
                      ],
                    },
                  ],
                },
                guidanceNotes: ["Consider adding TypeScript if you have used it in coursework."],
              }),
            },
          },
        ],
      }),
    }),
  });

  assert.equal(result.resume.fullName, "Meera Nair");
  assert.equal(result.resume.email, "meera@example.com");
  assert.equal(result.guidanceNotes.length, 1);
  assert.ok(typeof result.ats.score === "number");
});

test("parseAndRefineResumeWithAi returns original, refined, and ATS scores", async () => {
  const result = await parseAndRefineResumeWithAi({
    apiKey: "test-key",
    model: "llama-3.3-70b-versatile",
    rawText:
      "Meera Nair\nmeera@example.com\n+91 90000 00000\nSkills: React, JavaScript\nProjects: Built React store app",
    jobDescription: "React Frontend Developer",
    fetchImpl: async () => ({
      ok: true,
      json: async () => ({
        choices: [
          {
            message: {
              content: JSON.stringify({
                originalResume: {
                  fullName: "Meera Nair",
                  email: "meera@example.com",
                  skills: ["React", "JavaScript"],
                  projects: [{ title: "React Store", highlights: ["Built store app"] }],
                },
                refinedResume: {
                  fullName: "Meera Nair",
                  headline: "React Frontend Developer",
                  email: "meera@example.com",
                  phone: "+91 90000 00000",
                  summary:
                    "Frontend developer specializing in React and JavaScript web storefronts.",
                  skills: ["React", "JavaScript", "HTML", "CSS", "REST APIs"],
                  projects: [
                    {
                      title: "React Store",
                      highlights: [
                        "Built a responsive React storefront supporting 20+ product views and cart flows.",
                      ],
                    },
                  ],
                },
                improvements: ["Added measurable scope and stronger action verb to project bullet."],
              }),
            },
          },
        ],
      }),
    }),
  });

  assert.ok(result.refinedAts.score >= result.originalAts.score);
  assert.equal(result.improvements.length, 1);
});
