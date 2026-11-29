const express = require("express");
const router = express.Router();
const MedicalReport = require("../models/MedicalReport.model");
const { auth, authPatient, authDoctor } = require("../middleware auth");

// Get patient reports
router.get("/patient", authPatient, async (req, res) => {
  try {
    const reports = await MedicalReport.find({ patient: req.userId })
      .sort({ createdAt: -1 })
      .limit(20);
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get report by ID
router.get("/:id", authPatient, async (req, res) => {
  try {
    const report = await MedicalReport.findOne({
      _id: req.params.id,
      patient: req.userId,
    });
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get doctor reports
router.get("/doctor", authDoctor, async (req, res) => {
  try {
    const reports = await MedicalReport.find({
      reviewingDoctor: req.userId,
    })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update report status
router.put("/:id/status", authDoctor, async (req, res) => {
  try {
    const report = await MedicalReport.findByIdAndUpdate(
      req.params.id,
      { doctorReviewStatus: req.body.status, reviewingDoctor: req.userId },
      { new: true }
    );
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Add doctor comments
router.put("/:id/comments", authDoctor, async (req, res) => {
  try {
    const report = await MedicalReport.findByIdAndUpdate(
      req.params.id,
      { doctorComments: req.body.comments },
      { new: true }
    );
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Approve report
router.put("/:id/approve", authDoctor, async (req, res) => {
  try {
    const report = await MedicalReport.findByIdAndUpdate(
      req.params.id,
      { 
        doctorReviewStatus: "Doctor Approved",
        approvalDate: Date.now(),
        reviewingDoctor: req.userId,
      },
      { new: true }
    );
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;