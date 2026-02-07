"use client";

import { AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

import Scene1Floating from "@/app/src/scenes/Scene1Floating";
import Scene2Verification from "@/app/src/scenes/Scene2Verification";
import Scene3InitialLetter from "@/app/src/scenes/Scene3InitialLetter";
import SceneFullLetter from "@/app/src/scenes/SceneFullLetter";
import Scene4Invitation from "@/app/src/scenes/Scene4Invitation";
import Scene5Decision from "@/app/src/scenes/Scene5Decision";
import FinalUnlocked from "@/app/src/scenes/FinalUnlocked";
import SceneNoError from "@/app/src/scenes/SceneNoError";
import SceneFlowerBouquet from "@/app/src/scenes/SceneFlowerBouquet";

type SceneKey =
  | "S1_FLOAT"
  | "S2_VERIFY"
  | "S3_LETTER"
  | "S_FULL_LETTER"
  | "S_FLOWER"
  | "S4_INVITE"
  | "S_NO_ERROR"
  | "S5_DECISION"
  | "FINAL_UNLOCKED";

export default function InteractionZone({
  onFirstInteract
}: {
  onFirstInteract?: () => void;
}) {
  const [scene, setScene] = useState<SceneKey>("S1_FLOAT");
  const [isUnlocked, setIsUnlocked] = useState(false);

  // 🔥 fire once for autoplay music unlock (mobile safe)
  const firedRef = useRef(false);
  const fireOnce = () => {
    if (firedRef.current) return;
    firedRef.current = true;
    onFirstInteract?.();
  };

  return (
    <div
      className="h-full relative overflow-hidden"
      onPointerDown={fireOnce}
      onKeyDown={fireOnce}
      role="presentation"
      tabIndex={-1}
    >
      <AnimatePresence mode="wait">
        {scene === "S1_FLOAT" && (
          <Scene1Floating key="s1" onNext={() => setScene("S2_VERIFY")} />
        )}

        {scene === "S2_VERIFY" && (
          <Scene2Verification key="s2" onYes={() => setScene("S3_LETTER")} />
        )}

        {scene === "S3_LETTER" && (
          <Scene3InitialLetter
            key="s3"
            isUnlocked={isUnlocked}
            onTicket={() => setScene("S4_INVITE")}
            onFlower={() => setScene("S_FLOWER")}
            onSeeMore={() => setScene("S_FULL_LETTER")}
          />
        )}

        {scene === "S_FULL_LETTER" && (
          <SceneFullLetter
            key="sfull"
            onBack={() => setScene(isUnlocked ? "FINAL_UNLOCKED" : "S3_LETTER")}
          />
        )}

        {scene === "S_FLOWER" && (
          <SceneFlowerBouquet
            key="sf"
            onBack={() => setScene(isUnlocked ? "FINAL_UNLOCKED" : "S3_LETTER")}
          />
        )}

        {scene === "S4_INVITE" && (
          <Scene4Invitation
            key="s4"
            onBack={() => setScene(isUnlocked ? "FINAL_UNLOCKED" : "S3_LETTER")}
            onYes={() => setScene("S5_DECISION")}
            onNoCaught={() => setScene("S_NO_ERROR")}
          />
        )}

        {scene === "S_NO_ERROR" && (
          <SceneNoError key="sno" onBack={() => setScene("S4_INVITE")} />
        )}

        {scene === "S5_DECISION" && (
          <Scene5Decision
            key="s5"
            onMore={() => {
              setIsUnlocked(true);
              setScene("FINAL_UNLOCKED");
            }}
          />
        )}

        {scene === "FINAL_UNLOCKED" && (
          <FinalUnlocked
            key="final"
            onTicket={() => setScene("S4_INVITE")}
            onFlower={() => setScene("S_FLOWER")}
            onSeeMore={() => setScene("S_FULL_LETTER")}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
