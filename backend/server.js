/**
 * SERVER ENTRY POINT
 * ------------------
 * This is where the backend starts. It:
 *   1. Loads environment variables (.env)
 *   2. Connects to MongoDB
 *   3. Creates an Express web server
 *   4. Registers routes (API endpoints)
 *   5. Listens on a port for incoming requests
 */

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const noteRoutes = require("./routes/noteRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware (runs on EVERY request before routes) ---

// cors: allows our React app (different port) to call this API
app.use(cors());

// express.json: parses incoming JSON bodies (from POST requests)
app.use(express.json());

// --- Routes ---

// Health check — useful to verify the server is running
app.get("/", (req, res) => {
  res.json({ message: "Notes API is running" });
});

// Mount note routes under /api/notes
app.use("/api/notes", noteRoutes);

// --- Start server ---

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
