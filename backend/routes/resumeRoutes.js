const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  createResume,
  updateResume,
  getResumeVersions,
  getResumeVersionById,
  getResumeById,
  getAllResumes,
} = require("../controllers/resumeController");

// POST: Create new resume
router.post("/create", upload.single("photo"), createResume);

// POST: Update resume → create new version
router.post("/update/:id", upload.single("photo"), updateResume);

// GET: All resumes
router.get("/", getAllResumes);

// GET: Get all versions of a resume
router.get("/:id/versions", getResumeVersions);

// GET: Get a specific resume version
router.get("/version/:versionId", getResumeVersionById);

// GET: Get a single resume
router.get("/:id", getResumeById);
module.exports = router;
