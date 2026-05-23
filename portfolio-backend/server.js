const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// File where we save submitted briefs
const briefsFilePath = path.join(__dirname, "briefs.json");

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

function readBriefsFromFile() {
  if (!fs.existsSync(briefsFilePath)) {
    return [];
  }

  const fileData = fs.readFileSync(briefsFilePath, "utf-8");

  if (!fileData) {
    return [];
  }

  return JSON.parse(fileData);
}

function saveBriefsToFile(briefs) {
  fs.writeFileSync(briefsFilePath, JSON.stringify(briefs, null, 2));
}

app.post("/api/briefs", (req, res) => {
  const data = req.body;

  const selectedFeatures = Object.entries(data.features || {})
    .filter(([featureName, isSelected]) => isSelected)
    .map(([featureName]) => featureName);

  let complexity = "Simple";

  if (selectedFeatures.length >= 2) {
    complexity = "Medium";
  }

  if (selectedFeatures.length >= 4 || data.websiteType === "shop") {
    complexity = "Advanced";
  }

  const savedBrief = {
    id: Date.now(),
    createdAt: new Date().toISOString(),
    ...data,
    selectedFeatures,
    complexity,
  };

  const briefs = readBriefsFromFile();
  briefs.push(savedBrief);
  saveBriefsToFile(briefs);

  console.log("Saved new project brief:");
  console.log(savedBrief);

  res.json({
    success: true,
    message: "Project brief saved successfully!",
    recommendation: {
      summary: `Hi ${data.name || "there"}, your ${data.websiteType} project looks like a ${complexity.toLowerCase()} project.`,
      complexity,
      selectedFeatures,
      nextStep: "Your project brief was saved. Next, we can build an admin page to view all submissions.",
    },
  });
});

app.get("/api/briefs", (req, res) => {
  const briefs = readBriefsFromFile();

  res.json({
    success: true,
    count: briefs.length,
    briefs,
  });
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});