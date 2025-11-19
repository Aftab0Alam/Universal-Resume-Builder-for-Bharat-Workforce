const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
  {
    resumeVersionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ResumeVersion",
      required: true,
    }, // Link to a specific resume version

    text: {
      type: String,
      required: true,
    }, // Comment text

    createdAt: {
      type: Date,
      default: Date.now,
    },

    createdBy: {
      type: String,
      default: "Mentor/Admin",
    }, // Optional: who added the comment
  },
  { timestamps: true }
);

module.exports = mongoose.model("Comment", commentSchema);
