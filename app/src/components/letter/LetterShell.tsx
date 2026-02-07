"use client";

import { motion } from "framer-motion";
import PaperTexture from "@/app/src/components/ui/PaperTexture";

export default function LetterShell({
  children,
  tall = false
}: {
  children: React.ReactNode;
  tall?: boolean;
}) {
  return (
    <motion.div
      layoutId="paper-core"
      className="relative w-[240px] md:w-[320px] rounded-[28px] border border-white/10 bg-neutral-900/60 shadow-2xl overflow-hidden"
      initial={false}
      animate={{ height: tall ? 640 : 360 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
    >
      <PaperTexture />
      <div className="relative h-full p-4">{children}</div>
    </motion.div>
  );
}
