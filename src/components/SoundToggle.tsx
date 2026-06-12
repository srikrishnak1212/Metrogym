"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

// Loopable gym-vibe audio sources — ordered by reliability
const AUDIO_SOURCES = [
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
];

export default function SoundToggle() {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.volume = 0.18;
    audio.preload = "none";

    // Try each source until one works
    const trySource = (index: number) => {
      if (index >= AUDIO_SOURCES.length) return;
      audio.src = AUDIO_SOURCES[index];
      audio.onerror = () => trySource(index + 1);
    };
    trySource(0);

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;

    if (soundEnabled) {
      audioRef.current
        .play()
        .catch(() => {
          // Browser autoplay policy blocked — silently revert
          setSoundEnabled(false);
        });
    } else {
      audioRef.current.pause();
    }
  }, [soundEnabled]);

  return (
    <button
      onClick={() => setSoundEnabled((prev) => !prev)}
      className="p-2.5 rounded-full border border-primary/20 bg-glass text-white backdrop-blur-md transition-all hover:bg-primary/20 hover:border-primary active:scale-95 flex items-center justify-center cursor-pointer"
      title={soundEnabled ? "Mute Background Music" : "Play Background Music"}
      aria-label={soundEnabled ? "Mute Background Music" : "Play Background Music"}
    >
      {soundEnabled ? (
        <Volume2 className="w-5 h-5 text-primary animate-pulse" />
      ) : (
        <VolumeX className="w-5 h-5 text-white/60" />
      )}
    </button>
  );
}
