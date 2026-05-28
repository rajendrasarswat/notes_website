/**
 * AUTH FORM
 * ---------
 * Simple form for signup and login.
 * mode = "login" or "signup"
 */

import { useState } from "react";

function AuthForm({ mode, onSubmit, loading }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const buttonText = mode === "signup" ? "Create Account" : "Login";
  const title = mode === "signup" ? "Sign Up" : "Login";

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(email.trim(), password);
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>{title}</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password (min 6 chars)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit" disabled={loading}>
        {loading ? "Please wait..." : buttonText}
      </button>
    </form>
  );
}

export default AuthForm;
