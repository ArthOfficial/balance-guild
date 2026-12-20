import { useCallback, useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import Announcements from "./components/Announcements";
import ArenaOverview from "./components/ArenaOverview";
import CopyToast from "./components/CopyToast";
import Footer from "./components/Footer";
import GameModes from "./components/GameModes";
import Hero from "./components/Hero";
import HowToJoin from "./components/HowToJoin";
import Navbar from "./components/Navbar";
import SectionDivider from "./components/SectionDivider";
import {
  AboutPage,
  GamemodesPage,
  RulesPage,
  StaffPage,
  StatusPage,
  StorePage,
} from "./components/SubPages";
import ThemeToggle from "./components/ThemeToggle";
import WhyPlay from "./components/WhyPlay";
import MotionScene from "./components/MotionScene";
import { SERVER_ADDRESS } from "./data/guild";

const PAGE_TITLES = {
  "/": "Balance Guild 4.0 | Minecraft PvP Practice",
  "/gamemodes": "Gamemodes | Balanced 4.0",
  "/status": "Server Status | Balance Guild",
  "/rules": "Rules | Balance Guild",
  "/staff": "Staff | Balance Guild",
  "/about": "About | Balance Guild",
  "/store": "Cosmetics Store | Balance Guild",
};

function normalizePath(pathname) {
  const clean = (pathname || "/").replace(/\/+$/, "") || "/";
  if (clean === "/modes") return "/gamemodes";
  return Object.hasOwn(PAGE_TITLES, clean) ? clean : "/";
}

const STATUS_LABELS = {
  online: "Online",
  "no-response": "Standby",
  unavailable: "Check unavailable",
};

export default function App() {
  const lenis = useLenis();
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== "undefined" ? normalizePath(window.location.pathname) : "/",
  );

  const navigate = useCallback(
    (to) => {
      const target = normalizePath(to);
      if (window.location.pathname !== target) {
        window.history.pushState({}, "", target);
      }
      setCurrentPath(target);
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    },
    [lenis],
  );

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [lenis]);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPath] ?? PAGE_TITLES["/"];
  }, [currentPath]);

  const [probe, setProbe] = useState({
    state: "checking",
    label: "Checking…",
    players: null,
    onlineCount: null,
    maxPlayers: null,
    tps: null,
    version: null,
    motd: null,
    samplePlayers: [],
    updatedAt: null,
  });
  const [refreshingProbe, setRefreshingProbe] = useState(false);
  const [blackOverlay, setBlackOverlay] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [copyCount, setCopyCount] = useState(0);
  const dismissCopy = useCallback(() => setToastVisible(false), []);
  const [pageTheme, setPageTheme] = useState(() => {
    try {
      return window.localStorage.getItem("bg-page-theme") === "purple"
        ? "purple"
        : "white";
    } catch {
      return "white";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.pageTheme = pageTheme;
    try {
      window.localStorage.setItem("bg-page-theme", pageTheme);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [pageTheme]);

  const handleCopyIp = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SERVER_ADDRESS);
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = SERVER_ADDRESS;
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        const copied = document.execCommand("copy");
        document.body.removeChild(ta);
        if (!copied) return false;
      } catch {
        return false;
      }
    }

    setCopyCount((c) => c + 1);
    setToastVisible(true);
    return true;
  }, []);

  const fetchServerStatus = useCallback(async () => {
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 2200);
      const res = await fetch("/api/status", { signal: controller.signal });
      window.clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        const rawOnline = Number.isInteger(data.players) ? data.players : null;
        const count = rawOnline !== null ? rawOnline.toLocaleString() : null;
        const label =
          data.state === "online" && count !== null
            ? `${count} online`
            : (STATUS_LABELS[data.state] ?? STATUS_LABELS.unavailable);
        return {
          state: data.state ?? "unavailable",
          label,
          players: count,
          onlineCount: rawOnline,
          maxPlayers: Number.isInteger(data.maxPlayers)
            ? data.maxPlayers
            : null,
          tps: typeof data.tps === "number" ? data.tps : null,
          version: typeof data.version === "string" ? data.version : null,
          samplePlayers: Array.isArray(data.samplePlayers)
            ? data.samplePlayers
            : [],
          updatedAt: Date.now(),
        };
      }
    } catch {
      // Local /api proxy unavailable; fall back to public Minecraft server status probe
    }

    try {
      const res = await fetch(
        `https://api.mcstatus.io/v2/status/java/${SERVER_ADDRESS}`,
      );
      if (res.ok) {
        const data = await res.json();
        if (data && data.online) {
          const rawOnline = Number.isInteger(data.players?.online)
            ? data.players.online
            : null;
          const rawMax = Number.isInteger(data.players?.max)
            ? data.players.max
            : null;
          const count = rawOnline !== null ? rawOnline.toLocaleString() : null;
          const samplePlayers = Array.isArray(data.players?.list)
            ? data.players.list
                .map((p) => p?.name_clean || p?.name_raw)
                .filter(Boolean)
                .slice(0, 8)
            : [];
          return {
            state: "online",
            label: count !== null ? `${count} online` : STATUS_LABELS.online,
            players: count,
            onlineCount: rawOnline,
            maxPlayers: rawMax,
            tps: null,
            version:
              typeof data.version?.name_clean === "string"
                ? data.version.name_clean
                : null,
            motd:
              typeof data.motd?.clean === "string"
                ? data.motd.clean.replace(/\s+/g, " ").trim()
                : null,
            samplePlayers,
            updatedAt: Date.now(),
          };
        }
      }
    } catch {
      // Fall back to secondary SLP cache if mcstatus.io is unreachable
    }

    try {
      const res = await fetch(`https://api.mcsrvstat.us/3/${SERVER_ADDRESS}`);
      if (!res.ok) throw new Error("Public status probe failed");
      const data = await res.json();
      if (data && data.online) {
        const rawOnline = Number.isInteger(data.players?.online)
          ? data.players.online
          : null;
        const rawMax = Number.isInteger(data.players?.max)
          ? data.players.max
          : null;
        const count = rawOnline !== null ? rawOnline.toLocaleString() : null;
        const samplePlayers = Array.isArray(data.players?.list)
          ? data.players.list
              .map((p) => p?.name)
              .filter(Boolean)
              .slice(0, 8)
          : [];
        return {
          state: "online",
          label: count !== null ? `${count} online` : STATUS_LABELS.online,
          players: count,
          onlineCount: rawOnline,
          maxPlayers: rawMax,
          tps: null,
          version: typeof data.version === "string" ? data.version : null,
          samplePlayers,
          updatedAt: Date.now(),
        };
      }
      return {
        state: "no-response",
        label: STATUS_LABELS["no-response"],
        players: null,
        onlineCount: null,
        maxPlayers: null,
        tps: null,
        version: null,
        samplePlayers: [],
        updatedAt: Date.now(),
      };
    } catch {
      return {
        state: "unavailable",
        label: "Java 1.9+",
        players: null,
        onlineCount: null,
        maxPlayers: null,
        tps: null,
        version: null,
        samplePlayers: [],
        updatedAt: null,
      };
    }
  }, []);

  const refreshProbe = useCallback(async () => {
    setRefreshingProbe(true);
    const next = await fetchServerStatus();
    setProbe(next);
    setRefreshingProbe(false);
  }, [fetchServerStatus]);

  useEffect(() => {
    let active = true;
    const sync = async () => {
      const next = await fetchServerStatus();
      if (active) setProbe(next);
    };

    sync();
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        sync();
      }
    }, 25000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, [fetchServerStatus]);

  return (
    <>
      <div
        data-page-theme={pageTheme}
        className="min-h-screen bg-ground text-ink"
      >
        <a
          href="#main"
          className="fixed top-0 left-4 z-50 -translate-y-full border border-line-light bg-lift px-4 py-2.5 text-sm font-semibold text-ink transition-transform focus:translate-y-3"
        >
          Skip to content
        </a>

        <Navbar
          transparent={!blackOverlay}
          theme={pageTheme}
          currentPath={currentPath}
          onNavigate={navigate}
        />

        <main id="main" tabIndex={-1}>
          {currentPath === "/" && (
            <>
              <Hero
                probe={probe}
                onCopyIp={handleCopyIp}
                blackOverlay={blackOverlay}
                onToggleOverlay={() => setBlackOverlay((prev) => !prev)}
                onNavigate={navigate}
              />
              <SectionDivider />
              <MotionScene name="news">
                <Announcements />
              </MotionScene>
              <SectionDivider />
              <MotionScene name="modes">
                <GameModes onNavigate={navigate} />
              </MotionScene>
              <SectionDivider />
              <MotionScene name="reasons">
                <WhyPlay theme={pageTheme} />
              </MotionScene>
              <SectionDivider />
              <MotionScene name="standards">
                <ArenaOverview
                  probe={probe}
                  onCopyIp={handleCopyIp}
                  onRefreshProbe={refreshProbe}
                  refreshingProbe={refreshingProbe}
                  theme={pageTheme}
                  onNavigate={navigate}
                />
              </MotionScene>
              <SectionDivider />
              <MotionScene name="join">
                <HowToJoin onCopyIp={handleCopyIp} theme={pageTheme} />
              </MotionScene>
            </>
          )}

          {currentPath === "/gamemodes" && (
            <GamemodesPage onNavigate={navigate} />
          )}

          {currentPath === "/status" && (
            <StatusPage
              probe={probe}
              onCopyIp={handleCopyIp}
              onRefreshProbe={refreshProbe}
              refreshingProbe={refreshingProbe}
              theme={pageTheme}
              onNavigate={navigate}
            />
          )}

          {currentPath === "/rules" && (
            <RulesPage theme={pageTheme} onNavigate={navigate} />
          )}

          {currentPath === "/staff" && (
            <StaffPage theme={pageTheme} onNavigate={navigate} />
          )}

          {currentPath === "/about" && (
            <AboutPage theme={pageTheme} onNavigate={navigate} />
          )}

          {currentPath === "/store" && (
            <StorePage theme={pageTheme} onNavigate={navigate} />
          )}
        </main>

        <MotionScene name="footer">
          <Footer
            onCopyIp={handleCopyIp}
            theme={pageTheme}
            onNavigate={navigate}
          />
        </MotionScene>

        <CopyToast
          visible={toastVisible}
          copyCount={copyCount}
          onDismiss={dismissCopy}
          theme={pageTheme}
        />

        <ThemeToggle theme={pageTheme} onChange={setPageTheme} />
      </div>
    </>
  );
}
