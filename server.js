const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");

dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: true }));
app.use(helmet());
app.use(morgan("combined"));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/ai-doctor")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.use("/api/auth", require("./auth.routes"));
app.use("/api/doctors", require("./doctors.routes"));
app.use("/api/patients", require("./patients.routes"));
app.use("/api/examinations", require("./examinations.routes"));
app.use("/api/reports", require("./reports.routes"));
app.use("/api/diagnoses", require("./diagnoses.routes"));
app.use("/api/notifications", require("./notifications.routes"));
app.use("/api/appointments", require("./appointments.routes"));
app.use("/api/prescriptions", require("./prescriptions.routes"));
app.use("/api/referrals", require("./referrals.routes"));
app.use("/api/followups", require("./followups.routes"));
app.use("/api/ai-models", require("./ai-models.routes"));
app.use("/api/audit-logs", require("./audit-logs.routes"));

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date() });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;