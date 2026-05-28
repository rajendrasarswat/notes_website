/**
 * APP COMPONENT (Main Controller of the Frontend)
 * -----------------------------------------------
 * App is the "brain" of the React side. It:
 *   1. Holds shared STATE (the list of notes)
 *   2. Loads notes from the API when the page opens (useEffect)
 *   3. Passes data and handlers down to child components
 *
 * STATE MANAGEMENT (basics):
 *   useState  → stores data that can change (notes, loading, error)
 *   useEffect → runs code when the component first appears (load notes)
 *
 * Data flow:
 *   App (state) → NoteList (display)
 *   App (handler) ← NoteForm (user action)
 *   App → notesApi → Express → MongoDB
 */

import { useState, useEffect } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import AuthForm from "./components/AuthForm";
import { fetchNotes, addNote, removeNote } from "./api/notesApi";
import { signupUser, loginUser } from "./api/authApi";
import "./App.css";

function App() {
  // --- STATE: data that drives what the user sees ---
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState("");
  const [authMode, setAuthMode] = useState("login");
  const [userEmail, setUserEmail] = useState(localStorage.getItem("userEmail") || "");
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  // --- LOAD NOTES when app first opens ---
  useEffect(() => {
    if (token) {
      loadNotes();
    } else {
      setLoading(false);
    }
  }, [token]);

  function saveAuth(data) {
    localStorage.setItem("token", data.token);
    localStorage.setItem("userEmail", data.user.email);
    setToken(data.token);
    setUserEmail(data.user.email);
  }

  async function handleSignup(email, password) {
    try {
      setAuthLoading(true);
      setError("");
      const data = await signupUser(email, password);
      saveAuth(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogin(email, password) {
    try {
      setAuthLoading(true);
      setError("");
      const data = await loginUser(email, password);
      saveAuth(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setAuthLoading(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    setToken("");
    setUserEmail("");
    setNotes([]);
    setAuthMode("login");
  }

  async function loadNotes() {
    try {
      setLoading(true);
      setError("");
      const data = await fetchNotes(); // API call → backend → MongoDB
      setNotes(data); // update state → React re-renders the list
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // --- CREATE a new note ---
  async function handleAddNote(title, content) {
    try {
      setError("");
      const newNote = await addNote(title, content); // POST to API
      setNotes((prev) => [newNote, ...prev]); // add to top of list
    } catch (err) {
      setError(err.message);
    }
  }

  // --- DELETE a note ---
  async function handleDeleteNote(id) {
    try {
      setError("");
      await removeNote(id); // DELETE to API
      setNotes((prev) => prev.filter((note) => note._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Notes App</h1>
        <p>A simple MERN stack demo</p>
        {token && (
          <div className="user-bar">
            <span>Logged in as: {userEmail}</span>
            <button onClick={handleLogout}>Logout</button>
          </div>
        )}
      </header>

      {error && <div className="error">{error}</div>}

      {!token ? (
        <>
          <AuthForm
            mode={authMode}
            onSubmit={authMode === "signup" ? handleSignup : handleLogin}
            loading={authLoading}
          />
          <p className="auth-switch">
            {authMode === "signup" ? "Already have an account?" : "No account yet?"}{" "}
            <button
              className="link-button"
              onClick={() =>
                setAuthMode((prev) => (prev === "signup" ? "login" : "signup"))
              }
            >
              {authMode === "signup" ? "Login" : "Sign up"}
            </button>
          </p>
        </>
      ) : (
        <>
          <NoteForm onAddNote={handleAddNote} />
          {loading ? (
            <p className="loading">Loading notes...</p>
          ) : (
            <NoteList notes={notes} onDeleteNote={handleDeleteNote} />
          )}
        </>
      )}
    </div>
  );
}

export default App;
