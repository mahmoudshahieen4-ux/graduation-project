const express = require("express");
const router = express.Router();
const AIModel = require("../models/AIModel.model");

// Get all AI models
router.get("/", async (req, res) => {
  try {
    const models = await AIModel.find({ isActive: true });
    res.json(models);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get single model
router.get("/:id", async (req, res) => {
  try {
    const model = await AIModel.findById(req.params.id);
    if (!model) {
      return res.status(404).json({ error: "Model not found" });
    }
    res.json(model);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Create model
router.post("/", async (req, res) => {
  try {
    const model = new AIModel(req.body);
    await model.save();
    res.status(201).json(model);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update model
router.put("/:id", async (req, res) => {
  try {
    const model = await AIModel.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    if (!model) {
      return res.status(404).json({ error: "Model not found" });
    }
    res.json(model);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;