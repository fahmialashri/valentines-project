"use client";

import { useEffect, useRef, useState } from "react";
import data from "@/app/src/data/data.json";

type Status = "idle" | "playing" | "paused" | "blocked";

export default function BackgroundMusic({
  enabled,
  className
}: {
  enabled: boolean;
  className?: string;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [status, setStatus] = useState<Status>("idle");
  const [userPaused, setUserPaused] = useState(false);

  const applySettings = () => {
    const a = audioRef.current;
    if (!a) return;
    a.loop = data.music?.loop ?? true;
    a.preload = "auto";
    a.setAttribute("playsinline", "true");
    // volume depends on mute state
    const base = typeof data.music?.volume === "number" ? data.music.volume : 0.5;
    a.volume = userPaused ? 0 : base;
  };

  const tryPlay = async () => {
    const a = audioRef.current;
    if (!a) return;

    applySettings();

    if (userPaused) {
      a.pause();
      setStatus("paused");
      return;
    }

    try {
      await a.play();
      setStatus("playing");
    } catch {
      // autoplay blocked or not ready
      setStatus("blocked");
    }
  };

  const hardPause = () => {
    const a = audioRef.current;
    if (!a) return;
    a.pause();
    setStatus("paused");
  };

  // when enabled toggles from parent
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;

    applySettings();

    if (!enabled) {
      hardPause();
      return;
    }

    // auto-try play
    void tryPlay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  // retry when audio ready or tab returns
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;

    const onCanPlay = () => {
      if (enabled) void tryPlay();
    };

    const onVisibility = () => {
      if (document.visibilityState === "visible" && enabled) void tryPlay();
    };

    a.addEventListener("canplaythrough", onCanPlay);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      a.removeEventListener("canplaythrough", onCanPlay);
      document.removeEventListener("visibilitychange", onVisibility);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, userPaused]);

  // if user toggles pause/mute
  useEffect(() => {
    if (!enabled) return;
    void tryPlay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userPaused]);

  const onIconTap = async () => {
    // If blocked, a tap unlocks audio -> tryPlay()
    // If playing, tap toggles pause (mute effect)
    // If paused, tap resumes
    setUserPaused((prev) => !prev);
    // next effect will call tryPlay()
  };

  // visual state
  const isOn = enabled && status === "playing" && !userPaused;
  const isMuted = enabled && (userPaused || status === "paused");
  const isBlocked = enabled && status === "blocked";

  return (
    <>
      <audio ref={audioRef} src={data.music?.src} preload="auto" playsInline />

      {/* Sound icon (always visible when enabled; can also show even when disabled if you want) */}
      <button
        type="button"
        onClick={onIconTap}
        onTouchStart={onIconTap}
        aria-label={isOn ? "Mute sound" : "Enable sound"}
        className={
          className ??
          [
            "fixed bottom-4 right-4 z-[9999]",
            "h-11 w-11 rounded-full",
            "border border-white/25 bg-black/35 backdrop-blur",
            "shadow-lg grid place-items-center",
            "active:scale-[0.98]",
            isBlocked ? "animate-pulse" : ""
          ].join(" ")
        }
      >
        {/* Icon SVG */}
        {isOn ? (
          // speaker on
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M11 5L6.5 8.5H4v7h2.5L11 19V5Z"
              stroke="white"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M15.5 8.5C16.6 9.4 17.2 10.7 17.2 12s-.6 2.6-1.7 3.5"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M18.5 6.5C20.3 8 21.4 9.9 21.4 12s-1.1 4-2.9 5.5"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          // speaker off
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M11 5L6.5 8.5H4v7h2.5L11 19V5Z"
              stroke="white"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M20 9L15 15"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M15 9L20 15"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}

        {/* tiny indicator when blocked */}
        {isBlocked && (
          <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-[#c0182b] ring-2 ring-black/40" />
        )}
      </button>
    </>
  );
}
