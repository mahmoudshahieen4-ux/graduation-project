const express = require("express");
const router = express.Router();
const Patient = require("./models/Patient.model");
const Examination = require("./models/MedicalExamination.model");
const { auth, authPatient, authDoctor } = require("../middleware/auth");

// Get patient profile
router.get("/profile", authPatient, async (req, res) => {
  try {
    const patient = await Patient.findOne({ user: req.userId });
    if (!patient) {
      return res.status(404).json({ error: "Patient not found" });
    }
    res.json(patient);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update patient profile
router.put("/profile", authPatient, async (req, res) => {
  try {
    const patient = await Patient.findOneAndUpdate(
      { user: req.userId },
      { $set: req.body },
      { new: true }
    );
    res.json(patient);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get patient examinations
router.get("/examinations", authPatient, async (req, res) => {
  try {
    const examinations = await Examination.find({ patient: req.userId })
      .sort({ uploadedAt: -1 })
      .limit(20);
    res.json(examinations);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get single examination
router.get("/examinations/:id", authPatient, async (req, res) => {
  try {
    const examination = await Examination.findOne({
      _id: req.params.id,
      patient: req.userId,
    });
    if (!examination) {
      return res.status(404).json({ error: "Examination not found" });
    }
    res.json(examination);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Upload examination
router.post("/examinations", authPatient, async (req, res) => {
  try {
    const { specialty, scanType, fileUrl } = req.body;
    const examination = new Examination({
      patient: req.userId,
      specialty,
      scanType,
      fileUrl,
      status: "pending",
    });
    await examination.save();
    res.status(201).json(examination);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;