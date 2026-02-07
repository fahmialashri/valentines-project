"use client";

import { motion } from "framer-motion";
import data from "@/app/src/data/data.json";

type TimelineItem = { type: "image" | "video"; src: string; alt?: string };

function normalizeTimeline(input: unknown): TimelineItem[] {
  const arr = Array.isArray(input) ? input : [];
  return arr
    .map((x: any) => {
      const src = typeof x?.src === "string" ? x.src : "";
      if (!src) return null;

      const type: "image" | "video" = x?.type === "video" ? "video" : "image";
      const alt = typeof x?.alt === "string" ? x.alt : undefined;

      return { type, src, alt };
    })
    .filter(Boolean) as TimelineItem[];
}

function MediaCard({ it, idx }: { it: TimelineItem; idx: number }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white/80 overflow-hidden shadow-sm w-[72%] md:w-[64%]">
      {/* PORTRAIT container */}
      <div
        className="relative w-full aspect-[4/5]
                   bg-[radial-gradient(circle_at_30%_20%,rgba(0,0,0,.06),transparent_40%),
                       linear-gradient(180deg,rgba(0,0,0,.03),rgba(0,0,0,.08))]"
      >
        {it.type === "image" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={it.src}
            alt={it.alt ?? `Media ${idx + 1}`}
            className="absolute inset-0 w-full h-full object-contain"
            loading="lazy"
            onError={(e) => {
              const img = e.currentTarget;
              img.style.display = "none";
              const parent = img.parentElement;
              if (parent) parent.classList.add("bg-black/5");
            }}
          />
        ) : (
          <video
            src={it.src}
            className="absolute inset-0 w-full h-full object-contain"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={(e) => {
              const v = e.currentTarget;
              v.style.display = "none";
              const parent = v.parentElement;
              if (parent) parent.classList.add("bg-black/5");
            }}
          />
        )}

        {/* inner frame */}
        <div className="pointer-events-none absolute inset-0 ring-1 ring-black/10" />
      </div>

      <div className="px-3 py-2">
        <p className="text-[10px] md:text-xs opacity-70">Moment #{idx + 1}</p>
      </div>
    </div>
  );
}

export default function SceneFullLetter({ onBack }: { onBack: () => void }) {
  const fl: any = (data as any).fullLetter ?? {};
  const paragraphs: string[] = ((data as any).unlockedLongNarrative?.paragraphs ?? []) as string[];

  const items: TimelineItem[] = normalizeTimeline(fl.timeline);

  return (
    <motion.div
      className="relative h-full overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* stage background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.08),transparent_40%),radial-gradient(circle_at_80%_60%,rgba(0,0,0,.22),transparent_45%),linear-gradient(180deg,#4a0c17,#20060b)]" />

      <div className="absolute inset-0 grid place-items-center p-4">
        <motion.div
          layoutId="letter"
          className="relative w-[360px] md:w-[980px] h-[560px]
                     rounded-2xl bg-[#f6f2ea] text-[#3a2b2b]
                     shadow-[0_30px_90px_rgba(0,0,0,.45)] border border-black/10 overflow-hidden"
        >
          {/* paper texture */}
          <div className="absolute inset-0 opacity-60 bg-[linear-gradient(135deg,rgba(0,0,0,.05),transparent_40%),linear-gradient(45deg,rgba(255,255,255,.7),transparent_40%)]" />

          {/* ONE scroll container */}
          <div className="relative h-full overflow-auto">
            {/* sticky header */}
            <div className="sticky top-0 z-20 bg-[#f6f2ea]/90 backdrop-blur border-b border-black/10">
              <div className="relative px-4 py-3">
                <button
                  onClick={onBack}
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-xl border border-black/10 bg-white/60 px-3 py-1.5 text-[10px] md:text-xs hover:bg-white/80"
                >
                  Back
                </button>

                <p className="font-serif text-[22px] md:text-[38px] text-[#7a2a2a] leading-none">
                  {fl.title ?? "Happy Valentine Day"}
                </p>
              </div>
            </div>

            {/* content */}
            <div className="relative px-4 py-5">
              <div className="grid grid-cols-1 md:grid-cols-[52%_48%] gap-5 md:gap-8 items-start">
                {/* LEFT: letter text (STICKY on desktop so it follows scroll) */}
                <div className="relative md:sticky md:top-[76px] self-start">
                  <div className="rounded-2xl border border-black/10 bg-white/55 p-4 md:p-5 shadow-sm">
                    <p className="text-[11px] md:text-sm opacity-70">Dear my love,</p>

                    <div className="mt-3 space-y-2 opacity-45">
                      {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="h-[6px] w-full bg-[#3a2b2b]/15 rounded" />
                      ))}
                    </div>

                    <div className="mt-4 space-y-3">
                      {paragraphs.map((p, i) => (
                        <p
                          key={i}
                          className="text-[12px] md:text-[14px] leading-relaxed text-[#3a2b2b]/90"
                        >
                          {p}
                        </p>
                      ))}
                    </div>

                    <div className="mt-6 text-[11px] md:text-sm opacity-70">
                      With love,{" Ami "}
                      ♥
                    </div>
                  </div>
                </div>

                {/* RIGHT: timeline media (ALL aligned right) */}
                <div className="relative">
                  {/* dashed vertical line */}
                  <div className="pointer-events-none absolute left-1/2 top-2 bottom-2 w-px -translate-x-1/2 border-l-2 border-dashed border-black/20" />

                  <div className="space-y-6">
                    {items.map((it, idx) => (
                    <div key={idx} className="relative flex justify-end pr-6 md:pr-10">
                        {/* dot on line */}
                       <div className="pointer-events-none absolute left-1/2 top-7 -translate-x-1/2 w-3 h-3 rounded-full bg-[#c0182b] shadow" />

                        {/* connector */}
                        <div className="pointer-events-none absolute left-1/2 top-[31px] w-8 border-t-2 border-dashed border-black/15" />

                        <MediaCard it={it} idx={idx} />
                      </div>
                    ))}
                  </div>

                  {items.length === 0 && (
                    <div className="rounded-2xl border border-black/10 bg-white/55 p-4 text-[11px] md:text-sm opacity-70">
                      No media yet. Add items in <span className="font-mono">data.json</span> →{" "}
                      <span className="font-mono">fullLetter.timeline</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="h-10" />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
