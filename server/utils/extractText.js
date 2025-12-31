const fs = require("fs");
const pdf = require("pdf-parse");

async function extractText(filePath) {
  const buffer = fs.readFileSync(filePath);
  const data = await pdf(buffer);
  return data.text.toLowerCase();
}

module.exports = extractText;
