"use client";

import { motion } from "framer-motion";
import PaperTexture from "@/app/src/components/ui/PaperTexture";

export default function PaperPlaneToLetter({
  mode,
  onClick
}: {
  mode: "plane" | "half" | "flat";
  onClick?: () => void;
}) {
  // 1 node (layoutId) biar transisi plane -> letter terasa “seamless”
  const isPlane = mode === "plane";
  const isHalf = mode === "half";
  const isFlat = mode === "flat";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="relative block w-[240px] md:w-[320px] rounded-2xl border border-white/10 bg-neutral-900/60 shadow-2xl overflow-hidden"
      layoutId="paper-core"
      style={{ transformStyle: "preserve-3d" }}
      initial={false}
      animate={{
        height: isFlat ? 360 : isHalf ? 260 : 190,
        borderRadius: isFlat ? 28 : 18
      }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
    >
      <PaperTexture />

      {/* plane silhouette */}
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{
          opacity: isFlat ? 0 : 1,
          rotateZ: isPlane ? -6 : 0,
          y: isPlane ? -6 : 0
        }}
        transition={{ type: "spring", stiffness: 180, damping: 20 }}
      >
        <div className="absolute left-1/2 top-1/2 h-[180px] w-[180px] -translate-x-1/2 -translate-y-1/2 rotate-45">
          <div className="absolute inset-0 bg-white/10" />
          <div className="absolute left-0 top-0 h-1/2 w-1/2 border-r border-b border-white/15" />
          <div className="absolute right-0 bottom-0 h-1/2 w-1/2 border-l border-t border-white/15" />
        </div>

        {/* floating hint */}
        <motion.p
          className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] md:text-xs text-neutral-300"
          animate={{ opacity: isPlane ? 1 : 0 }}
        >
          Tap the plane ✨
        </motion.p>
      </motion.div>

      {/* fold line + letter feeling */}
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ opacity: isFlat ? 1 : 0 }}
        transition={{ duration: 0.25 }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]" />
        <div className="absolute left-0 top-1/3 h-px w-full bg-white/12" />
        <div className="absolute left-1/4 top-0 h-full w-px bg-white/10" />
        <div className="absolute right-1/4 top-0 h-full w-px bg-white/10" />
      </motion.div>
    </motion.button>
  );
}
