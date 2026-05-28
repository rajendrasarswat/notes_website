/**
 * API LAYER
 * ---------
 * All HTTP calls to the backend live in ONE place.
 *
 * Why separate this from components?
 *   - Components focus on UI
 *   - api/ folder focuses on talking to the server
 *   - Easy to change the backend URL in one spot
 *
 * fetch() is the browser's built-in way to make HTTP requests.
 */

// In production, Vercel needs the full backend URL.
// Example: VITE_API_BASE_URL=https://your-backend.onrender.com
// In local development, fallback to localhost backend.
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const API_URL = `${API_BASE_URL}/api/notes`;

function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function fetchNotes() {
  const response = await fetch(API_URL, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error("Could not load notes");
  }

  return response.json();
}

export async function addNote(title, content) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ title, content }),
  });

  if (!response.ok) {
    throw new Error("Could not create note");
  }

  return response.json();
}

export async function removeNote(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error("Could not delete note");
  }

  return response.json();
}
