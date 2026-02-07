"use client";

import { motion } from "framer-motion";

export default function FlowerButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-left shadow-lg hover:bg-white/10"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      <p className="text-xs md:text-sm font-semibold">Flower</p>
      <p className="mt-1 text-[10px] md:text-xs text-neutral-300">
        Tap to open a note
      </p>
      <div className="mt-2 h-px w-full bg-white/10" />
      <p className="mt-2 text-[10px] md:text-xs text-neutral-400">🌷</p>
    </motion.button>
  );
}
