/**
 * Crisp 16x16 integer-grid pixel art sprites using shape-rendering="crispEdges".
 * Zero blur, zero anti-aliasing, strictly tuned to Balance Guild's color palette.
 */

export function GuildTreeSprite({ className = "w-9 h-9" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="6" y="1" width="4" height="1" fill="#c5a9ff" />
      <rect x="4" y="2" width="8" height="1" fill="#c5a9ff" />
      <rect x="3" y="3" width="10" height="2" fill="#a881f8" />
      <rect x="4" y="3" width="3" height="1" fill="#e6d6fb" />
      <rect x="9" y="4" width="3" height="1" fill="#c5a9ff" />
      <rect x="2" y="5" width="12" height="3" fill="#a881f8" />
      <rect x="3" y="5" width="2" height="2" fill="#c5a9ff" />
      <rect x="7" y="6" width="3" height="2" fill="#7c56c7" />
      <rect x="11" y="6" width="2" height="2" fill="#5b496f" />
      <rect x="3" y="8" width="10" height="1" fill="#5b496f" />
      <rect x="5" y="8" width="6" height="1" fill="#7c56c7" />

      <rect x="7" y="9" width="2" height="5" fill="#f4f3f6" />
      <rect x="7" y="10" width="1" height="1" fill="#4b3d60" />
      <rect x="8" y="12" width="1" height="1" fill="#4b3d60" />

      <rect x="4" y="14" width="8" height="1" fill="#a6dfba" />
      <rect x="3" y="15" width="10" height="1" fill="#30273b" />
    </svg>
  );
}

export function DuelsSprite({ className = "w-9 h-9" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="2" height="2" fill="#f4f3f6" />
      <rect x="3" y="3" width="2" height="2" fill="#add4f7" />
      <rect x="4" y="4" width="2" height="2" fill="#add4f7" />
      <rect x="5" y="5" width="2" height="2" fill="#f4f3f6" />
      <rect x="6" y="6" width="2" height="2" fill="#add4f7" />

      <rect x="12" y="2" width="2" height="2" fill="#e6d6fb" />
      <rect x="11" y="3" width="2" height="2" fill="#c5a9ff" />
      <rect x="10" y="4" width="2" height="2" fill="#c5a9ff" />
      <rect x="9" y="5" width="2" height="2" fill="#a881f8" />
      <rect x="8" y="6" width="2" height="2" fill="#c5a9ff" />

      <rect x="7" y="7" width="2" height="2" fill="#f4f3f6" />

      <rect x="5" y="9" width="2" height="2" fill="#a881f8" />
      <rect x="9" y="9" width="2" height="2" fill="#add4f7" />

      <rect x="3" y="10" width="2" height="1" fill="#4b3d60" />
      <rect x="4" y="11" width="2" height="1" fill="#f2cd9a" />
      <rect x="3" y="12" width="2" height="2" fill="#7c56c7" />
      <rect x="2" y="13" width="1" height="1" fill="#f2cd9a" />

      <rect x="11" y="10" width="2" height="1" fill="#4b3d60" />
      <rect x="10" y="11" width="2" height="1" fill="#f2cd9a" />
      <rect x="11" y="12" width="2" height="2" fill="#5b496f" />
      <rect x="13" y="13" width="1" height="1" fill="#f2cd9a" />
    </svg>
  );
}

