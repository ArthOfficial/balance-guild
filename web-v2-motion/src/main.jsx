import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { MotionSettingsProvider } from "./components/MotionSettings";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MotionSettingsProvider>
      <App />
    </MotionSettingsProvider>
  </StrictMode>,
);
