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

const API_URL = "/api/notes";

export async function fetchNotes() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Could not load notes");
  }

  return response.json();
}

export async function addNote(title, content) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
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
  });

  if (!response.ok) {
    throw new Error("Could not delete note");
  }

  return response.json();
}
