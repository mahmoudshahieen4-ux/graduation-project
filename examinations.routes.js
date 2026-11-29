const express = require("express");
const router = express.Router();
const Examination = require("../models/MedicalExamination.model");
const { auth, authPatient, authDoctor } = require("../middleware/auth");

// Get all examinations (with filtering)
router.get("/", authDoctor, async (req, res) => {
  try {
    const filter = {};
    if (req.query.specialty) filter.specialty = req.query.specialty;
    if (req.query.status) filter.status = req.query.status;
    
    const examinations = await Examination.find(filter)
      .sort({ uploadedAt: -1 })
      .limit(50);
    res.json(examinations);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get examination by ID
router.get("/:id", authDoctor, async (req, res) => {
  try {
    const examination = await Examination.findById(req.params.id);
    if (!examination) {
      return res.status(404).json({ error: "Examination not found" });
    }
    res.json(examination);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update examination status
router.put("/:id/status", authDoctor, async (req, res) => {
  try {
    const examination = await Examination.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!examination) {
      return res.status(404).json({ error: "Examination not found" });
    }
    res.json(examination);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Add AI result
router.put("/:id/ai-result", authDoctor, async (req, res) => {
  try {
    const examination = await Examination.findByIdAndUpdate(
      req.params.id,
      { aiResult: req.body.aiResult },
      { new: true }
    );
    if (!examination) {
      return res.status(404).json({ error: "Examination not found" });
    }
    res.json(examination);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;