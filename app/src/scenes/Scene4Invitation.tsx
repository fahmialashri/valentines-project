"use client";

import { AnimatePresence, motion } from "framer-motion";
import data from "@/app/src/data/data.json";
import CountdownClient from "@/app/src/components/letter/CountdownClient";
import TicketInvitation from "@/app/src/components/letter/TicketInvitation";
import { useMemo, useState } from "react";
import { randi } from "@/app/src/lib/rand";

type PageIdx = 0 | 1 | 2;

export default function Scene4Invitation({
  onYes,
  onBack,
  onNoCaught
}: {
  onYes: () => void;
  onBack: () => void;
  onNoCaught?: () => void;
}) {
  const inv = data.dateInvitation;
  const [page, setPage] = useState<PageIdx>(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  const dateLabel = useMemo(() => {
    const d = new Date(inv.dateTimeISO);
    return d.toLocaleString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "2-digit"
    });
  }, [inv.dateTimeISO]);

  const next = () => setPage((p) => (p === 2 ? 2 : ((p + 1) as PageIdx)));
  const prev = () => setPage((p) => (p === 0 ? 0 : ((p - 1) as PageIdx)));

  const onDragEnd = (_: any, info: { offset: { x: number } }) => {
    const dx = info.offset.x;
    if (dx < -60) next();
    if (dx > 60) prev();
  };

  const noJump = () => setNoPos({ x: randi(-120, 120), y: randi(-45, 75) });

  return (
    <motion.div className="relative h-full overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.08),transparent_40%),radial-gradient(circle_at_80%_60%,rgba(0,0,0,.22),transparent_45%),linear-gradient(180deg,#4a0c17,#20060b)]" />

      <div className="absolute inset-0 grid place-items-center p-4">
        <TicketInvitation onBack={onBack}>
          <p className="text-sm md:text-lg font-semibold">{inv.title}</p>
          <p className="mt-1 text-[10px] md:text-xs opacity-70">
            {dateLabel} • {inv.timezoneLabel}
          </p>

          {/* pager + arrows */}
          <div className="mt-4 flex items-center justify-between">
            <button
              onClick={prev}
              className="rounded-xl border border-black/10 bg-white/50 px-3 py-2 text-[10px] md:text-xs hover:bg-white/70 disabled:opacity-40"
              disabled={page === 0}
            >
              ←
            </button>

            <div className="flex items-center gap-2">
              {[0, 1, 2].map((i) => (
                <button
                  key={i}
                  onClick={() => setPage(i as PageIdx)}
                  className={`h-2.5 w-2.5 rounded-full ${page === i ? "bg-black/60" : "bg-black/20"}`}
                  aria-label={`Page ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="rounded-xl border border-black/10 bg-white/50 px-3 py-2 text-[10px] md:text-xs hover:bg-white/70 disabled:opacity-40"
              disabled={page === 2}
            >
              →
            </button>
          </div>

          {/* swipe area */}
          <motion.div
            className="mt-4"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={onDragEnd}
          >
            <AnimatePresence mode="wait">
              {page === 0 && (
                <motion.div
                  key="p0"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.18 }}
                  className="rounded-2xl border border-black/10 bg-white/55 p-4"
                >
                  <p className="text-[10px] md:text-xs opacity-70">COUNTDOWN</p>
                  <div className="mt-3 text-center">
                    <CountdownClient
                      targetISO={inv.dateTimeISO}
                      className="text-[28px] md:text-[52px]"
                    />
                  </div>
                  <p className="mt-3 text-[10px] md:text-xs opacity-70 text-center">
                    Swipe or tap → to continue
                  </p>
                </motion.div>
              )}

              {page === 1 && (
                <motion.div
                  key="p1"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.18 }}
                  className="rounded-2xl border border-black/10 bg-white/55 p-4"
                >
                  <p className="text-[10px] md:text-xs opacity-70">ITINERARY</p>
                  <div className="mt-3 space-y-2">
                    {inv.itinerary.map((it, i) => (
                      <div key={i} className="flex gap-3">
                        <p className="w-12 shrink-0 font-mono text-[10px] md:text-xs opacity-70">
                          {it.time}
                        </p>
                        <div>
                          <p className="text-xs md:text-sm font-semibold">{it.title}</p>
                          <p className="text-[10px] md:text-xs opacity-70">{it.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-[10px] md:text-xs opacity-70 text-center">
                    Swipe to the next page →
                  </p>
                </motion.div>
              )}

              {page === 2 && (
                <motion.div
                  key="p2"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.18 }}
                  className="rounded-2xl border border-black/10 bg-white/55 p-4"
                >
                  <p className="text-[10px] md:text-xs opacity-70">QUESTION</p>
                  <p className="mt-3 text-xs md:text-sm font-semibold">{inv.question}</p>

                  <div className="relative mt-4 h-12">
                    <button
                      onClick={onYes}
                      className="absolute left-0 top-0 rounded-xl bg-[#c0182b] text-white px-4 py-2 text-xs md:text-sm font-semibold hover:opacity-90"
                    >
                      YES
                    </button>

                    <motion.button
                      onMouseEnter={noJump}
                      onPointerDown={noJump}
                      onClick={() => (onNoCaught ? onNoCaught() : noJump())}
                      className="absolute left-[92px] top-0 rounded-xl border border-black/10 bg-white/60 px-4 py-2 text-xs md:text-sm hover:bg-white/80"
                      animate={{ x: noPos.x, y: noPos.y }}
                      transition={{ type: "spring", stiffness: 520, damping: 22 }}
                    >
                      NO
                    </motion.button>
                  </div>

                  <p className="mt-3 text-[10px] md:text-xs opacity-70">
                    (NO will dodge you 😈)
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </TicketInvitation>
      </div>
    </motion.div>
  );
}
