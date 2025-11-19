const ResumeVersion = require("../models/ResumeVersion");
const Resume = require("../models/Resume");

// Create new version
exports.createVersion = async (req, res) => {
  try {
    const { userId, data } = req.body;
    const latest = await ResumeVersion.find({ userId }).sort({ versionNumber: -1 }).limit(1);
    const versionNumber = latest.length ? latest[0].versionNumber + 1 : 1;

    const newVersion = new ResumeVersion({ userId, versionNumber, data });
    await newVersion.save();

    return res.status(201).json({ success: true, data: newVersion });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all versions for user
exports.getVersions = async (req, res) => {
  try {
    const versions = await ResumeVersion.find({ userId: req.params.userId }).sort({ versionNumber: -1 });
    res.json({ success: true, data: versions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
