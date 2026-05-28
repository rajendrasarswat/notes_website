/**
 * DATABASE CONNECTION
 * -------------------
 * This file has ONE job: connect our Node server to MongoDB.
 *
 * Think of MongoDB as a filing cabinet. Mongoose is the librarian
 * that knows how to talk to that cabinet using JavaScript.
 */

const mongoose = require("mongoose");
const dns = require("dns");

const connectDB = async () => {
  try {
    // Optional local fix: some ISPs block Atlas SRV DNS lookups.
    // Keep this OFF in cloud unless needed.
    if (process.env.FORCE_GOOGLE_DNS === "true") {
      dns.setServers(["8.8.8.8", "8.8.4.4"]);
    }

    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing. Add it in environment variables.");
    }
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing. Add it in environment variables.");
    }

    // mongoose.connect() opens a persistent connection to MongoDB
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    // If the database is unreachable, stop the server with a clear error
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
