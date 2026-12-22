const { groqApiKey, groqModel } = require("../config/env");
const {
  evaluateAtsScore,
  extractTextFromResumeFile,
  normalizeResumeData,
  parseAndRefineResumeWithAi,
  tailorResumeWithAi,
} = require("../ai");

function createResumeController(options = {}) {
  const apiKey = options.apiKey ?? groqApiKey;
  const model = options.model ?? groqModel;
  const fetchImpl = options.fetchImpl ?? globalThis.fetch;

  async function score(request, response, next) {
    try {
      const { resume, jobDescription = "" } = request.body || {};
      const normalized = normalizeResumeData(resume);
      const ats = evaluateAtsScore(normalized, jobDescription);

      return response.json({
        data: {
          resume: normalized,
          ats,
        },
      });
    } catch (error) {
      return next(error);
    }
  }

  async function tailor(request, response, next) {
    try {
      const { resume, jobDescription = "" } = request.body || {};
      const result = await tailorResumeWithAi({
        resume,
        jobDescription,
        apiKey,
        model,
        fetchImpl,
      });

      return response.json({ data: result });
    } catch (error) {
      return next(error);
    }
  }

  async function analyze(request, response, next) {
    try {
      const jobDescription =
        typeof request.body?.jobDescription === "string"
          ? request.body.jobDescription
          : "";
      const rawText = await extractTextFromResumeFile(request.file);
      const result = await parseAndRefineResumeWithAi({
        rawText,
        jobDescription,
        apiKey,
        model,
        fetchImpl,
      });

      return response.json({
        data: {
          ...result,
          extractedCharacters: rawText.length,
        },
      });
    } catch (error) {
      return next(error);
    }
  }

  return {
    score,
    tailor,
    analyze,
  };
}

module.exports = {
  createResumeController,
};
