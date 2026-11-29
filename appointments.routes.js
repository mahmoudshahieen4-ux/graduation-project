const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment.model");
const { auth, authPatient, authDoctor } = require("../middleware auth");

// Get patient appointments
router.get("/patient", authPatient, async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.userId })
      .sort({ date: -1 })
      .limit(20);
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get doctor appointments
router.get("/doctor", authDoctor, async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctor: req.userId })
      .sort({ date: -1 })
      .limit(50);
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Create appointment
router.post("/", authPatient, async (req, res) => {
  try {
    const { doctorId, specialty, type, date, time, reason } = req.body;
    const appointment = new Appointment({
      patient: req.userId,
      doctor: doctorId,
      specialty,
      type,
      date: new Date(date),
      time,
      reason,
      status: "pending",
    });
    await appointment.save();
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update appointment status
router.put("/:id/status", authDoctor, async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!appointment) {
      return res.status(404).json({ error: "Appointment not found" });
    }
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Cancel appointment
router.put("/:id/cancel", authPatient, async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { 
        status: "cancelled",
        cancellationReason: req.body.reason,
      },
      { new: true }
    );
    if (!appointment) {
      return res.status(404).json({ error: "Appointment not found" });
    }
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;