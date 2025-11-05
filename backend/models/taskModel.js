const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    completed: { type: Boolean, default: false },
    // NEW: simple HH:mm strings so it's easy to enter and display
    startTime: { type: String }, // e.g. "09:30"
    endTime: { type: String },   // e.g. "11:00"
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

module.exports = mongoose.model("Task", taskSchema);
