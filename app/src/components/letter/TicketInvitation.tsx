"use client";

import { motion } from "framer-motion";

export default function TicketInvitation({
  children,
  onBack
}: {
  children: React.ReactNode;
  onBack: () => void;
}) {
  return (
    <motion.div
      layoutId="ticket"
      className="relative w-[320px] md:w-[640px] rounded-3xl bg-[#efe6d8] text-[#3a2b2b]
                 shadow-[0_30px_90px_rgba(0,0,0,.45)] border border-black/10 overflow-hidden"
      initial={false}
      animate={{ height: 540 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
    >
      <div className="absolute left-0 top-0 h-full w-5 bg-black/5" />
      <div className="absolute left-5 top-0 h-full w-px bg-black/10 opacity-50" />
      <div className="absolute inset-0 opacity-50 bg-[radial-gradient(circle_at_20%_20%,rgba(0,0,0,.05),transparent_35%),linear-gradient(180deg,rgba(255,255,255,.35),transparent_40%)]" />

      <button
        onClick={onBack}
        className="absolute right-3 top-3 rounded-xl border border-black/10 bg-white/50 px-3 py-1.5 text-[10px] md:text-xs hover:bg-white/70"
      >
        Back
      </button>

      <div className="relative p-4 pl-7">{children}</div>
    </motion.div>
  );
}
