const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const { auth, authAdmin } = require("./middleware");
const AuditLog = mongoose.models.MedicalAuditLog || mongoose.model("MedicalAuditLog", new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  actorId: { type: String, required: true, index: true },
  actorName: { type: String, required: true },
  actorRole: { type: String, required: true },
  action: { type: String, required: true, index: true },
  entity: { type: String, required: true },
  entityId: { type: String, required: true },
  ipAddress: String,
  userAgent: String,
  createdAt: { type: String, required: true, index: true }
}, { timestamps: false }));

router.use(auth, authAdmin);

router.get("/", async (req, res) => {
  try {
    const logs = await AuditLog.find()
      .sort({ createdAt: -1 })
      .limit(100);
    res.json(logs);
  } catch (error) {
    console.error("Failed to load audit logs:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// Get logs for specific entity
router.get("/:entity/:entityId", async (req, res) => {
  try {
    const logs = await AuditLog.find({
      entity: req.params.entity,
      entityId: req.params.entityId,
    })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(logs);
  } catch (error) {
    console.error("Failed to load entity audit logs:", error);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;