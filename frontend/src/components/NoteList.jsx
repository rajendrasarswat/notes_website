/**
 * NOTE LIST COMPONENT
 * -------------------
 * Displays all notes passed in via props.
 *
 * Props:
 *   notes      → array from App's state
 *   onDeleteNote → function to call when user clicks Delete
 *
 * This component does NOT fetch data itself.
 * The parent (App) owns the data — this is a common pattern.
 */

function NoteList({ notes, onDeleteNote }) {
  if (notes.length === 0) {
    return <p className="empty">No notes yet. Add one above!</p>;
  }

  return (
    <ul className="note-list">
      {notes.map((note) => (
        <li key={note._id} className="note-card">
          <h3>{note.title}</h3>
          {note.content && <p>{note.content}</p>}
          <small>{new Date(note.createdAt).toLocaleString()}</small>
          <br />
          <button onClick={() => onDeleteNote(note._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default NoteList;
