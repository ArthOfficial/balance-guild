import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { SERVER_ADDRESS } from "../data/guild";

const STEPS = [
  {
    number: 1,
    title: "Copy Server IP",
    description: "Click the button below to copy our server address",
  },
  {
    number: 2,
    title: "Launch Minecraft",
    description: "Open your Minecraft Java or Bedrock Edition",
  },
  {
    number: 3,
    title: "Add Server",
    description: "Go to Multiplayer → Add Server → Paste the IP",
  },
  {
    number: 4,
    title: "Join & Play!",
    description: "Connect and start your adventure with us",
  },
];

export default function HowToJoin({ onCopyIp, theme = "white" }) {
  const [copied, setCopied] = useState(false);
  const isPurple = theme === "purple";
  const titleGradient = isPurple
    ? "purple-gradient-text"
    : "white-gradient-text";

  const handleCopy = async () => {
    const ok = await onCopyIp();
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section
      id="how-to-join"
      aria-labelledby="join-heading"
      className="bg-ground py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="font-mc-five flex flex-col items-center text-center">
          <h2
            id="join-heading"
            className={`${titleGradient} text-[clamp(22px,4vw,35px)] leading-tight`}
          >
            How to Join
          </h2>
          <p className="mt-2 text-[clamp(12px,2vw,15px)] text-[#ada69e]">
            Connect to our server in just a few simple steps
          </p>
        </div>

        <div className="join-track mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <span className="join-path" aria-hidden="true" />
          {STEPS.map(({ number, title, description }) => {
            const isLast = number === STEPS.length;
            return (
              <article
                key={number}
                className={`motion-surface font-mc-five group flex flex-col gap-3 border bg-black p-5 ${
                  isPurple
                    ? isLast
                      ? "border-[#3a285c] hover:border-[#b794ff]"
                      : "border-[#221c33] hover:border-[#8b5cf6]"
                    : isLast
                      ? "border-[#363644] hover:border-white/60"
                      : "border-[#1d1d26] hover:border-[#3c3c4c]"
                }`}
              >
                <div className="flex items-center justify-between gap-2.5 border-b border-line pb-3.5">
                  <span
                    data-step-node
                    className={`flex h-10 w-10 shrink-0 items-center justify-center border text-[15px] font-bold transition-colors ${
                      isLast
                        ? isPurple
                          ? "border-[#8b5cf6] bg-[#8b5cf6] text-white"
                          : "border-white bg-white text-black"
                        : isPurple
                          ? "border-[#2f234a] bg-black text-[#d8c4ff]"
                          : "border-[#2a2a36] bg-black text-white"
                    }`}
                  >
                    {number}
                  </span>
                  <span className="text-[10px] tracking-[0.16em] text-[#ada69e]">
                    STEP 0{number}
                  </span>
                </div>

                <h3 className="mt-1 text-[13.5px] text-white">{title}</h3>
                <p className="text-[11.5px] leading-relaxed text-[#ada69e]">
                  {description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-6 max-w-2xl">
          <div
            className={`font-mc-five relative overflow-hidden border bg-black p-5 sm:p-6 ${
              isPurple ? "border-[#322350]" : "border-[#24242f]"
            }`}
          >
            <span
              className={`font-hud border-b border-l px-2.5 py-1 text-[0.62rem] font-bold tracking-wider uppercase sm:absolute sm:top-0 sm:right-0 ${
                isPurple
                  ? "border-[#3a285c] bg-black text-[#d8c4ff]"
                  : "border-[#2c2c38] bg-black text-white"
              } inline-block mb-3 sm:mb-0`}
            >
              JAVA 1.9+
            </span>

            <div>
              <h3 className={`${titleGradient} text-[15px] font-bold`}>
                Java Edition
              </h3>
              <p className="mt-1 text-[11.5px] text-[#ada69e]">
                For PC Minecraft · BalancedGuild 4.0
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border border-line bg-[#040406] px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="text-[9.5px] tracking-[0.14em] text-[#ada69e]">
                  SERVER ADDRESS
                </p>
                <code
                  className={`font-pixel mt-0.5 block truncate text-[14px] ${
                    isPurple ? "text-[#d8c4ff]" : "text-white"
                  }`}
                >
                  {SERVER_ADDRESS}
                </code>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy server IP"
                className={`inline-flex h-10 shrink-0 items-center justify-center gap-2 border px-3.5 text-xs font-semibold transition-colors duration-150 ${
                  copied
                    ? "border-mint bg-mint text-[#07140c]"
                    : isPurple
                      ? "border-[#8b5cf6] bg-[#8b5cf6] text-white hover:bg-[#7c3aed]"
                      : "border-white bg-white text-black hover:bg-[#e4e4ec]"
                }`}
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span className="font-sans">
                  {copied ? "Copied" : "Copy IP"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
