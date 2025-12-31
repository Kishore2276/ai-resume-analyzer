const express = require("express");
const multer = require("multer");

const extractText = require("../utils/extractText");
const skills = require("../utils/skills");
const {
  findSkills,
  matchSkills,
  detectSections
} = require("../utils/matcher");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("resume"), async (req, res) => {
  try {
    // 1️⃣ Extract resume text
    const resumeText = (
      await extractText(req.file.path)
    ).toLowerCase();

    // 2️⃣ Get job description
    const jobText = req.body.job
      ? req.body.job.toLowerCase()
      : "";

    // 3️⃣ ROLE-BASED ANALYSIS (THIS IS THE PART YOU ASKED ABOUT ✅)
    const role = req.body.role || "fullstack";
    const roleSkills = skills[role] || skills.fullstack;

    // 4️⃣ Detect resume sections
    const sections = detectSections(resumeText);

    // 5️⃣ Skill extraction (ROLE BASED)
    const resumeSkills = findSkills(resumeText, roleSkills);
    const jobSkills = roleSkills;

    // 6️⃣ Matching logic
    const result = matchSkills(
      resumeSkills,
      jobSkills,
      resumeText,
      jobText
    );

    // 7️⃣ Send response
    res.json({
      role,
      resumeSkills,
      jobSkills,
      sections,
      ...result
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Resume analysis failed"
    });
  }
});

module.exports = router;
