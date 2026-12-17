import type { MediaId } from "../lib/media";
import MediaSlot from "./MediaSlot";
import { Reveal } from "./ui";

type Line = { label: string; line?: string };

function Caption({ eyebrow, text }: { eyebrow: string; text: Line }) {
  return (
    <div className="mt-5">
      <p className="text-[10px] uppercase tracking-[0.15em] text-accent">{eyebrow}</p>
      <p className="mt-1.5 font-headline font-bold text-lg text-text-primary leading-snug">{text.label}</p>
      {text.line && <p className="mt-1 text-[15px] text-text-secondary leading-relaxed">{text.line}</p>}
    </div>
  );
}

// One patient action beside the matching portal result. Desktop: phone left,
// portal right, joined by a teal line.
export default function PairRow({
  logs,
  sees,
  phoneSlot,
  portalSlot,
  logsEyebrow = "They log",
  seesEyebrow = "You see",
}: {
  logs: Line;
  sees: Line;
  phoneSlot: MediaId;
  portalSlot: MediaId;
  logsEyebrow?: string;
  seesEyebrow?: string;
}) {
  return (
    <Reveal className="grid grid-cols-1 md:grid-cols-[minmax(0,240px)_64px_minmax(0,1fr)] items-center gap-6 md:gap-0">
      <div className="min-w-0">
        <MediaSlot id={phoneSlot} />
        <Caption eyebrow={logsEyebrow} text={logs} />
      </div>

      <div className="flex md:block items-center gap-3" aria-hidden="true">
        <span className="flex-1 h-px bg-accent/40 md:hidden" />
        <span className="md:hidden text-[11px] uppercase tracking-[0.15em] text-accent">becomes</span>
        <span className="flex-1 h-px bg-accent/40 md:hidden" />
        <span className="hidden md:block h-px w-full bg-accent/60" />
      </div>

      <div className="min-w-0">
        <MediaSlot id={portalSlot} />
        <Caption eyebrow={seesEyebrow} text={sees} />
      </div>
    </Reveal>
  );
}
