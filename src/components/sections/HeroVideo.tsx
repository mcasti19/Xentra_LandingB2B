"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    if (!nextMuted && video.paused) {
      video.play().catch(() => {});
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <div className="relative w-full max-w-2xl">
      {/* Subtle ambient electric-blue glow behind the frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-brand/25 via-sky/15 to-transparent blur-2xl"
      />

      <div className="relative overflow-hidden rounded-2xl bg-[#060c20] ring-1 ring-white/15 shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
        <video
          ref={videoRef}
          src="/videos/hero-xentra.mp4"
          className="block aspect-video w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/videos/hero-xentra-poster.webp"
          aria-label="Demostración de Xentra CRM: gestión de leads, Fall Risk Score y propuestas digitales"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {/* Discreet glassmorphic controls */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-navy/80 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Activar sonido del video" : "Silenciar video"}
            className="inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            {isMuted ? (
              <>
                <VolumeX className="h-3.5 w-3.5 text-sky" aria-hidden />
                <span className="hidden sm:inline">Activar sonido</span>
              </>
            ) : (
              <>
                <Volume2 className="h-3.5 w-3.5 text-sky" aria-hidden />
                <span className="hidden sm:inline">Sonido</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pausar video" : "Reproducir video"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden />
            ) : (
              <Play className="h-3.5 w-3.5 translate-x-[1px]" aria-hidden />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
