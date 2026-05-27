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
const {
  getNotes,
  createNote,
  deleteNote,
} = require("../controllers/noteController");

const router = express.Router();

// All routes in this file are prefixed with /api/notes (see server.js)

router.get("/", getNotes); // GET /api/notes
router.post("/", createNote); // POST /api/notes
router.delete("/:id", deleteNote); // DELETE /api/notes/:id

module.exports = router;
