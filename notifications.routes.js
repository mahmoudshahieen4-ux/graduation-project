const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Notification = mongoose.models.MedicalNotification || mongoose.model("MedicalNotification", new mongoose.Schema({
  recipient: { type: String, enum: ["patient", "doctor"], required: true },
  recipientId: { type: String, required: true, index: true },
  type: { type: String, required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  relatedEntity: String,
  relatedId: String,
  read: { type: Boolean, default: false }
}, { timestamps: true }));
const { auth, authPatient, authDoctor } = require("./middleware");

// Get notifications for patient
router.get("/patient", auth, authPatient, async (req, res) => {
  try {
    const notifications = await Notification.find({ recipient: "patient", recipientId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get notifications for doctor
router.get("/doctor", auth, authDoctor, async (req, res) => {
  try {
    const notifications = await Notification.find({ recipient: "doctor", recipientId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Mark notification as read
router.put("/:id/read", auth, authPatient, async (req, res) => {
  try {
    const updated = await Notification.findOneAndUpdate(
      { _id: req.params.id, recipient: "patient", recipientId: req.userId },
      { $set: { read: true } },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: "Notification not found." });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Mark all as read
router.put("/read-all", auth, authPatient, async (req, res) => {
  try {
    await Notification.updateMany(
      { recipient: "patient", recipientId: req.userId, read: false },
      { read: true }
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;