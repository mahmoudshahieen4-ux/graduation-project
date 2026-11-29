const express = require("express");
const router = express.Router();
const Doctor = require("./models/Doctor.model");
const Specialty = require("./models/Specialty.model");
const { auth, authDoctor } = require("../middleware/auth");

// Get all specialties
router.get("/specialties", async (req, res) => {
  try {
    const specialties = await Specialty.find({ isActive: true }).sort({ order: 1 });
    res.json(specialties);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get doctor profile
router.get("/profile/:id", auth, async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ user: req.userId }).populate("user", "name email");
    if (!doctor) {
      return res.status(404).json({ error: "Doctor not found" });
    }
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update doctor profile
router.put("/profile", authDoctor, async (req, res) => {
  try {
    const doctor = await Doctor.findOneAndUpdate(
      { user: req.userId },
      { $set: req.body },
      { new: true }
    );
    if (!doctor) {
      return res.status(404).json({ error: "Doctor not found" });
    }
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;