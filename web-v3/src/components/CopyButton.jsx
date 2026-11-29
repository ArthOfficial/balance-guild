import { useMotionSettings } from "./MotionSettings";
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { gsap, useGSAP } from "../motion";

export default function CopyButton({ onCopyIp, className = "", id }) {
  const { motion, reduced } = useMotionSettings();
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef(null);
  const scope = useRef(null);
  useGSAP(
    () => {
      if (!copied || reduced) return;
      const stroke = scope.current.querySelector(
        ".copy-check path, .copy-check polyline",
      );
      if (!stroke) return;
      const length = stroke.getTotalLength();
      gsap.fromTo(
        stroke,
        { strokeDasharray: length, strokeDashoffset: length },
        {
          strokeDashoffset: 0,
          duration: 0.3,
          ease: "power2.out",
          clearProps: "strokeDasharray,strokeDashoffset",
        },
      );
    },
    { scope, dependencies: [copied, motion], revertOnUpdate: true },
  );
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    const result = await onCopyIp();
    window.clearTimeout(timer.current);
    setCopied(result);
    setFailed(!result);
    timer.current = window.setTimeout(() => {
      setCopied(false);
      setFailed(false);
    }, 3000);
  };
  return (
    <button
      ref={scope}
      id={id}
      type="button"
      onClick={copy}
      className={`copy-button ${className}`}
      data-copied={copied}
      aria-label={
        failed
          ? "Copy failed. Select and copy balancedguild.com manually."
          : undefined
      }
    >
      <span className="copy-icon" aria-hidden="true">
        <Copy className="copy-original" />
        <Check className="copy-check" />
      </span>
      <span className="copy-label">
        {copied ? "Copied!" : failed ? "Try again" : "Copy IP"}
      </span>
    </button>
  );
}
