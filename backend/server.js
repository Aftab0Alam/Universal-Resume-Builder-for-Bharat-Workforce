require("dotenv").config();   // Load .env variables

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db"); // DB connection file

// Import Routes
const resumeRoutes = require("./routes/resumeRoutes");
const commentRoutes = require("./routes/commentsRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());


// Make uploads folder public (VERY IMPORTANT)
app.use("/uploads", express.static("uploads"));
app.use("/generated_resumes", express.static("generated_resumes")); // ← add this

app.use("/pdfs", express.static("pdfs"));


// Connect MongoDB Atlas
connectDB();

// Basic API Route
app.get("/", (req, res) => {
  res.send("API is working...");
});

// Resume API Routes
app.use("/api/resume", resumeRoutes);
app.use("/api/comments", commentRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
