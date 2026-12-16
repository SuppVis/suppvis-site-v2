"use client";

import { useEffect, useRef, useState } from "react";

// Silent loop for a ready video slot. Renders the poster until it knows the
// visitor's motion preference, and keeps the poster (no autoplay) when they
// ask for reduced motion. Pauses whenever the video is out of view.
export default function MediaVideo({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const [reduced, setReduced] = useState<boolean | null>(null);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduced]);

  if (reduced !== false) {
    return <img src={poster} alt={alt} loading="lazy" decoding="async" className="block w-full h-auto" />;
  }

  return (
    <video
      ref={ref}
      className="block w-full h-auto"
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload="metadata"
      aria-label={alt}
    />
  );
}
