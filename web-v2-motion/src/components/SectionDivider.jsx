export default function SectionDivider() {
  return (
    <div aria-hidden="true" className="bg-black py-2">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 sm:px-8 lg:px-10">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#1c1c24] to-[#2e2e3a]" />
        <span className="flex items-center gap-1.5">
          <span className="h-1 w-1 bg-[var(--page-accent-dim)]" />
          <span className="h-1.5 w-1.5 bg-[var(--page-accent)]" />
          <span className="h-1 w-1 bg-[var(--page-accent-dim)]" />
        </span>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#1c1c24] to-[#2e2e3a]" />
      </div>
    </div>
  );
}
