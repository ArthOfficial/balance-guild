import { createContext, useContext, useLayoutEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

const MotionSettings = createContext(null);

function readPreference() {
  if (typeof window === "undefined") return "full";
  const requested = new URLSearchParams(window.location.search).get("motion");
  if (requested === "reduced") return "reduced";
  return "full";
}

export function MotionSettingsProvider({ children }) {
  const [motion, setMotion] = useState(readPreference);

  useLayoutEffect(() => {
    document.documentElement.dataset.motion = motion;
  }, [motion]);

  const change = () => {
    setMotion((prev) => (prev === "full" ? "reduced" : "full"));
  };

  return (
    <MotionSettings.Provider value={{ motion, reduced: motion === "reduced" }}>
      {children}
      <button
        type="button"
        onClick={change}
        className="motion-toggle"
        aria-pressed={motion === "full"}
        aria-label={
          motion === "full" ? "Use reduced motion" : "Enable full motion"
        }
      >
        {motion === "full" ? (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>{motion === "full" ? "Full motion" : "Reduced motion"}</span>
      </button>
    </MotionSettings.Provider>
  );
}

export const useMotionSettings = () => useContext(MotionSettings);
