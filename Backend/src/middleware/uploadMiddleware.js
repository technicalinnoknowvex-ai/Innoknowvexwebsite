const multer = require("multer");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (request, file, callback) => {
    if (file.mimetype.startsWith("image/") || file.mimetype === "application/pdf") {
      return callback(null, true);
    }

    const error = new Error("Only image files and PDF files are allowed.");
    error.statusCode = 400;
    return callback(error);
  },
});

const resumeUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (request, file, callback) => {
    if (file.mimetype === "application/pdf" && /\.pdf$/i.test(file.originalname)) {
      return callback(null, true);
    }

    const error = new Error("Upload your resume as a PDF file.");
    error.statusCode = 400;
    return callback(error);
  },
});

const DOCX_MIME =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

const orvexaResumeUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (request, file, callback) => {
    const fileName = String(file.originalname || "").toLowerCase();
    const isPdf = file.mimetype === "application/pdf" && fileName.endsWith(".pdf");
    const isDocx = file.mimetype === DOCX_MIME && fileName.endsWith(".docx");

    if (isPdf || isDocx) {
      return callback(null, true);
    }

    const error = new Error("Upload your resume as a .pdf or .docx file.");
    error.statusCode = 400;
    return callback(error);
  },
});

module.exports = upload;
module.exports.resumeUpload = resumeUpload;
module.exports.orvexaResumeUpload = orvexaResumeUpload;