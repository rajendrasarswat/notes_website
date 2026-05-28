/**
 * CONTROLLERS
 * -----------
 * Controllers contain the BUSINESS LOGIC — the "what to do" when
 * someone hits an API endpoint.
 *
 * Routes say:  "When GET /api/notes arrives, call getNotes()"
 * Controllers say: "getNotes() should fetch all notes from MongoDB"
 *
 * Keeping logic here (not in routes) is a common real-world pattern.
 * It keeps files small and responsibilities clear.
 */

const Note = require("../models/Note");

// GET all notes
const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user.id }).sort({ createdAt: -1 }); // newest first
    res.json(notes); // send JSON back to the client
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch notes" });
  }
};

// POST create a new note
const createNote = async (req, res) => {
  try {
    const { title, content } = req.body; // data sent from React form

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }

    const note = await Note.create({ title, content, user: req.user.id });
    res.status(201).json(note); // 201 = "created successfully"
  } catch (error) {
    res.status(500).json({ message: "Failed to create note" });
  }
};

// DELETE a note by its MongoDB _id
const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.json({ message: "Note deleted", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete note" });
  }
};

module.exports = { getNotes, createNote, deleteNote };
