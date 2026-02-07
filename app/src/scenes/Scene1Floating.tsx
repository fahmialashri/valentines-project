"use client";

import { motion } from "framer-motion";
import MailboxBackdrop from "@/app/src/components/stage/MailboxBackdrop";
import PaperPlaneMorph from "@/app/src/components/letter/PaperPlaneMorph";
import data from "@/app/src/data/data.json";
import { useState } from "react";

export default function Scene1Floating({ onNext }: { onNext: () => void }) {
  const hint = data.ui?.microcopy?.scene1Hint ?? "It looks like there's a letter...";
  const [busy, setBusy] = useState(false);

  return (
    <motion.div
      className="relative h-full overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <MailboxBackdrop />

      <p className="absolute left-4 top-4 text-[11px] md:text-sm text-white/70">
        {hint}
      </p>

      <div className="absolute inset-0 grid place-items-center p-4">
        <div className="flex flex-col items-center gap-3">
          <PaperPlaneMorph
            disabled={busy}
            onDone={() => {
              setBusy(true);
              // give it a tiny beat so the envelope state is visible
              window.setTimeout(() => onNext(), 150);
            }}
          />

          <p className="text-[10px] md:text-xs text-white/60">
            tap the paper plane
          </p>
        </div>
      </div>
    </motion.div>
  );
}
