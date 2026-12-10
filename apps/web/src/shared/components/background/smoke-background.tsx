"use client";

import { Pause, Play } from "lucide-react";
import { type ReactNode, useRef, useState, useSyncExternalStore } from "react";

import { Button } from "@/shared/components/ui/button";

const SMOKE_WEBM = "/media/smoke.webm";
const SMOKE_MP4 = "/media/smoke.mp4";
const SMOKE_POSTER = "/media/smoke-poster.webp";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void): () => void {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function prefersReducedMotion(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

// The server cannot read the preference, so it renders the poster and the client adds the video.
function serverPrefersReducedMotion(): boolean {
  return true;
}

export function SmokeBackground() {
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    prefersReducedMotion,
    serverPrefersReducedMotion,
  );

  return reducedMotion ? <SmokeLayer /> : <AnimatedSmoke />;
}

function SmokeLayer({ children }: Readonly<{ children?: ReactNode }>) {
  return (
    // 35% opacity keeps every text token at WCAG AA over the clip's brightest frame.
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 bg-cover bg-center opacity-35 mix-blend-screen print:hidden"
      style={{ backgroundImage: `url(${SMOKE_POSTER})` }}
    >
      {children}
    </div>
  );
}

function AnimatedSmoke() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  }

  return (
    <>
      <SmokeLayer>
        <video
          ref={videoRef}
          className="size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
        >
          <source src={SMOKE_WEBM} type="video/webm" />
          <source src={SMOKE_MP4} type="video/mp4" />
        </video>
      </SmokeLayer>
      <Button
        variant="outline"
        size="icon-lg"
        className="fixed right-4 bottom-4 print:hidden"
        aria-label={
          paused ? "Play background animation" : "Pause background animation"
        }
        onClick={togglePlayback}
      >
        {paused ? <Play /> : <Pause />}
      </Button>
    </>
  );
}
