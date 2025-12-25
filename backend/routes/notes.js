import express from "express";
import Note from "../models/Note.js";
import { requireAuth } from "../utils/auth.js";

const router = express.Router();

// Get all notes
router.get("/", requireAuth, async (req, res) => {
  const notes = await Note.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json({ notes });
});

// Add note
router.post("/", requireAuth, async (req, res) => {
  const { title, content, tags } = req.body;
  const note = await Note.create({ title, content, tags, userId: req.user.id });
  res.status(201).json({ message: "Note created", note });
});

// Update note
router.put("/:id", requireAuth, async (req, res) => {
  const { title, content, tags } = req.body;
  const updated = await Note.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    { title, content, tags },
    { new: true }
  );
  res.json({ message: "Note updated", note: updated });
});

// Delete note
router.delete("/:id", requireAuth, async (req, res) => {
  await Note.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  res.json({ message: "Note deleted" });
});

// Pin/unpin
router.patch("/:id/pin", requireAuth, async (req, res) => {
  const { isPinned } = req.body;
  const updated = await Note.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    { isPinned },
    { new: true }
  );
  res.json({ message: "Pin status updated", note: updated });
});

export default router;