import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./css/global.css";
import "./css/home.css";
import "./css/reset.css";
import "./css/variables.css";
import "./css/projects.css";
import "./css/reset.css";
import "./css/resume.css";
import "./css/awards.css";
import "./css/mobile.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
