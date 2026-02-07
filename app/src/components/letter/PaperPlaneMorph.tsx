"use client";

import { motion, useAnimationControls, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

type Phase = "plane" | "unfold" | "envelope" | "open-flap";

export default function PaperPlaneMorph({
  onDone,
  disabled
}: {
  onDone: () => void;
  disabled?: boolean;
}) {
  const controls = useAnimationControls();
  const [phase, setPhase] = useState<Phase>("plane");
  const [isIntroDone, setIsIntroDone] = useState(false);

  useEffect(() => {
    const introSequence = async () => {
      await controls.set({ x: -700, y: 300, scale: 0.3, rotateZ: -20, opacity: 0 });
      
      await controls.start({
        x: 0,
        y: 0,
        scale: 0.7,
        rotateZ: 0,
        opacity: 1,
        transition: { duration: 3.5, ease: "easeInOut" }
      });
      
      setIsIntroDone(true);
      
      controls.start({
        y: [0, -12, 4, -8, 0],
        rotateZ: [0, 1.5, -1.5, 0.5, 0],
        transition: { duration: 6, repeat: Infinity, ease: "easeInOut" }
      });
    };

    introSequence();
  }, [controls]);

  const handleClick = async () => {
    if (disabled || phase !== "plane" || !isIntroDone) return;

    // Reset posisi
    await controls.start({ y: 0, rotateZ: 0, scale: 0.75, transition: { duration: 0.8 } });

    // 1. Unfold
    setPhase("unfold");
    await controls.start({ scale: 0.9, transition: { duration: 1.2 } });
    await new Promise((resolve) => setTimeout(resolve, 800));

    // 2. Jadi Amplop
    setPhase("envelope");
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // 3. Buka Tutup Amplop (Flap Open)
    setPhase("open-flap");
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // 4. Transisi ke Scene 2 (Mendarat dan Fade Out)
    await controls.start({
      y: 350,
      opacity: 0,
      scale: 0.2,
      transition: { duration: 1.5, ease: "anticipate" }
    });

    onDone(); // Pemicu pindah ke Scene 2
  };

  return (
    <div className="relative flex items-center justify-center min-h-[500px] w-full overflow-visible">
      
      {/* Wind Trails */}
      {phase === "plane" && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ x: -200, opacity: 0 }}
              animate={{ x: [0, 800], opacity: [0, 0.3, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.8 }}
              className="absolute h-[1px] bg-gradient-to-r from-transparent via-gray-300 to-transparent rounded-full"
              style={{ width: 150, top: `${25 + i * 15}%`, left: '5%' }}
            />
          ))}
        </div>
      )}

      <motion.button
        type="button"
        onClick={handleClick}
        className="relative select-none outline-none z-10"
        style={{ perspective: "1500px" }}
      >
        <motion.div className="relative w-[240px] md:w-[280px] h-[180px] md:h-[220px]" animate={controls}>
          <AnimatePresence mode="wait">
            
            {/* PHASE 1: PLANE */}
            {phase === "plane" && (
              <motion.div key="plane" exit={{ opacity: 0 }} className="absolute inset-0 grid place-items-center">
                <svg viewBox="0 0 512 512" className="w-full h-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)]">
                  <g stroke="black" strokeWidth="22" strokeLinejoin="round" strokeLinecap="round">
                    <path d="M190 285 L190 440 L270 330 Z" fill="#dcdcdc" />
                    <path d="M475 50 L40 250 L190 325 L475 50 Z" fill="white" />
                    <path d="M475 50 L190 325 L445 465 L475 50 Z" fill="white" />
                    <line x1="475" y1="50" x2="190" y2="325" strokeWidth="16" />
                  </g>
                </svg>
              </motion.div>
            )}

            {/* PHASE 2: UNFOLD */}
            {phase === "unfold" && (
              <motion.div key="unfold" initial={{ opacity: 0, rotateX: -90 }} animate={{ opacity: 1, rotateX: 0 }} exit={{ opacity: 0 }} className="absolute inset-0 flex items-center justify-center">
                <div className="w-[90%] h-[80%] bg-white border border-black/10 shadow-2xl p-6 relative">
                  <div className="space-y-2 opacity-5">
                    <div className="h-2 w-full bg-black rounded" />
                    <div className="h-2 w-3/4 bg-black rounded" />
                  </div>
                </div>
              </motion.div>
            )}

            {/* PHASE 3: ENVELOPE & OPEN FLAP */}
            {(phase === "envelope" || phase === "open-flap") && (
              <motion.div key="envelope" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="absolute inset-0 flex items-center justify-center">
                <div className="w-[85%] h-[70%] bg-[#fdfcfb] border border-black/10 shadow-xl relative rounded-md">
                  {/* Body Amplop */}
                  <div className="absolute inset-0 bg-[#f9f7f4] overflow-hidden rounded-md">
                    <div className="absolute left-0 top-0 w-1/2 h-full bg-black/5 [clip-path:polygon(0_0,100%_50%,0_100%)]" />
                    <div className="absolute right-0 top-0 w-1/2 h-full bg-black/5 [clip-path:polygon(100%_0,0_50%,100%_100%)]" />
                    <div className="absolute bottom-0 w-full h-1/2 bg-black/[0.08] [clip-path:polygon(0_100%,50%_0,100%_100%)]" />
                  </div>

                  {/* Tutup Amplop (Flap) - Animasi Buka */}
                  <motion.div 
                    className="absolute top-0 left-0 w-full h-1/2 bg-[#ede7e0] origin-top"
                    initial={{ rotateX: 0 }}
                    animate={phase === "open-flap" ? { rotateX: -160, filter: "brightness(1.1)" } : { rotateX: 0 }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                    style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", backfaceVisibility: "hidden" }}
                  />

                  {/* Isi Surat / Love yang muncul saat terbuka */}
                  <motion.div 
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl"
                    animate={phase === "open-flap" ? { y: -20, opacity: 1, scale: 1.2 } : { y: 0, opacity: 1, scale: 1 }}
                  >
                    ❤
                  </motion.div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </motion.div>
      </motion.button>
    </div>
  );
}