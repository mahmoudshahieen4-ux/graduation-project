const express = require("express");
const router = express.Router();
const Referral = require("../models/Referral.model");
const { auth, authPatient, authDoctor } = require("../middleware auth");

// Get patient referrals
router.get("/patient", authPatient, async (req, res) => {
  try {
    const referrals = await Referral.find({ patient: req.userId })
      .sort({ referralDate: -1 })
      .limit(20);
    res.json(referrals);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get referring doctor referrals
router.get("/referring", authDoctor, async (req, res) => {
  try {
    const referrals = await Referral.find({ referringDoctor: req.userId })
      .sort({ referralDate: -1 })
      .limit(50);
    res.json(referrals);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get receiving doctor referrals
router.get("/receiving", authDoctor, async (req, res) => {
  try {
    const referrals = await Referral.find({ receivingDoctor: req.userId })
      .sort({ referralDate: -1 })
      .limit(50);
    res.json(referrals);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Create referral
router.post("/", authDoctor, async (req, res) => {
  try {
    const {
      patientId,
      receivingDoctorId,
      specialty,
      reason,
    } = req.body;
    const referral = new Referral({
      patient: patientId,
      referringDoctor: req.userId,
      receivingDoctor: receivingDoctorId,
      specialty,
      reason,
      referralDate: new Date(),
      status: "pending",
    });
    await referral.save();
    
    // TODO: Send notification to receiving doctor
    
    res.status(201).json(referral);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update referral status
router.put("/:id/status", authReceiverDoctor, async (req, res) => {
  try {
    const referral = await Referral.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, notes: req.body.notes },
      { new: true }
    );
    if (!referral) {
      return res.status(404).json({ error: "Referral not found" });
    }
    res.json(referral);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;