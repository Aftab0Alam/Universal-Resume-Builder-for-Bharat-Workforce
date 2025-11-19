const express = require("express");
const router = express.Router();
const { addComment, getComments } = require("../controllers/commentController");

// Fetch comments for a resume version
router.get("/:versionId", getComments);

// Add comment using path param
router.post("/:versionId", addComment);

// Legacy support: accept resumeVersionId in body
router.post("/", addComment);

module.exports = router;