export function ManhuntSprite({ className = "w-9 h-9" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="5" y="1" width="6" height="1" fill="#52525e" />
      <rect x="3" y="2" width="2" height="1" fill="#52525e" />
      <rect x="11" y="2" width="2" height="1" fill="#52525e" />
      <rect x="2" y="3" width="1" height="2" fill="#52525e" />
      <rect x="13" y="3" width="1" height="2" fill="#52525e" />
      <rect x="1" y="5" width="1" height="6" fill="#52525e" />
      <rect x="14" y="5" width="1" height="6" fill="#52525e" />
      <rect x="2" y="11" width="1" height="2" fill="#52525e" />
      <rect x="13" y="11" width="1" height="2" fill="#52525e" />
      <rect x="3" y="13" width="2" height="1" fill="#52525e" />
      <rect x="11" y="13" width="2" height="1" fill="#52525e" />
      <rect x="5" y="14" width="6" height="1" fill="#52525e" />

      <rect x="5" y="2" width="6" height="1" fill="#f2cd9a" />
      <rect x="3" y="3" width="2" height="1" fill="#f2cd9a" />
      <rect x="11" y="3" width="2" height="1" fill="#f2cd9a" />
      <rect x="2" y="5" width="1" height="6" fill="#c79b5c" />
      <rect x="13" y="5" width="1" height="6" fill="#c79b5c" />
      <rect x="5" y="13" width="6" height="1" fill="#c79b5c" />

      <rect x="3" y="4" width="10" height="8" fill="#16110a" />
      <rect x="5" y="3" width="6" height="10" fill="#16110a" />

      <rect x="7" y="3" width="2" height="1" fill="#f4f4f6" />
      <rect x="7" y="12" width="2" height="1" fill="#7c5d32" />
      <rect x="3" y="7" width="1" height="2" fill="#7c5d32" />
      <rect x="12" y="7" width="1" height="2" fill="#7c5d32" />

      <rect x="9" y="5" width="2" height="2" fill="#f2cd9a" />
      <rect x="8" y="6" width="2" height="2" fill="#ffffff" />
      <rect x="7" y="7" width="2" height="2" fill="#e5a95c" />
      <rect x="6" y="8" width="2" height="2" fill="#a1a1aa" />
      <rect x="5" y="9" width="2" height="2" fill="#52525e" />
    </svg>
  );
}

export function FfaSprite({ className = "w-9 h-9" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="2" width="10" height="1" fill="#a6dfba" />
      <rect x="2" y="3" width="12" height="5" fill="#487458" />
      <rect x="3" y="3" width="10" height="4" fill="#14231b" />
      <rect x="3" y="8" width="10" height="2" fill="#487458" />
      <rect x="4" y="8" width="8" height="2" fill="#14231b" />
      <rect x="4" y="10" width="8" height="2" fill="#487458" />
      <rect x="5" y="10" width="6" height="1" fill="#14231b" />
      <rect x="5" y="12" width="6" height="1" fill="#a6dfba" />
      <rect x="6" y="13" width="4" height="1" fill="#487458" />
      <rect x="7" y="14" width="2" height="1" fill="#a6dfba" />

      <rect x="3" y="3" width="1" height="5" fill="#a6dfba" />
      <rect x="12" y="3" width="1" height="5" fill="#639a76" />

      <rect x="7" y="4" width="2" height="6" fill="#a6dfba" />
      <rect x="5" y="6" width="6" height="2" fill="#a6dfba" />
      <rect x="6" y="5" width="1" height="1" fill="#f4f3f6" />
      <rect x="9" y="5" width="1" height="1" fill="#f4f3f6" />
      <rect x="7" y="6" width="2" height="2" fill="#f4f3f6" />
    </svg>
  );
}

export function CrystalSprite({ className = "w-9 h-9" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="7" y="1" width="2" height="1" fill="#f4f3f6" />
      <rect x="6" y="2" width="4" height="1" fill="#e6d6fb" />
      <rect x="5" y="3" width="6" height="2" fill="#c5a9ff" />
      <rect x="4" y="5" width="8" height="3" fill="#a881f8" />

      <rect x="5" y="4" width="2" height="3" fill="#f4f3f6" />
      <rect x="7" y="3" width="1" height="5" fill="#e6d6fb" />
      <rect x="9" y="5" width="2" height="3" fill="#7c56c7" />

      <rect x="5" y="8" width="6" height="2" fill="#a881f8" />
      <rect x="6" y="8" width="2" height="2" fill="#c5a9ff" />
      <rect x="6" y="10" width="4" height="1" fill="#7c56c7" />
      <rect x="7" y="11" width="2" height="1" fill="#c5a9ff" />

      <rect x="2" y="6" width="1" height="2" fill="#c5a9ff" />
      <rect x="13" y="6" width="1" height="2" fill="#a881f8" />

      <rect x="4" y="13" width="8" height="1" fill="#4b3d60" />
      <rect x="3" y="14" width="10" height="1" fill="#1e152e" />
      <rect x="5" y="13" width="6" height="1" fill="#30273b" />
    </svg>
  );
}

