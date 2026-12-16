import SampleDataBadge from "./SampleDataBadge";

// Browser-chrome frame for portal screens. With no `src` it renders a
// placeholder showing the screen name and "Sample data". To swap in a real
// capture, pass `src` (and `alt`) at the call site: a one-prop change. The
// "Sample data" badge stays on real captures too (plan section 4).
export default function PortalFrame({
  screen,
  caption,
  src,
  alt,
  size = "default",
  path = "portal.suppvis.health",
}: {
  screen: string;
  caption?: string;
  src?: string;
  alt?: string;
  size?: "default" | "small";
  path?: string;
}) {
  const small = size === "small";
  return (
    <figure
      className={`relative rounded-3xl bg-bg-secondary border border-white/[0.06] overflow-hidden ${
        small ? "rounded-2xl shadow-lg shadow-black/20" : "shadow-2xl shadow-black/30"
      }`}
    >
      <div
        className={`flex items-center gap-3 border-b border-white/[0.06] bg-bg-primary/40 ${
          small ? "px-3 py-2" : "px-4 py-3"
        }`}
      >
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-white/10" />
          <span className="w-2 h-2 rounded-full bg-white/10" />
          <span className="w-2 h-2 rounded-full bg-white/10" />
        </div>
        {!small && (
          <div className="flex-1 max-w-[320px] mx-auto rounded-full bg-white/[0.04] border border-white/[0.05] px-3 py-1 text-center text-[11px] text-text-muted truncate">
            {path}
          </div>
        )}
        <SampleDataBadge className="ml-auto" />
      </div>

      {src ? (
        <img src={src} alt={alt ?? `${screen} screen, sample data`} className="block w-full h-auto" />
      ) : (
        <div
          className={`relative flex flex-col items-center justify-center gap-1.5 px-6 text-center ${
            small ? "aspect-[16/9]" : "aspect-[16/10]"
          }`}
        >
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(20,184,166,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(20,184,166,0.5) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <span
            className={`relative font-headline font-bold text-text-secondary ${
              small ? "text-sm" : "text-lg"
            }`}
          >
            {screen}
          </span>
          <span className="relative text-[11px] uppercase tracking-[0.15em] text-text-muted">
            Sample data
          </span>
        </div>
      )}
      <figcaption className="sr-only">
        {screen} screen, sample data.{caption ? ` ${caption}` : ""}
      </figcaption>
    </figure>
  );
}
