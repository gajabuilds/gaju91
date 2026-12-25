"use client";

import { useEffect, useRef } from "react";

interface AppClipProps {
  src: string;
  poster: string;
  /** What the recording shows, for people who can't see it. */
  label: string;
  caption: string;
  width: string;
  height: string;
}

/**
 * A silent screen recording that plays while it's on screen. It stays paused
 * for visitors who ask for less motion, and the controls work for everyone.
 */
export function AppClip({ src, poster, label, caption, width, height }: AppClipProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.5 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="min-w-0">
      <video
        ref={ref}
        src={src}
        poster={poster}
        aria-label={label}
        width={width}
        height={height}
        muted
        loop
        playsInline
        controls
        preload="none"
        className="w-full h-auto rounded-xl border border-border/60 bg-white"
      />
      <figcaption className="text-sm text-muted-foreground mt-2.5 leading-relaxed">{caption}</figcaption>
    </figure>
  );
}
