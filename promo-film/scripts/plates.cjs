#!/usr/bin/env node
// Regenerate src/plates.json so the film renders with or without the AI plates.
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const publicDir = path.join(root, "public");
const out = path.join(root, "src", "plates.json");

// First matching candidate wins; order = preference.
const candidates = {
  hero: ["plates/plate-01-title-papers.jpg", "plates/hero.jpg", "plates/hero.png"],
  report: ["plates/plate-02-report-spread.jpg", "plates/report.jpg", "plates/report.png"],
  seal: ["plates/plate-03-glass-checkpoint.jpg", "plates/seal.jpg", "plates/seal.png"],
};

const resolve = (list) => list.find((rel) => fs.existsSync(path.join(publicDir, rel))) ?? null;

const plates = {
  hero: resolve(candidates.hero),
  report: resolve(candidates.report),
  seal: resolve(candidates.seal),
  score_audio: fs.existsSync(path.join(publicDir, "score.wav")),
};

fs.writeFileSync(out, JSON.stringify(plates, null, 2) + "\n");
console.log("plates:", JSON.stringify(plates));
