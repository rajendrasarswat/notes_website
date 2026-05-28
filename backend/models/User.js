/**
 * USER MODEL
 * ----------
 * Stores login details for each person using the app.
 *
 * Important: We never store plain password text.
 * We store a hashed password (encrypted-looking string).
 */

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);
