import express from "express";
import Enrollment from "../models/Enrollment.js";

const router = express.Router();   // ✅ define router first

// Add new enrollment
router.post("/", async (req, res) => {
  try {
    const enrollment = new Enrollment(req.body);
    const savedEnrollment = await enrollment.save();
    res.status(201).json(savedEnrollment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get all enrollments
router.get("/", async (req, res) => {
  try {
    const enrollments = await Enrollment.find();
    res.json(enrollments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;   // ✅ must export default
