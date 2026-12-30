"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

type Props = Omit<React.VideoHTMLAttributes<HTMLVideoElement>, "loop" | "autoPlay"> & {
  /** Second to start (and loop back to), skipping blank page-load frames. */
  start?: number;
  /** Plays only while on screen, so hidden videos cost nothing. */
  autoPlay?: boolean;
};

/** Muted video that always plays from `start` and loops back to it instead of 0. */
const LoopVideo = forwardRef<HTMLVideoElement, Props>(function LoopVideo({ start = 0, autoPlay, ...rest }, ref) {
  const el = useRef<HTMLVideoElement>(null);
  useImperativeHandle(ref, () => el.current!);

  useEffect(() => {
    const v = el.current;
    if (!autoPlay || !v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [autoPlay]);

  return (
    <video
      ref={el}
      muted
      playsInline
      preload={autoPlay ? "metadata" : undefined}
      {...rest}
      onLoadedMetadata={(e) => {
        if (e.currentTarget.currentTime < start) e.currentTarget.currentTime = start;
        rest.onLoadedMetadata?.(e);
      }}
      onEnded={(e) => {
        const v = e.currentTarget;
        v.currentTime = start;
        v.play().catch(() => {});
      }}
    />
  );
});

export default LoopVideo;
