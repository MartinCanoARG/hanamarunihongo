"use client";

import { useEffect, useRef, useState } from "react";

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
    <div className="fixed bottom-5 right-5 z-50">
      <button
        type="button"
        onClick={toggleAudio}
        className="inline-flex items-center rounded-full border border-white/65 bg-[rgba(255,255,255,0.94)] px-4 py-3 text-sm font-medium text-[var(--color-ink)] shadow-[0_8px_24px_rgba(17,17,17,0.12)] transition hover:bg-white"
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Desactivar sonido" : "Activar sonido"}
      >
        {isPlaying ? "Desactivar sonido" : "Activar sonido"}
      </button>
    </div>
  );
}
