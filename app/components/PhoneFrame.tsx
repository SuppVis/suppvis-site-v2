import SampleDataBadge from "./SampleDataBadge";

// Phone frame for patient app screens, matching PortalFrame. With no `src` it
// renders a placeholder showing the screen name and "Sample data". To swap in
// a real capture, pass `src` (and `alt`) at the call site: a one-prop change.
export default function PhoneFrame({
  screen,
  caption,
  src,
  alt,
  className = "",
}: {
  screen: string;
  caption?: string;
  src?: string;
  alt?: string;
  className?: string;
}) {
  return (
    <figure
      className={`relative mx-auto w-full max-w-[260px] rounded-[2.25rem] bg-bg-secondary border border-white/[0.08] p-2 shadow-2xl shadow-black/30 ${className}`}
    >
      <div className="relative overflow-hidden rounded-[1.8rem] bg-bg-primary/60 border border-white/[0.05]">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 h-4 w-20 rounded-full bg-bg-secondary z-10" aria-hidden="true" />
        <SampleDataBadge className="absolute top-8 left-1/2 -translate-x-1/2 z-10" />
        {src ? (
          <img src={src} alt={alt ?? `${screen} screen, sample data`} className="block w-full h-auto" />
        ) : (
          <div className="relative aspect-[9/19] flex flex-col items-center justify-center gap-1.5 px-5 text-center">
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(20,184,166,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(20,184,166,0.5) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            <span className="relative font-headline font-bold text-base text-text-secondary">{screen}</span>
            <span className="relative text-[11px] uppercase tracking-[0.15em] text-text-muted">Sample data</span>
          </div>
        )}
      </div>
      <figcaption className="sr-only">
        {screen} screen, sample data.{caption ? ` ${caption}` : ""}
      </figcaption>
    </figure>
  );
}
