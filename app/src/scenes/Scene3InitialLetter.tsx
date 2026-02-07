"use client";

import { motion } from "framer-motion";
import MailboxBackdrop from "@/app/src/components/stage/MailboxBackdrop";
import OpenCard from "@/app/src/components/letter/OpenCard";
import data from "@/app/src/data/data.json";

export default function Scene3InitialLetter({
  onTicket,
  onFlower,
  onSeeMore,
  isUnlocked
}: {
  onTicket: () => void;
  onFlower: () => void;
  onSeeMore: () => void;
  isUnlocked: boolean;
}) {
  const pol = data.letter.polaroid;
  const ticketHint = data.ui?.microcopy?.ticketHint ?? "click here";
  const flowerHint = data.ui?.microcopy?.flowerHint ?? "click here";

  return (
    <motion.div
      className="relative h-full overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <MailboxBackdrop />

      <div className="absolute inset-0 grid place-items-center p-4">
        <OpenCard
          polaroidSrc={pol.src}
          polaroidCaption={pol.caption}
          onTicket={onTicket}
          onFlower={onFlower}
          onSeeMore={onSeeMore}
          ticketHint={ticketHint}
          flowerHint={flowerHint}
          showSeeMore={true}   
        />
      </div>
    </motion.div>
  );
}
