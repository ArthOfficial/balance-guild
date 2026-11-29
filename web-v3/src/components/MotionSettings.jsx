import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import { Pause, Play } from "lucide-react";

const MotionSettings = createContext(null);

function readPreference() {
  const requested = new URLSearchParams(window.location.search).get("motion");
  if (requested === "full" || requested === "reduced") return requested;
  try {
    const saved = window.localStorage.getItem("guild-motion");
    if (saved === "full" || saved === "reduced") return saved;
  } catch {
    /* Storage can be unavailable in private browsing. */
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "reduced"
    : "full";
}

export function MotionSettingsProvider({ children }) {
  const [motion, setMotion] = useState(readPreference);
  useLayoutEffect(() => {
    document.documentElement.dataset.motion = motion;
  }, [motion]);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      let saved = null;
      try {
        saved = window.localStorage.getItem("guild-motion");
      } catch {
        /* Use the browser preference. */
      }
      if (!saved && !new URLSearchParams(window.location.search).has("motion"))
        setMotion(preference.matches ? "reduced" : "full");
    };
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  const change = () => {
    const next = motion === "full" ? "reduced" : "full";
    setMotion(next);
    try {
      window.localStorage.setItem("guild-motion", next);
    } catch {
      /* The control also works without storage. */
    }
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
