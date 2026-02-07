"use client";

import { motion } from "framer-motion";

export default function SceneNoError({ onBack }: { onBack: () => void }) {
  return (
    <motion.div className="relative h-full overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.08),transparent_40%),radial-gradient(circle_at_80%_60%,rgba(0,0,0,.22),transparent_45%),linear-gradient(180deg,#4a0c17,#20060b)]" />

      <div className="absolute inset-0 grid place-items-center p-4">
        <div className="w-[320px] md:w-[520px] rounded-3xl border border-white/10 bg-black/35 backdrop-blur p-6 text-center">
          <p className="text-xs md:text-sm text-white/70">error 404 is not found</p>
          <p className="mt-3 text-[18px] md:text-[28px] font-semibold text-white/90">
            Wrong answer 😭
          </p>
          <p className="mt-2 text-[11px] md:text-sm text-white/70">
            Try again… you know what to do.
          </p>

          <button
            onClick={onBack}
            className="mt-5 rounded-xl bg-white text-neutral-950 px-4 py-2 text-xs md:text-sm font-semibold hover:opacity-90"
          >
            Back
          </button>
        </div>
      </div>
    </motion.div>
  );
}