export function GuildWarSprite({ className = "w-9 h-9" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="1" width="10" height="1" fill="#e6d6fb" />
      <rect x="2" y="2" width="12" height="1" fill="#c5a9ff" />
      <rect x="3" y="3" width="10" height="8" fill="#4b3d60" />
      <rect x="4" y="3" width="8" height="7" fill="#181224" />
      <rect x="4" y="11" width="8" height="2" fill="#4b3d60" />
      <rect x="5" y="11" width="6" height="1" fill="#181224" />
      <rect x="6" y="13" width="4" height="1" fill="#7c56c7" />
      <rect x="7" y="14" width="2" height="1" fill="#c5a9ff" />

      <rect x="5" y="4" width="2" height="2" fill="#f2cd9a" />
      <rect x="9" y="4" width="2" height="2" fill="#f2cd9a" />
      <rect x="7" y="5" width="2" height="3" fill="#ffffff" />
      <rect x="6" y="7" width="4" height="2" fill="#c5a9ff" />
      <rect x="7" y="9" width="2" height="2" fill="#a881f8" />
    </svg>
  );
}

export function StoreSprite({ className = "w-9 h-9" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="6" y="2" width="4" height="1" fill="#a6dfba" />
      <rect x="5" y="3" width="6" height="2" fill="#a6dfba" />
      <rect x="4" y="5" width="8" height="4" fill="#487458" />
      <rect x="5" y="5" width="3" height="3" fill="#e6f9ed" />
      <rect x="8" y="6" width="3" height="3" fill="#a6dfba" />
      <rect x="5" y="9" width="6" height="2" fill="#487458" />
      <rect x="6" y="11" width="4" height="2" fill="#639a76" />
      <rect x="7" y="13" width="2" height="1" fill="#a6dfba" />
    </svg>
  );
}

export function ModeSprite({ id, className = "w-9 h-9" }) {
  switch (id) {
    case "duels":
      return <DuelsSprite className={className} />;
    case "manhunt":
      return <ManhuntSprite className={className} />;
    case "guilds":
      return <GuildWarSprite className={className} />;
    case "ffa":
      return <FfaSprite className={className} />;
    case "crystal":
      return <CrystalSprite className={className} />;
    default:
      return <GuildTreeSprite className={className} />;
  }
}

export function ArenaCoreSprite({ className = "w-9 h-9" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="6" y="2" width="4" height="1" fill="#e6f9ed" />
      <rect x="5" y="3" width="6" height="2" fill="#a6dfba" />
      <rect x="4" y="5" width="8" height="3" fill="#5ce1e6" />
      <rect x="6" y="5" width="4" height="2" fill="#ffffff" />
      <rect x="5" y="8" width="6" height="2" fill="#38bdf8" />
      <rect x="6" y="10" width="4" height="1" fill="#2563eb" />

      <rect x="2" y="10" width="1" height="3" fill="#a6dfba" />
      <rect x="13" y="10" width="1" height="3" fill="#a6dfba" />
      <rect x="4" y="12" width="8" height="1" fill="#4b4b60" />
      <rect x="3" y="13" width="10" height="2" fill="#252534" />
    </svg>
  );
}

export function DiscordMark({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

export function YouTubeMark({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M23.498 6.186a2.994 2.994 0 0 0-2.107-2.12C19.53 3.56 12 3.56 12 3.56s-7.53 0-9.391.506A2.994 2.994 0 0 0 .502 6.186C0 8.057 0 12 0 12s0 3.943.502 5.814a2.994 2.994 0 0 0 2.107 2.12C4.47 20.44 12 20.44 12 20.44s7.53 0 9.391-.506a2.994 2.994 0 0 0 2.107-2.12C24 15.943 24 12 24 12s0-3.943-.502-5.814ZM9.6 15.6V8.4L15.84 12 9.6 15.6Z" />
    </svg>
  );
}

export function PixelRule({ className = "" }) {
  return (
    <div
      style={{ transformOrigin: "left center" }}
      className={`flex items-center gap-1.5 ${className}`}
      aria-hidden="true"
    >
      <span className="h-1.5 w-1.5 bg-white" />
      <span className="h-1 w-1 bg-line-strong" />
      <span className="h-px flex-1 bg-line" />
      <span className="h-1 w-1 bg-line-strong" />
      <span className="h-1.5 w-1.5 bg-[var(--page-accent)]" />
    </div>
  );
}
