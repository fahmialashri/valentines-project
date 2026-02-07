"use client";

import InteractionZone from "@/app/src/components/InteractionZone";
import BackgroundMusic from "@/app/src/components/BackgroundMusic";
import { useState } from "react";

export default function Page() {

 const [musicOn, setMusicOn] = useState(false);

  return (
   <div className="h-screen w-screen overflow-hidden">
     <InteractionZone onFirstInteract={() => setMusicOn(true)} />
        <BackgroundMusic enabled={musicOn} />
    </div>
  );
}
