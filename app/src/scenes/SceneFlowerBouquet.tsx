"use client";

import { motion } from "framer-motion";
import data from "@/app/src/data/data.json";

export default function SceneFlowerBouquet({ onBack }: { onBack: () => void }) {
  const f = data.flowerBouquet;

  return (
    <motion.div className="relative h-full overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.08),transparent_40%),radial-gradient(circle_at_70%_60%,rgba(0,0,0,.22),transparent_45%),linear-gradient(180deg,#4a0c17,#20060b)]" />

      {/* floating hearts background */}
      <div className="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_20%_40%,rgba(255,255,255,.20),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,.16),transparent_35%)]" />

      <div className="absolute inset-0 grid place-items-center p-4">
        <motion.button
          type="button"
          onClick={onBack}
          className="relative w-[320px] md:w-[560px] rounded-3xl border border-white/10 bg-black/25 backdrop-blur p-6 text-center shadow-2xl"
          initial={{ scale: 0.96, y: 12, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 240, damping: 22 }}
          whileTap={{ scale: 0.99 }}
        >
          <p className="text-[12px] md:text-sm text-white/70">{f.titleTop}</p>
          <p className="mt-1 text-[26px] md:text-[40px] font-semibold text-white/90">
            {f.titleBottom}
          </p>
          <p className="mt-2 text-[11px] md:text-sm text-white/70">{f.sub}</p>

          {/* bouquet */}
          <motion.div
            className="mt-6 grid place-items-center"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="relative">
              <div className="text-[80px] md:text-[120px]">💐</div>
              <div className="absolute -right-3 -top-3 text-[26px] md:text-[34px] text-white/85">
                ♥
              </div>
              <div className="absolute -left-4 top-6 text-[22px] md:text-[30px] text-white/70">
                ♥
              </div>
            </div>
          </motion.div>

          <p className="mt-6 text-[10px] md:text-xs text-white/65">
            {f.cta}
          </p>
        </motion.button>
      </div>
    </motion.div>
  );
}
