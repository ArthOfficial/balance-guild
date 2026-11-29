export default function ThemeToggle({ theme, onChange }) {
  return (
    <div
      role="group"
      aria-label="Page theme"
      className="theme-switch fixed right-4 bottom-4 z-40 inline-flex border border-line-light bg-black p-1 sm:right-6 sm:bottom-5"
      data-theme={theme}
    >
      <span className="theme-indicator" aria-hidden="true" />
      {["white", "purple"].map((value) => (
        <button
          key={value}
          type="button"
          onClick={() => onChange(value)}
          aria-pressed={theme === value}
          className="relative z-10 flex h-9 w-[4.5rem] items-center justify-center gap-2 text-xs font-semibold"
        >
          <span
            className={`h-1.5 w-1.5 ${value === "purple" ? "bg-[#a881f8]" : "bg-current"}`}
            aria-hidden="true"
          />
          {value === "white" ? "White" : "Purple"}
        </button>
      ))}
    </div>
  );
}
