const express = require("express");
const router = express.Router();
const { createVersion, getVersions } = require("../controllers/versionController");

router.post("/create", createVersion);
router.get("/:userId", getVersions);

module.exports = router;
