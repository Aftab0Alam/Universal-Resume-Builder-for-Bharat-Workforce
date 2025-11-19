const PdfPrinter = require("pdfmake");
const QRCode = require("qrcode");
const fs = require("fs");
const path = require("path");

// ---------- Fonts ----------
const fonts = {
  Roboto: {
    normal: path.join(__dirname, "../fonts/Roboto-VariableFont_wdth,wght.ttf"),
    bold: path.join(__dirname, "../fonts/Roboto-VariableFont_wdth,wght.ttf"), // same file for bold
    italics: path.join(__dirname, "../fonts/Roboto-Italic-VariableFont_wdth,wght.ttf"),
    bolditalics: path.join(__dirname, "../fonts/Roboto-Italic-VariableFont_wdth,wght.ttf"),
  },
};

const printer = new PdfPrinter(fonts);

// ---------- Generate PDF Function ----------
async function generateResumePDF(resumeData, outputPath) {
  const { _id, name, email, phone, skills, experience, education } = resumeData;

  // Allow legacy calls without outputPath
  const resolvedOutputPath =
    outputPath ||
    path.join(
      __dirname,
      "../generated_resumes",
      `${name?.replace(/\s+/g, "_") || "resume"}_${Date.now()}.pdf`
    );

  // Ensure output folder exists
  const outputDir = path.dirname(resolvedOutputPath);
  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

  // Generate QR Code for profile URL
  const profileURL = `http://localhost:5173/profile/${_id || "preview"}`;
  const qrCodeDataURL = await QRCode.toDataURL(profileURL);

  // Convert strings into bullet points
  const skillList = skills
    ? skills.split(",").map((s) => "• " + s.trim())
    : ["No skills added"];

  const expList = experience
    ? experience.split("\n").map((e) => "• " + e.trim())
    : ["No experience added"];

  const eduList = education
    ? education.split("\n").map((e) => "• " + e.trim())
    : ["No education added"];

  // PDF layout
  const docDefinition = {
    content: [
      { text: name || "Unnamed User", style: "header" },
      { text: `Email: ${email || "N/A"}` },
      { text: `Phone: ${phone || "N/A"}` },

      { text: "\nSKILLS", style: "subheader" },
      ...skillList.map((s) => ({ text: s })),

      { text: "\nEXPERIENCE", style: "subheader" },
      ...expList.map((e) => ({ text: e })),

      { text: "\nEDUCATION", style: "subheader" },
      ...eduList.map((e) => ({ text: e })),

      { text: "\nProfile QR Code", style: "subheader" },
      { image: qrCodeDataURL, width: 120 },
    ],

    styles: {
      header: { fontSize: 26, bold: true, margin: [0, 0, 0, 10] },
      subheader: { fontSize: 18, bold: true, margin: [0, 15, 0, 8] },
    },

    defaultStyle: { font: "Roboto" },
  };

  const pdfDoc = printer.createPdfKitDocument(docDefinition);

  // Write PDF to file
  return new Promise((resolve, reject) => {
    const stream = fs.createWriteStream(resolvedOutputPath);
    pdfDoc.pipe(stream);
    pdfDoc.end();

    stream.on("finish", () => resolve(resolvedOutputPath));
    stream.on("error", reject);
  });
}

module.exports = generateResumePDF;
