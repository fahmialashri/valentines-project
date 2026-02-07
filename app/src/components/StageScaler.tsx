"use client";

import { ReactNode } from "react";
import { useResponsiveScale } from "@/app/src/hooks/useResponsiveScale";

export default function StageScaler({
  children,
  designW = 980,
  designH = 560
}: {
  children: ReactNode;
  designW?: number;
  designH?: number;
}) {
  const scale = useResponsiveScale(designW, designH);

  return (
    <div className="h-screen w-screen overflow-hidden bg-black">
      <div className="absolute inset-0 grid place-items-center">
        <div
          style={{
            width: designW,
            height: designH,
            transform: `scale(${scale})`,
            transformOrigin: "center"
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
