import { MEDIA, type MediaEntry, type MediaId } from "../lib/media";
import PortalFrame from "./PortalFrame";
import PhoneFrame from "./PhoneFrame";
import SampleDataBadge from "./SampleDataBadge";
import MediaVideo from "./MediaVideo";

// The only way a product visual reaches a page. Everything about the slot
// (frame, kind, files, status) lives in app/lib/media.ts.

const PLACEHOLDER_ASPECT: Record<MediaEntry["frame"], string> = {
  portal: "aspect-[16/10]",
  phone: "aspect-[9/19]",
  crop: "aspect-[4/3]",
};

function Placeholder({ m }: { m: MediaEntry }) {
  return (
    <div
      className={`@container relative flex flex-col items-center justify-center gap-1.5 px-5 py-10 text-center ${PLACEHOLDER_ASPECT[m.frame]}`}
    >
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(20,184,166,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(20,184,166,0.5) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />
      <span className="relative font-headline font-bold text-[11px] tracking-[0.15em] text-accent">
        {m.id} &middot; {m.kind === "video" ? "Loop" : "Still"}
      </span>
      <span className="relative font-headline font-bold text-sm @xs:text-base @md:text-lg text-text-secondary">
        {m.title}
      </span>
      <span className="relative max-w-[34ch] text-[11px] @xs:text-xs @md:text-sm text-text-muted leading-snug">
        {m.shows}
      </span>
    </div>
  );
}

function Content({ m }: { m: MediaEntry }) {
  if (m.status === "ready" && m.src) {
    if (m.kind === "video" && m.poster) {
      return <MediaVideo src={m.src} poster={m.poster} alt={m.alt} />;
    }
    return <img src={m.src} alt={m.alt} loading="lazy" decoding="async" className="block w-full h-auto" />;
  }
  return <Placeholder m={m} />;
}

export default function MediaSlot({ id }: { id: MediaId }) {
  const m: MediaEntry = MEDIA[id];
  const badgePosition =
    m.frame === "phone" ? "top-8 left-1/2 -translate-x-1/2" : "top-3 right-3";

  const inner = (
    <div className="relative">
      <SampleDataBadge className={`absolute z-10 ${badgePosition}`} />
      <Content m={m} />
    </div>
  );

  return (
    <figure data-media-id={m.id} className="w-full">
      {m.frame === "portal" ? (
        <PortalFrame>{inner}</PortalFrame>
      ) : m.frame === "phone" ? (
        <PhoneFrame>{inner}</PhoneFrame>
      ) : (
        <div className="rounded-2xl bg-bg-secondary border border-white/[0.06] overflow-hidden shadow-lg shadow-black/20">
          {inner}
        </div>
      )}
    </figure>
  );
}
