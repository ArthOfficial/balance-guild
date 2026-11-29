/**
 * Segmented pure-black HUD badge shared by Announcements and GameModes cards.
 */
export default function StatusTag({
  label,
  borderAccentClass,
  dotClass,
  textClass,
  icon: Icon = null,
  pulse = false,
}) {
  return (
    <span
      className={`inline-flex h-7 shrink-0 items-center gap-2 whitespace-nowrap border border-[#252531] border-l-2 ${borderAccentClass} bg-black px-2.5`}
    >
      {pulse ? (
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span className={`pulse-square absolute inset-0 ${dotClass}`} />
          <span className={`relative h-2 w-2 ${dotClass}`} />
        </span>
      ) : Icon ? (
        <Icon className={`h-3 w-3 shrink-0 ${textClass}`} aria-hidden="true" />
      ) : (
        <span
          className={`h-1.5 w-1.5 shrink-0 ${dotClass}`}
          aria-hidden="true"
        />
      )}
      <span className="h-3 w-px shrink-0 bg-[#252531]" aria-hidden="true" />
      <span
        className={`text-[0.66rem] font-bold uppercase leading-none tracking-[0.08em] ${textClass}`}
      >
        {label}
      </span>
    </span>
  );
}
