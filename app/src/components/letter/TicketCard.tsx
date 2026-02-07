"use client";

import { motion } from "framer-motion";

export default function TicketCard({
  label,
  miniText,
  onClick
}: {
  label: string;
  miniText: string;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      layoutId="ticket"
      className="relative w-[180px] h-[100px] bg-[#fdfaf5] text-[#3a2b2b] shadow-xl rotate-[5deg] origin-bottom-left group cursor-pointer overflow-hidden"
      whileHover={{ y: -5, x: 5, rotate: 3, boxShadow: "0 15px 30px rgba(0,0,0,0.2)" }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Container utama dengan efek tiket yang di-mask */}
      <div 
        className="absolute inset-0 bg-[#fdfaf5] border border-black/10"
        style={{
          // Bentuk tiket dengan gerigi di kiri-kanan
          clipPath: "polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px)",
          borderRadius: '2px' // Sedikit border radius pada sudut tajam
        }}
      >
        {/* Garis putus-putus vertikal (Perforation) */}
        <div className="absolute left-[30px] md:left-[40px] top-0 h-full w-px border-l border-dashed border-black/20" />

        {/* Lingkaran Perforasi (Dots) */}
        <div className="absolute left-[29px] md:left-[39px] inset-y-0 flex flex-col justify-around py-1.5 md:py-2">
          {[...Array(6)].map((_, i) => ( // Jumlah lingkaran bisa disesuaikan
            <div key={i} className="w-2 h-2 rounded-full bg-[#fdfaf5] border border-black/20" />
          ))}
        </div>

        {/* Konten Teks */}
        <div className="absolute inset-0 pl-12 pr-4 py-2 flex flex-col justify-between">
          <p className="text-[10px] md:text-xs font-semibold uppercase text-black/80">
            {label}
          </p>
          <p className="text-[8px] md:text-[10px] text-black/60 italic">
            {miniText}
          </p>
          <div className="h-px w-full bg-black/10 my-1" /> {/* Garis pemisah */}
          <p className="text-[8px] md:text-[10px] text-black/40 uppercase">
            Admit one
          </p>
        </div>
      </div>
      
      {/* Lubang Lingkaran di Sudut Kiri-Atas (untuk tali/gantungan) */}
      <div className="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-[#d6c9b5] border border-black/20 z-10" />
      {/* Lubang Lingkaran di Sudut Kiri-Bawah */}
      <div className="absolute -bottom-1 -left-1 w-4 h-4 rounded-full bg-[#d6c9b5] border border-black/20 z-10" />

    </motion.button>
  );
}