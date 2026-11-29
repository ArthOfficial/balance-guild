import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { MotionSettingsProvider } from "./components/MotionSettings";
import SmoothScroll from "./components/SmoothScroll";
import PageIntro from "./components/PageIntro";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MotionSettingsProvider>
      <PageIntro>
        <SmoothScroll>
          <App />
        </SmoothScroll>
      </PageIntro>
    </MotionSettingsProvider>
  </StrictMode>,
);
