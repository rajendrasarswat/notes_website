/**
 * REACT ENTRY POINT
 * -----------------
 * This file connects React to the HTML page.
 * It finds the <div id="root"> and renders our App inside it.
 */

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
