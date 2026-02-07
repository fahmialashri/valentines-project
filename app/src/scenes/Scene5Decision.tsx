"use client";

import { motion } from "framer-motion";
import ConfettiBurst from "@/app/src/components/ui/ConfettiBurst";
import { useEffect, useState } from "react";

export default function Scene5Decision({ onMore }: { onMore: () => void }) {
  const [boom, setBoom] = useState(false);

  useEffect(() => {
    setBoom(true);
    const t = window.setTimeout(() => setBoom(false), 1200);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <motion.div className="relative h-full overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.08),transparent_40%),radial-gradient(circle_at_80%_60%,rgba(0,0,0,.22),transparent_45%),linear-gradient(180deg,#4a0c17,#20060b)]" />

      <div className="absolute inset-0 grid place-items-center p-4">
        <div className="relative w-[320px] md:w-[520px] rounded-3xl border border-white/10 bg-black/30 backdrop-blur p-6 text-center shadow-2xl">
          <ConfettiBurst show={boom} />
          <p className="text-[18px] md:text-[32px] font-semibold text-white/90">
            I know you&apos;re going to say yes!
          </p>
          <p className="mt-2 text-[11px] md:text-sm text-white/70">
            Okay. Now I’m officially happy.
          </p>

          <button
            onClick={onMore}
            className="mt-5 rounded-xl bg-white text-neutral-950 px-4 py-2 text-xs md:text-sm font-semibold hover:opacity-90"
          >
            Click to see more
          </button>
        </div>
      </div>
    </motion.div>
  );
}
