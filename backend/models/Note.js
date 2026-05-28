/**
 * MONGODB MODEL (Schema)
 * ----------------------
 * A "model" describes what ONE note looks like in the database.
 *
 * Real-world analogy:
 *   - Model  = a form template ("Title: ___, Content: ___")
 *   - Document = one filled-out form stored in MongoDB
 *   - Collection = a folder of many documents (here: "notes")
 */

const mongoose = require("mongoose");

// Define the shape of every note document
const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true, // must have a title
      trim: true, // remove extra spaces at start/end
    },
    content: {
      type: String,
      default: "", // optional body text
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// "Note" is the name of the collection in MongoDB (lowercased + pluralized)
module.exports = mongoose.model("Note", noteSchema);
