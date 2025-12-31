const natural = require("natural");
const TfIdf = natural.TfIdf;

function findSkills(text, skills) {
  return skills.filter(skill => text.includes(skill));
}

function calculateSimilarity(resumeText, jobText) {
  const tfidf = new TfIdf();

  tfidf.addDocument(resumeText);
  tfidf.addDocument(jobText);

  let score = 0;
  tfidf.tfidfs(jobText, (i, measure) => {
    if (i === 0) score += measure;
  });

  return Math.min(Math.round(score * 10), 100);
}

function matchSkills(resumeSkills, jobSkills, resumeText, jobText) {
  const matched = resumeSkills.filter(skill =>
    jobSkills.includes(skill)
  );

  const missing = jobSkills.filter(skill =>
    !matched.includes(skill)
  );

  const tfidfScore = calculateSimilarity(resumeText, jobText);

  return {
    matched,
    missing,
    score: tfidfScore
  };
}



function detectSections(text) {
  const sections = {
    skills: false,
    education: false,
    experience: false,
    projects: false
  };

  if (text.includes("skill")) sections.skills = true;
  if (text.includes("education") || text.includes("degree"))
    sections.education = true;
  if (text.includes("experience") || text.includes("work"))
    sections.experience = true;
  if (text.includes("project"))
    sections.projects = true;

  return sections;
}

module.exports = { findSkills, matchSkills, detectSections };
