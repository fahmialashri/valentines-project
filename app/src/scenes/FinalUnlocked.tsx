"use client";

import Scene3InitialLetter from "./Scene3InitialLetter";

export default function FinalUnlocked({
  onTicket,
  onFlower,
  onSeeMore
}: {
  onTicket: () => void;
  onFlower: () => void;
  onSeeMore: () => void;
}) {
  return (
    <Scene3InitialLetter
      onTicket={onTicket}
      onFlower={onFlower}
      onSeeMore={onSeeMore}
      isUnlocked
    />
  );
}
