const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    phone: String,
    skills: String,
    education: String,
    experience: String,
    photo: String,        // optional photo
    qrCodeURL: String,    // QR Code image path
    pdfURL: String,       // PDF file path
    activeVersion: { type: mongoose.Schema.Types.ObjectId, ref: "ResumeVersion" } // latest active version
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);
