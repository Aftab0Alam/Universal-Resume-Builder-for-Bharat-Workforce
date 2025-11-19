const Comment = require("../models/Comment");

// Add comment
exports.addComment = async (req, res) => {
  try {
    const resumeVersionId = req.params.versionId || req.body.resumeVersionId;
    const text = req.body.text?.trim();
    const createdBy = req.body.createdBy || "Mentor/Admin";

    if (!resumeVersionId || !text) {
      return res.status(400).json({ success: false, message: "resumeVersionId and text are required" });
    }

    const comment = new Comment({ resumeVersionId, text, createdBy });
    await comment.save();
    res.status(201).json({ success: true, data: comment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get comments for version
exports.getComments = async (req, res) => {
  try {
    const versionId = req.params.versionId;
    if (!versionId) {
      return res.status(400).json({ success: false, message: "versionId param is required" });
    }
    const comments = await Comment.find({ resumeVersionId: versionId }).sort({ createdAt: -1 });
    res.json({ success: true, data: comments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
