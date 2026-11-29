const express = require("express");
const router = express.Router();
const FollowUp = require("../models/FollowUp.model");
const { auth, authPatient, authDoctor } = require("../middleware auth");

// Get patient follow-ups
router.get("/patient", authPatient, async (req, res) => {
  try {
    const followups = await FollowUp.find({ patient: req.userId })
      .sort({ followUpDate: -1 })
      .limit(20);
    res.json(followups);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get doctor follow-ups
router.get("/doctor", authDoctor, async (req, res) => {
  try {
    const followups = await FollowUp.find({ doctor: req.userId })
      .sort({ followUpDate: -1 })
      .limit(50);
    res.json(followups);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Create follow-up
router.post("/", authDoctor, async (req, res) => {
  try {
    const {
      patientId,
      reason,
      requiredExaminations,
      patientInstructions,
    } = req.body;
    const followUp = new FollowUp({
      patient: patientId,
      doctor: req.userId,
      followUpDate: new Date(req.body.followUpDate),
      reason,
      requiredExaminations,
      patientInstructions,
      status: "pending",
    });
    await followUp.save();
    res.status(201).json(followUp);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update follow-up status
router.put("/:id/status", authDoctor, async (req, res) => {
  try {
    const followUp = await FollowUp.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!followUp) {
      return res.status(404).json({ error: "Follow-up not found" });
    }
    res.json(followUp);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;