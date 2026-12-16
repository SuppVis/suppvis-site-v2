export default function SampleDataBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`shrink-0 rounded-full border border-white/10 bg-bg-primary/70 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-text-muted ${className}`}
    >
      Sample data
    </span>
  );
}
