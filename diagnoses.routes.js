const express = require("express");
const router = express.Router();
const Diagnosis = require("../models/Diagnosis.model");
const { auth, authPatient, authDoctor } = require("../middleware auth");

// Get patient diagnoses
router.get("/patient", authPatient, async (req, res) => {
  try {
    const diagnoses = await Diagnosis.find({ patient: req.userId })
      .sort({ createdAt: -1 })
      .limit(20);
    res.json(diagnoses);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get diagnosis by ID
router.get("/:id", authPatient, async (req, res) => {
  try {
    const diagnosis = await Diagnosis.findOne({
      _id: req.params.id,
      patient: req.userId,
    });
    if (!diagnosis) {
      return res.status(404).json({ error: "Diagnosis not found" });
    }
    res.json(diagnosis);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get doctor diagnoses
router.get("/doctor", authDoctor, async (req, res) => {
  try {
    const diagnoses = await Diagnosis.find({ doctor: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(diagnoses);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update diagnosis status
router.put("/:id/status", authDoctor, async (req, res) => {
  try {
    const diagnosis = await Diagnosis.findByIdAndUpdate(
      req.params.id,
      { 
        status: req.body.status,
        clinicalComments: req.body.comments,
        correctedAssessment: req.body.correctedAssessment,
      },
      { new: true }
    );
    if (!diagnosis) {
      return res.status(404).json({ error: "Diagnosis not found" });
    }
    res.json(diagnosis);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Approve diagnosis
router.put("/:id/approve", authDoctor, async (req, res) => {
  try {
    const diagnosis = await Diagnosis.findByIdAndUpdate(
      req.params.id,
      { 
        status: "Doctor Approved",
        approvalTimestamp: Date.now(),
        approvedBy: req.userId,
      },
      { new: true }
    );
    if (!diagnosis) {
      return res.status(404).json({ error: "Diagnosis not found" });
    }
    res.json(diagnosis);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;