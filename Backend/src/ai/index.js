const assistantController = require("./assistantController");
const publicWebsiteSearch = require("./publicWebsiteSearch");
const resumeService = require("./resumeService");

module.exports = {
  ...assistantController,
  ...publicWebsiteSearch,
  ...resumeService,
};
