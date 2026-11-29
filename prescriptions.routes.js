const express = require("express");
const router = express.Router();
const Prescription = require("../models/Prescription.model");
const { auth, authPatient, authDoctor } = require("../middleware auth");

// Get patient prescriptions
router.get("/patient", authPatient, async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patient: req.userId })
      .sort({ prescriptionDate: -1 })
      .limit(20);
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Create prescription
router.post("/", authDoctor, async (req, res) => {
  try {
    const {
      patientId,
      medicationName,
      dosage,
      frequency,
      duration,
      instructions,
      warnings,
    } = req.body;
    const prescription = new Prescription({
      patient: patientId,
      doctor: req.userId,
      medicationName,
      dosage,
      frequency,
      duration,
      instructions,
      warnings,
      prescriptionDate: new Date(),
      status: "active",
    });
    await prescription.save();
    res.status(201).json(prescription);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update prescription status
router.put("/:id/status", authDoctor, async (req, res) => {
  try {
    const prescription = await Prescription.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!prescription) {
      return res.status(404).json({ error: "Prescription not found" });
    }
    res.json(prescription);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;