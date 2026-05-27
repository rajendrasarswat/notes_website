/**
 * DATABASE CONNECTION
 * -------------------
 * This file has ONE job: connect our Node server to MongoDB.
 *
 * Think of MongoDB as a filing cabinet. Mongoose is the librarian
 * that knows how to talk to that cabinet using JavaScript.
 */

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing. Add it in environment variables.");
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
