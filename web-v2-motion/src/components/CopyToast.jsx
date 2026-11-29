import { useEffect } from "react";
import { Check, X } from "lucide-react";
import { SERVER_ADDRESS } from "../data/guild";

export default function CopyToast({ visible, copyCount, onDismiss }) {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(onDismiss, 4800);
    const escape = (event) => {
      if (event.key === "Escape") onDismiss();
    };
    document.addEventListener("keydown", escape);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", escape);
    };
  }, [visible, copyCount, onDismiss]);
  return (
    <div
      className="copy-toast"
      data-visible={visible}
      inert={!visible}
      aria-hidden={!visible}
    >
      <span className="toast-check" aria-hidden="true">
        <Check className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p
          role="status"
          aria-live="polite"
          className="text-sm font-semibold text-white"
        >
          {visible ? "Server address copied" : ""}
        </p>
        <p className="mt-0.5 text-xs text-muted">{SERVER_ADDRESS}</p>
        <a
          href="#how-to-join"
          onClick={onDismiss}
          className="mt-1 inline-block text-xs text-sky"
        >
          See how to join
        </a>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        className="icon-button ml-auto shrink-0"
        aria-label="Dismiss copy confirmation"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
