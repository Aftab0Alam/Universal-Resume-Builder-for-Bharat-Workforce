const mongoose = require("mongoose");

const resumeVersionSchema = new mongoose.Schema(
  {
    resumeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      required: true,
    }, // Link to main resume

    versionNumber: {
      type: Number,
      required: true,
    }, // 1, 2, 3…

    data: {
      name: { type: String, required: true },
      email: { type: String },
      phone: { type: String },
      skills: { type: String },
      education: { type: String },
      experience: { type: String },
      photo: { type: String },
      qrCodeURL: { type: String },
      pdfURL: { type: String },
    },

    comments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment",
      },
    ], // Optional: store comments per version

    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ResumeVersion", resumeVersionSchema);
