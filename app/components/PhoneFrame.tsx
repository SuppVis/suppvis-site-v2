import type { ReactNode } from "react";

// Phone frame for patient app visuals, matching PortalFrame. Content comes
// from MediaSlot.
export default function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="@container relative mx-auto w-full max-w-[260px] rounded-[2.25rem] bg-bg-secondary border border-white/[0.08] p-2 shadow-2xl shadow-black/30">
      <div className="relative overflow-hidden rounded-[1.8rem] bg-bg-primary/60 border border-white/[0.05]">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 h-4 w-20 rounded-full bg-bg-secondary z-20" aria-hidden="true" />
        {children}
      </div>
    </div>
  );
}
