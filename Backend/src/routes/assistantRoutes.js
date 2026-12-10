const express = require("express");
const { authenticate } = require("../middleware/authMiddleware");
const { orvexaResumeUpload } = require("../middleware/uploadMiddleware");
const { createAssistantController } = require("../controllers/assistantController");
const { createResumeController } = require("../controllers/resumeController");

const router = express.Router();
const assistantController = createAssistantController();
const resumeController = createResumeController();

router.post("/chat", authenticate, assistantController.chat);
router.get("/conversations", authenticate, assistantController.listConversations);
router.get(
  "/conversations/:id/messages",
  authenticate,
  assistantController.getConversationMessages,
);
router.post("/resume/score", authenticate, resumeController.score);
router.post("/resume/tailor", authenticate, resumeController.tailor);
router.post(
  "/resume/analyze",
  authenticate,
  orvexaResumeUpload.single("file"),
  resumeController.analyze,
);

module.exports = router;
