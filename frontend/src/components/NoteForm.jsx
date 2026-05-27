/**
 * NOTE FORM COMPONENT
 * -------------------
 * A React "component" is a reusable piece of UI.
 *
 * This component:
 *   - Shows input fields for title and content
 *   - Keeps form values in LOCAL state (useState)
 *   - Calls onAddNote() when user clicks "Add Note"
 *
 * Props (onAddNote) = data/functions passed DOWN from parent (App)
 */

import { useState } from "react";

function NoteForm({ onAddNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault(); // stop page reload on form submit

    if (!title.trim()) return;

    // Tell parent App to create the note
    onAddNote(title.trim(), content.trim());

    // Clear the form
    setTitle("");
    setContent("");
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Note content (optional)"
        rows={3}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button type="submit">Add Note</button>
    </form>
  );
}

export default NoteForm;
