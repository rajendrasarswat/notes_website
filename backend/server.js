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
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL || "";

// --- Middleware (runs on EVERY request before routes) ---

// cors: allows browser apps from approved origins to call this API
// Local dev usually uses http://localhost:5173
// Production uses FRONTEND_URL (your Vercel URL)
const allowedOrigins = ["http://localhost:5173"];
if (FRONTEND_URL) {
  allowedOrigins.push(FRONTEND_URL);
}

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser tools (like Postman) where origin may be undefined
      if (!origin) return callback(null, true);

      // Allow Vercel deployment domains for beginner-friendly deployments
      if (origin.endsWith(".vercel.app")) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
  })
);

// express.json: parses incoming JSON bodies (from POST requests)
app.use(express.json());

// --- Routes ---

// Health check — useful to verify the server is running
app.get("/", (req, res) => {
  res.json({ message: "Notes API is running" });
});

// Mount note routes under /api/notes
app.use("/api/notes", noteRoutes);
app.use("/api/auth", authRoutes);

// --- Start server ---

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
