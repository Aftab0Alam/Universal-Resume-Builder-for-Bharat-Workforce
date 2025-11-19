const Resume = require("../models/Resume");
const ResumeVersion = require("../models/ResumeVersion");
const generateResumePDF = require("../utils/resumePDF");
const QRCode = require("qrcode");
const path = require("path");
const fs = require("fs");

// -----------------------------
// CREATE RESUME
// -----------------------------
exports.createResume = async (req, res) => {
  try {
    // Photo path
    const photoPath = req.file ? `/uploads/${req.file.filename}` : null;

    // Create resume document
    const resume = new Resume({ ...req.body, photo: photoPath });
    await resume.save();

    // Generate QR code (saved in /uploads)
    const qrFileName = `qr_${resume._id}.png`;
    const qrPath = path.join(__dirname, "../uploads", qrFileName);
    const profileURL = `http://localhost:5173/profile/${resume._id}`;
    await QRCode.toFile(qrPath, profileURL);
    resume.qrCodeURL = `/uploads/${qrFileName}`;

    // Generate PDF (saved in /generated_resumes)
    const pdfDir = path.join(__dirname, "../generated_resumes");
    if (!fs.existsSync(pdfDir)) fs.mkdirSync(pdfDir); // Create folder if not exists
    const pdfFileName = `resume_${resume._id}.pdf`;
    const pdfPath = path.join(pdfDir, pdfFileName);
    await generateResumePDF(resume, pdfPath); // Make sure your function can accept full path
    resume.pdfURL = `/generated_resumes/${pdfFileName}`;

    await resume.save();

    // Save initial version
    const version = new ResumeVersion({
      resumeId: resume._id,
      versionNumber: 1,
      data: {
        name: resume.name,
        email: resume.email,
        phone: resume.phone,
        skills: resume.skills,
        education: resume.education,
        experience: resume.experience,
        photo: resume.photo,
        qrCodeURL: resume.qrCodeURL,
        pdfURL: resume.pdfURL,
      },
    });
    await version.save();
    resume.activeVersion = version._id;
    await resume.save();

    // Send response with URLs
    res.status(201).json({
      success: true,
      message: "Resume created successfully",
      data: resume,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error creating resume",
      error: error.message,
    });
  }
};

// -----------------------------
// UPDATE RESUME → CREATE NEW VERSION
// -----------------------------
exports.updateResume = async (req, res) => {
  try {
    const resumeId = req.params.id;
    const resume = await Resume.findById(resumeId);
    if (!resume) return res.status(404).json({ success: false, message: "Resume not found" });

    const photoPath = req.file ? `/uploads/${req.file.filename}` : resume.photo;

    // Update resume fields
    Object.keys(req.body).forEach(key => {
      resume[key] = req.body[key];
    });
    resume.photo = photoPath;

    // Regenerate QR code
    const qrFileName = `qr_${resume._id}.png`;
    const qrPath = path.join(__dirname, "../uploads", qrFileName);
    const profileURL = `http://localhost:5173/profile/${resume._id}`;
    await QRCode.toFile(qrPath, profileURL);
    resume.qrCodeURL = `/uploads/${qrFileName}`;

    // Regenerate PDF
    const pdfDir = path.join(__dirname, "../generated_resumes");
    if (!fs.existsSync(pdfDir)) fs.mkdirSync(pdfDir);
    const pdfFileName = `resume_${resume._id}.pdf`;
    const pdfPath = path.join(pdfDir, pdfFileName);
    await generateResumePDF(resume, pdfPath);
    resume.pdfURL = `/generated_resumes/${pdfFileName}`;

    await resume.save();

    // Create new version
    const lastVersion = await ResumeVersion.find({ resumeId }).sort({ versionNumber: -1 }).limit(1);
    const newVersionNumber = lastVersion.length > 0 ? lastVersion[0].versionNumber + 1 : 1;

    const version = new ResumeVersion({
      resumeId: resume._id,
      versionNumber: newVersionNumber,
      data: {
        name: resume.name,
        email: resume.email,
        phone: resume.phone,
        skills: resume.skills,
        education: resume.education,
        experience: resume.experience,
        photo: resume.photo,
        qrCodeURL: resume.qrCodeURL,
        pdfURL: resume.pdfURL,
      },
    });
    await version.save();
    resume.activeVersion = version._id;
    await resume.save();

    res.status(200).json({
      success: true,
      message: "Resume updated and versioned",
      data: resume,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error updating resume",
      error: error.message,
    });
  }
};

// -----------------------------
// GET ALL VERSIONS OF A RESUME
// -----------------------------
exports.getResumeVersions = async (req, res) => {
  try {
    const resumeId = req.params.id;
    const versions = await ResumeVersion.find({ resumeId }).sort({ versionNumber: -1 });
    res.status(200).json({ success: true, data: versions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching versions", error: error.message });
  }
};

// -----------------------------
// GET A SINGLE VERSION BY ID
// -----------------------------
exports.getResumeVersionById = async (req, res) => {
  try {
    const versionId = req.params.versionId;
    const version = await ResumeVersion.findById(versionId);
    if (!version) return res.status(404).json({ success: false, message: "Version not found" });
    res.status(200).json({ success: true, data: version });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching version", error: error.message });
  }
};

// -----------------------------
// GET RESUME BY ID
// -----------------------------
exports.getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume) {
      return res.status(404).json({ success: false, message: "Resume not found" });
    }
    res.status(200).json({ success: true, data: resume });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching resume", error: error.message });
  }
};

// -----------------------------
// GET ALL RESUMES
// -----------------------------
exports.getAllResumes = async (_req, res) => {
  try {
    const resumes = await Resume.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: resumes });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching resumes", error: error.message });
  }
};
