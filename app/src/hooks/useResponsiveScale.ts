"use client";

import { useEffect, useState } from "react";

export function useResponsiveScale(designW = 980, designH = 560) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const calc = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // fit-to-screen scale (no overflow), clamp max 1
      const s = Math.min(vw / designW, vh / designH, 1);
      setScale(s);
    };

    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, [designW, designH]);

  return scale;
}
