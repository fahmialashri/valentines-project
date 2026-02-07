"use client";

import { motion } from "framer-motion";

export default function PlaneEnvelope({
  size = "small",
  onClick
}: {
  size?: "small" | "large";
  onClick?: () => void;
}) {
  const w = size === "small" ? "w-[160px] md:w-[210px]" : "w-[235px] md:w-[330px]";
  const h = size === "small" ? "h-[92px] md:h-[120px]" : "h-[125px] md:h-[175px]";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      layoutId="letter"
      className={[
        "relative rounded-xl bg-[#f6f2ea] text-[#2b1d1d]",
        "shadow-[0_20px_60px_rgba(0,0,0,.35)] border border-black/10 overflow-hidden select-none",
        w,
        h
      ].join(" ")}
      whileTap={{ scale: 0.98 }}
    >
      <div className="absolute inset-0 opacity-60 bg-[linear-gradient(135deg,rgba(0,0,0,.05),transparent_45%),linear-gradient(45deg,rgba(255,255,255,.6),transparent_40%)]" />

      {/* plane fold vibe */}
      <div className="absolute -left-10 top-1/2 h-[180%] w-[60%] -translate-y-1/2 rotate-[25deg] bg-black/5" />
      <div className="absolute -right-12 top-1/2 h-[180%] w-[65%] -translate-y-1/2 rotate-[-25deg] bg-black/5" />
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-black/10 opacity-40" />

      {/* address */}
      <div className="absolute left-3 top-3 w-[55%] h-[6px] bg-black/10 rounded" />
      <div className="absolute left-3 top-5 w-[45%] h-[6px] bg-black/10 rounded" />

      {/* stamps */}
      <div className="absolute right-3 top-3 flex gap-1">
        <div className="w-6 h-6 rounded bg-black/10" />
        <div className="w-6 h-6 rounded bg-black/10" />
      </div>

      {/* postmark */}
      <div className="absolute right-9 bottom-4 w-12 h-5 border border-black/15 rounded-full opacity-40" />

      {/* heart seal */}
      <div className="absolute right-3 bottom-3 w-7 h-7 rounded-full bg-[#c0182b] shadow-[0_8px_18px_rgba(0,0,0,.25)]">
        <div className="absolute inset-0 grid place-items-center text-white text-[12px]">♥</div>
      </div>
    </motion.button>
  );
}
