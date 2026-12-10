import { API_BASE_URL } from "../services/api.js";

async function assistantRequest(accessToken, path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}/api/assistant/${path}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  } catch {
    throw new Error("Unable to connect to ORVEXA. Please check your connection and try again.");
  }

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("ORVEXA returned an invalid response. Please try again.");
  }

  if (!response.ok) {
    const error = new Error(
      (typeof result.error === "string" && result.error) ||
        `ORVEXA could not respond (HTTP ${response.status}).`,
    );
    error.status = response.status;
    throw error;
  }

  return result;
}

export async function sendAssistantMessage(
  accessToken,
  message,
  conversationId,
  { voiceMode = false } = {},
) {
  const result = await assistantRequest(accessToken, "chat", {
    method: "POST",
    body: JSON.stringify({
      message,
      ...(voiceMode ? { voiceMode: true } : {}),
      ...(conversationId ? { conversationId } : {}),
    }),
  });

  const responseConversationId = result.data?.conversationId;
  if (
    typeof result.data?.reply !== "string" ||
    !result.data.reply.trim() ||
    (responseConversationId != null &&
      (typeof responseConversationId !== "string" || !responseConversationId.trim()))
  ) {
    throw new Error("ORVEXA returned an invalid chat response. Please try again.");
  }

  const assistantMessage = {
    reply: result.data.reply,
    conversationId: responseConversationId || null,
  };
  if (voiceMode) {
    if (typeof result.data.spokenReply === "string" && result.data.spokenReply.trim()) {
      assistantMessage.spokenReply = result.data.spokenReply;
    }
    if (
      typeof result.data.spokenReplyError === "string" &&
      result.data.spokenReplyError.trim()
    ) {
      assistantMessage.spokenReplyError = result.data.spokenReplyError;
    }
  }
  return assistantMessage;
}

export async function listAssistantConversations(accessToken) {
  let result;
  try {
    result = await assistantRequest(accessToken, "conversations");
  } catch (error) {
    if (error.status === 404) {
      throw new Error(
        "Saved chat history is unavailable until the latest backend version is deployed.",
      );
    }
    throw error;
  }

  if (!Array.isArray(result.data?.conversations)) {
    throw new Error("ORVEXA returned an invalid conversation list.");
  }
  return result.data.conversations;
}

export async function getAssistantConversationMessages(accessToken, conversationId) {
  const result = await assistantRequest(
    accessToken,
    `conversations/${encodeURIComponent(conversationId)}/messages`,
  );
  if (!Array.isArray(result.data?.messages)) {
    throw new Error("ORVEXA returned invalid conversation messages.");
  }
  return result.data.messages;
}

export async function scoreResumeWithOrvexa(accessToken, { resume, jobDescription = "" }) {
  const result = await assistantRequest(accessToken, "resume/score", {
    method: "POST",
    body: JSON.stringify({ resume, jobDescription }),
  });

  if (!result.data?.ats) {
    throw new Error("ORVEXA could not calculate the ATS score.");
  }
  return result.data;
}

export async function tailorResumeWithOrvexa(accessToken, { resume, jobDescription = "" }) {
  const result = await assistantRequest(accessToken, "resume/tailor", {
    method: "POST",
    body: JSON.stringify({ resume, jobDescription }),
  });

  if (!result.data?.resume || !result.data?.ats) {
    throw new Error("ORVEXA returned an invalid tailored resume response.");
  }
  return result.data;
}

export async function analyzeResumeFileWithOrvexa(accessToken, file, jobDescription = "") {
  const formData = new FormData();
  formData.append("file", file);
  if (jobDescription.trim()) {
    formData.append("jobDescription", jobDescription.trim());
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api/assistant/resume/analyze`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    });
  } catch {
    throw new Error("Unable to upload your resume to ORVEXA. Check your connection and try again.");
  }

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("ORVEXA returned an invalid response while analyzing your resume.");
  }

  if (!response.ok) {
    const error = new Error(
      (typeof result.error === "string" && result.error) ||
        `ORVEXA could not analyze that resume (HTTP ${response.status}).`,
    );
    error.status = response.status;
    throw error;
  }

  if (!result.data?.refinedResume || !result.data?.refinedAts) {
    throw new Error("ORVEXA returned incomplete ATS analysis data.");
  }
  return result.data;
}
