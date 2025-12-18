
const express = require("express");
const router = express.Router();

const questions = [
  { q: "What is photosynthesis?", a: "Process by which plants make food", options: ["Respiration","Digestion","Process by which plants make food","Transpiration"], correct: 2 },
  { q: "Unit of force?", a: "Newton", options: ["Joule","Pascal","Newton","Watt"], correct: 2 },
  { q: "Gas essential for breathing?", a: "Oxygen", options: ["CO2","Oxygen","Nitrogen","Hydrogen"], correct: 1 },
  { q: "Largest organ in human body?", a: "Skin", options: ["Heart","Skin","Liver","Brain"], correct: 1 },
  { q: "Boiling point of water?", a: "100°C", options: ["0°C","50°C","100°C","150°C"], correct: 2 },
  { q: "Energy stored in food?", a: "Chemical energy", options: ["Heat","Light","Chemical","Sound"], correct: 2 },
  { q: "Which is a renewable resource?", a: "Wind", options: ["Coal","Petroleum","Wind","Gas"], correct: 2 },
  { q: "Blood cells that fight infection?", a: "WBC", options: ["RBC","Platelets","WBC","Plasma"], correct: 2 },
  { q: "Force that pulls objects down?", a: "Gravity", options: ["Magnetism","Friction","Gravity","Pressure"], correct: 2 },
  { q: "Green pigment in plants?", a: "Chlorophyll", options: ["Hemoglobin","Chlorophyll","Melanin","Keratin"], correct: 1 },
];

router.get("/questions", (req, res) => res.json(questions));

router.post("/submit", (req, res) => {
  const { answers } = req.body;
  let score = 0;
  let report = { strengths: [], weaknesses: [] };

  answers.forEach((ans, i) => {
    if (ans === questions[i].correct) {
      score++;
      report.strengths.push(questions[i].q);
    } else {
      report.weaknesses.push(questions[i].q);
    }
  });

  res.json({
    score,
    total: questions.length,
    report: {
      strengths: report.strengths,
      weaknesses: report.weaknesses,
      suggestion: "Revise weak topics and practice more MCQs."
    }
  });
});

module.exports = router;
