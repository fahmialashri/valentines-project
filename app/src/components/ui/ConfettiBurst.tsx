"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo } from "react";
import { rand, randi } from "@/app/src/lib/rand";

export default function ConfettiBurst({ show }: { show: boolean }) {
  const pieces = useMemo(() => {
    return Array.from({ length: 44 }).map((_, i) => ({
      id: i,
      x: rand(-140, 140),
      y: rand(-60, 40),
      r: rand(-180, 180),
      s: rand(0.8, 1.3),
      w: randi(6, 10),
      h: randi(10, 18)
    }));
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {pieces.map((p) => (
            <motion.span
              key={p.id}
              className="absolute left-1/2 top-1/2 rounded-sm bg-white/85"
              style={{ width: p.w, height: p.h }}
              initial={{ x: 0, y: 0, rotate: 0, scale: 0.6, opacity: 1 }}
              animate={{
                x: p.x,
                y: p.y + 260,
                rotate: p.r,
                scale: p.s,
                opacity: 0
              }}
              transition={{ duration: 1.1, ease: "easeOut" }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
