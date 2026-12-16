import type { ReactNode } from "react";

// Browser-chrome frame for portal visuals. Content comes from MediaSlot.
export default function PortalFrame({
  children,
  path = "portal.suppvis.health",
}: {
  children: ReactNode;
  path?: string;
}) {
  return (
    <div className="@container rounded-2xl @md:rounded-3xl bg-bg-secondary border border-white/[0.06] overflow-hidden shadow-2xl shadow-black/30">
      <div className="flex items-center gap-3 px-3 py-2 @md:px-4 @md:py-3 border-b border-white/[0.06] bg-bg-primary/40">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-white/10" />
          <span className="w-2 h-2 rounded-full bg-white/10" />
          <span className="w-2 h-2 rounded-full bg-white/10" />
        </div>
        <div className="hidden @md:block flex-1 min-w-0 max-w-[320px] mx-auto rounded-full bg-white/[0.04] border border-white/[0.05] px-3 py-1 text-center text-[11px] text-text-muted truncate">
          {path}
        </div>
      </div>
      {children}
    </div>
  );
}
