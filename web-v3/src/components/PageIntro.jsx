import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight } from "lucide-react";
import { GuildTreeSprite } from "./PixelSprites";
import { useMotionSettings } from "./MotionSettings";
import taigaOutpost from "../assets/scenes/taiga-outpost.jpg";

const IntroContext = createContext({ ready: true });
export const usePageIntro = () => useContext(IntroContext);

export default function PageIntro({ children }) {
  const { reduced } = useMotionSettings();
  const [phase, setPhase] = useState(() =>
    import.meta.env.DEV &&
    new URLSearchParams(location.search).get("intro") === "skip"
      ? "ready"
      : "loading",
  );
  const [progress, setProgress] = useState(0);
  const overlay = useRef(null);
  const restoreFocus = useRef(false);
  const ready = phase === "ready";
  const held =
    import.meta.env.DEV &&
    new URLSearchParams(location.search).get("intro") === "hold";

  const finish = useCallback(() => {
    restoreFocus.current = overlay.current?.contains(document.activeElement);
    setPhase("ready");
  }, []);

  useLayoutEffect(() => {
    const root = document.getElementById("root");
    root.inert = !ready;
    document.documentElement.dataset.loading = String(!ready);
    if (ready && restoreFocus.current) {
      restoreFocus.current = false;
      document.getElementById("main")?.focus({ preventScroll: true });
    }
    return () => {
      root.inert = false;
      delete document.documentElement.dataset.loading;
    };
  }, [ready]);

  useEffect(() => {
    if (phase !== "loading") return;
    let cancelled = false;
    let completed = 0;
    const image = new Image();
    const imageReady = new Promise((resolve) => {
      image.onload = () =>
        image
          .decode()
          .catch(() => {})
          .then(resolve);
      image.onerror = resolve;
      image.src = taigaOutpost;
    });
    const assets = [
      imageReady,
      document.fonts.load('700 24px "Minecraft Five"'),
      document.fonts.load('400 16px "Minecraftia"'),
      document.fonts.load('600 16px "Plus Jakarta Sans"'),
    ];
    const tracked = assets.map((asset) =>
      Promise.resolve(asset)
        .catch(() => {})
        .then(() => {
          completed += 1;
          if (!cancelled)
            setProgress(Math.round((completed / assets.length) * 100));
        }),
    );
    let minimumTimer;
    const minimum = new Promise((resolve) => {
      minimumTimer = window.setTimeout(resolve, reduced ? 80 : 650);
    });
    const deadline = window.setTimeout(() => {
      if (!held && !cancelled) setPhase("opening");
    }, 2600);
    Promise.all([...tracked, minimum]).then(() => {
      if (!cancelled && !held) setPhase("opening");
    });
    return () => {
      cancelled = true;
      clearTimeout(deadline);
      clearTimeout(minimumTimer);
      image.onload = image.onerror = null;
    };
  }, [phase, reduced, held]);

  useEffect(() => {
    // The frame-review tool pauses CSS time; its held fixture must not race a
    // wall-clock fallback. Normal visits retain the fail-safe exit.
    if (phase !== "opening" || held) return;
    const fallback = window.setTimeout(finish, reduced ? 260 : 900);
    return () => clearTimeout(fallback);
  }, [phase, reduced, finish, held]);

  return (
    <IntroContext.Provider value={{ ready }}>
      {children}
      {!ready &&
        createPortal(
          <div
            ref={overlay}
            className="page-loader"
            data-phase={phase}
            data-reduced={reduced}
            aria-label="Loading Balance Guild"
          >
            <div
              className="loader-curtain loader-curtain-top"
              aria-hidden="true"
            />
            <div
              className="loader-curtain loader-curtain-bottom"
              aria-hidden="true"
              onTransitionEnd={(event) => {
                if (
                  event.target === event.currentTarget &&
                  (event.propertyName === "transform" || reduced)
                )
                  finish();
              }}
            />
            <div className="loader-content">
              <GuildTreeSprite className="loader-mark" />
              <h2 className="loader-title">
                Balance
                <br />
                <span>Guild</span>
              </h2>
              <div className="loader-progress-label">
                <span role="status">Loading the guild</span>
                <span className="loader-count" aria-hidden="true">
                  {progress}
                  <small>%</small>
                </span>
              </div>
              <div
                className="loader-progress"
                role="progressbar"
                aria-label="Loading homepage assets"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
              >
                <span style={{ transform: `scaleX(${progress / 100})` }} />
              </div>
              <button
                type="button"
                className="loader-enter"
                onClick={() => setPhase("opening")}
              >
                Skip intro{" "}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <span className="loader-address" aria-hidden="true">
              balancedguild.com
            </span>
          </div>,
          document.body,
        )}
    </IntroContext.Provider>
  );
}
