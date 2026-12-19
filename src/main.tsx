import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";
import "./motion.css";
import "./identity.css";
import "./scroll-effects.css";
import "./projects.css";
import "./project-map.css";
import "./motion-preference.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
