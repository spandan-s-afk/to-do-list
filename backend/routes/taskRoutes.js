const express = require("express");
const Task = require("../models/taskModel");
const router = express.Router();

// Get all tasks (sorted by start time if present)
router.get("/", async (req, res) => {
  const tasks = await Task.find().sort({ startTime: 1, createdAt: -1 });
  res.json(tasks);
});

// Add a task  ✅ accepts startTime and endTime like "09:30"
router.post("/", async (req, res) => {
  const { title, startTime, endTime } = req.body;

  // (light) validation: if both provided, ensure start <= end
  const toMinutes = (t) => (t ? parseInt(t.split(":")[0]) * 60 + parseInt(t.split(":")[1]) : null);
  if (startTime && endTime && toMinutes(startTime) > toMinutes(endTime)) {
    return res.status(400).json({ message: "startTime must be before endTime" });
  }

  const task = new Task({ title, startTime, endTime });
  await task.save();
  res.json(task);
});

// Toggle completion
router.put("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.completed = !task.completed;
  await task.save();
  res.json(task);
});

// Delete
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});

module.exports = router;
