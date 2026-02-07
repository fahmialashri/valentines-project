"use client";

import { motion } from "framer-motion";
import MailboxBackdrop from "@/app/src/components/stage/MailboxBackdrop";
import PlaneEnvelope from "@/app/src/components/letter/PlaneEnvelope";
import data from "@/app/src/data/data.json";
import { useRouter } from "next/navigation";

export default function Scene2Verification({ onYes }: { onYes: () => void }) {
  const router = useRouter();
  const name = data.person.name;

  const top = (data.ui?.microcopy?.verifyTop ?? "For {name}...").replace("{name}", name);
  const bottom = data.ui?.microcopy?.verifyBottom ?? "Is that you?";
  const yes = data.ui?.microcopy?.yesMe ?? "Yes, that's me";
  const no = data.ui?.microcopy?.notMe ?? "that's not me";

  return (
    <motion.div
      className="relative h-full overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <MailboxBackdrop />

      <div className="absolute inset-0 grid place-items-center p-4">
        <div className="flex flex-col items-center gap-3">
          {/* ENVELOPE WRAP (relative) */}
          <motion.div
            className="relative"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut" }}
          >
            <PlaneEnvelope size="large" />

            {/* TEXT OVERLAY ON ENVELOPE */}
            <motion.div
              className="pointer-events-none absolute left-1/2 top-[36%] -translate-x-1/2 -translate-y-1/2
                         w-[78%] md:w-[70%] text-center"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* little label bg so text readable */}
              <div className="rounded-xl border border-black/10 bg-white/70 backdrop-blur px-3 py-2 shadow-sm">
                <p className="text-[11px] md:text-sm font-medium text-[#2b1d1d] leading-snug">
                  {top}
                </p>
                <p className="text-[10px] md:text-xs text-[#2b1d1d]/70 leading-snug">
                  {bottom}
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* BUTTONS */}
          <motion.div
            className="mt-2 flex items-center justify-center gap-2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <button
              onClick={onYes}
              className="rounded-full bg-white text-neutral-950 px-4 py-2 text-[10px] md:text-xs font-semibold hover:opacity-90"
            >
              {yes}
            </button>
            <button
              onClick={() => router.push("/not-you")}
              className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] md:text-xs text-white/85 hover:bg-white/15"
            >
              {no}
            </button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
