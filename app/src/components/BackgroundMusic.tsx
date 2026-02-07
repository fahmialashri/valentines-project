"use client";

import { useEffect, useRef } from "react";
import data from "@/app/src/data/data.json";

export default function BackgroundMusic({ enabled }: { enabled: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = data.music?.volume ?? 0.5;
    audio.loop = data.music?.loop ?? true;

    if (enabled) {
      audio.play().catch(() => {
        // autoplay blocked until first user gesture - it's fine
      });
    } else {
      audio.pause();
    }
  }, [enabled]);

  return <audio ref={audioRef} src={data.music?.src} preload="auto" />;
}
