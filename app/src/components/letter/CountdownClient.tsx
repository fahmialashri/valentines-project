"use client";

import { useEffect, useMemo, useState } from "react";
import { msToParts, pad2 } from "@/app/src/lib/time";

export default function CountdownClient({
  targetISO,
  className = ""
}: {
  targetISO: string;
  className?: string;
}) {
  const target = useMemo(() => new Date(targetISO).getTime(), [targetISO]);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (now === null) {
    return (
      <span className={["inline-block", className].join(" ")}>
        <span className="inline-block h-6 w-40 rounded bg-black/10 animate-pulse" />
      </span>
    );
  }

  const { days, hours, minutes, seconds } = msToParts(target - now);

  // format like video: 06 : 05 : 57 : 19  (days can be 1-3 digits; we'll pad to 2 for style)
  const dd = pad2(days);
  const hh = pad2(hours);
  const mm = pad2(minutes);
  const ss = pad2(seconds);

  return (
    <span className={["font-mono tracking-wider", className].join(" ")}>
      {dd} : {hh} : {mm} : {ss}
    </span>
  );
}
