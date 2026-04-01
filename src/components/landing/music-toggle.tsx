"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio("/music/japanese-ambient.mp3");
    audio.loop = true;
    audio.volume = 0.16;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  async function toggleAudio() {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <button
        type="button"
        onClick={toggleAudio}
        className="inline-flex min-h-12 items-center gap-3 rounded-full border border-white/75 bg-[rgba(250,247,242,0.92)] px-3 py-2.5 text-left text-[var(--color-ink)] shadow-[0_12px_28px_rgba(17,17,17,0.12)] backdrop-blur-xl transition hover:bg-[rgba(255,255,255,0.98)] sm:px-4"
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Pausar musica ambiental" : "Reproducir musica ambiental"}
      >
        <span
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-full transition-colors",
            isPlaying ? "bg-[var(--color-red)] text-white" : "bg-[rgba(188,28,39,0.08)] text-[var(--color-red)]",
          )}
        >
          {isPlaying ? (
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
              <path d="M7 5h3v14H7zm7 0h3v14h-3z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-0.5 h-4 w-4 fill-current">
              <path d="M8 5.14v13.72L19 12 8 5.14z" />
            </svg>
          )}
        </span>

        <span className="hidden min-[360px]:block">
          <span className="block text-[10px] uppercase tracking-[0.24em] text-[var(--color-muted)]">Musica</span>
          <span className="mt-1 block text-sm font-semibold">{isPlaying ? "Pausar" : "Reproducir"}</span>
        </span>
      </button>
    </div>
  );
}
