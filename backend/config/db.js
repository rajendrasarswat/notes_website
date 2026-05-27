/**
 * DATABASE CONNECTION
 * -------------------
 * This file has ONE job: connect our Node server to MongoDB.
 *
 * Think of MongoDB as a filing cabinet. Mongoose is the librarian
 * that knows how to talk to that cabinet using JavaScript.
 */

const dns = require("dns");
const mongoose = require("mongoose");

// Some networks fail SRV lookups on the default DNS; Atlas needs SRV for mongodb+srv://
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
  try {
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
