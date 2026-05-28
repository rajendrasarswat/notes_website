/**
 * EXPRESS ROUTES
 * --------------
 * Routes are like a reception desk: they listen for HTTP requests
 * and forward them to the right controller function.
 *
 * HTTP methods used here:
 *   GET    → read data
 *   POST   → create data
 *   DELETE → remove data
 */

const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  getNotes,
  createNote,
  deleteNote,
} = require("../controllers/noteController");

const router = express.Router();

// All routes in this file are prefixed with /api/notes (see server.js)

router.get("/", protect, getNotes); // GET /api/notes
router.post("/", protect, createNote); // POST /api/notes
router.delete("/:id", protect, deleteNote); // DELETE /api/notes/:id

module.exports = router;
