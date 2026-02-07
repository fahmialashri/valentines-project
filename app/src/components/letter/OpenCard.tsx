"use client";

import { motion } from "framer-motion";
import Polaroid from "@/app/src/components/ui/Polaroid";

function TicketBehind({ onClick, hint }: { onClick: () => void; hint: string }) {
  return (
    <button
      onClick={onClick}
      // Kemiringan ditambah ke rotate-[-22deg] dan posisi -left dijauhkan sedikit
      className="absolute -left-12 md:-left-20 top-4 rotate-[-22deg] z-0 transition-all duration-500 ease-out hover:rotate-[-28deg] hover:-translate-x-4 group"
      aria-label="Open ticket"
    >
      {/* Container Vertikal yang lebih ramping dan panjang */}
      <div className="relative w-[105px] md:w-[135px] h-[170px] md:h-[220px]">
        <div 
          className="absolute inset-0 bg-[#fffdfa] border border-black/10 shadow-2xl flex flex-col overflow-hidden"
          style={{
            // Gerigi di pojok atas dan bawah agar bentuknya ikonik
            clipPath: "polygon(0 18px, 18px 0, calc(100% - 18px) 0, 100% 18px, 100% calc(100% - 18px), calc(100% - 18px) 100%, 18px 100%, 0 calc(100% - 18px))",
          }}
        >
          {/* Efek Lekukan Bulat (Notches) di sisi samping bawah */}
          <div className="absolute -left-3 bottom-[22%] w-7 h-7 rounded-full bg-[#4a0c17] border border-black/5 shadow-inner" />
          <div className="absolute -right-3 bottom-[22%] w-7 h-7 rounded-full bg-[#4a0c17] border border-black/5 shadow-inner" />

          {/* Bagian Atas: Konten Valentine */}
          <div className="flex-1 p-3 flex flex-col items-center justify-center text-center">
            {/* Dekorasi Love mengambang */}
            <div className="flex gap-1.5 mb-2">
              <span className="text-red-500 text-[12px] animate-bounce shadow-sm">❤</span>
              <span className="text-red-400 text-[9px] opacity-70">❤</span>
              <span className="text-red-300 text-[11px] animate-pulse">❤</span>
            </div>
            
            <h3 className="text-[11px] md:text-[14px] font-black uppercase tracking-tighter text-[#3a2b2b] leading-[1.1] mb-2 drop-shadow-sm">
              Happy <br/> Valentine's <br/> Day
            </h3>

            <div className="w-10 h-px bg-black/10 my-1" />

            <p className="text-[9px] md:text-[12px] text-[#3a2b2b]/80 font-semibold italic px-1 tracking-tight">
              {hint}
            </p>
          </div>

          {/* Garis Sobekan (Perforasi Horizontal) */}
          <div className="w-full border-t-2 border-dashed border-black/10" />

          {/* Bagian Bawah: Stub Tiket */}
          <div className="h-[22%] flex flex-col items-center justify-center bg-black/[0.03] relative">
            <p className="text-[8px] md:text-[10px] text-[#3a2b2b]/50 font-black uppercase tracking-[0.25em]">
              Admit One
            </p>
            <p className="text-[7px] md:text-[9px] mt-1 font-mono font-bold opacity-30 tracking-widest">
              VAL-2026
            </p>
            
            {/* Watermark Love besar yang samar */}
            <div className="absolute inset-0 grid place-items-center text-red-500/[0.03] text-5xl pointer-events-none select-none">
              ❤
            </div>
          </div>

          {/* Detail Perforasi samping agar makin real */}
          <div className="absolute right-1 top-6 flex flex-col gap-1.5 opacity-10">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="w-0.5 h-0.5 rounded-full bg-black" />
            ))}
          </div>
        </div>
      </div>
    </button>
  );
}

function BouquetBehind({ onClick, hint }: { onClick: () => void; hint: string }) {
  return (
    <button
      onClick={onClick}
      // Kita jauhkan lagi posisinya (md:-right-40) karena ukuran bunga sekarang sangat lebar
      className="absolute -right-24 md:-right-40 top-[-20px] rotate-[25deg] z-0 transition-all duration-700 ease-out hover:rotate-[30deg] hover:translate-x-8 hover:-translate-y-4 group"
      aria-label="Open bouquet"
    >
      {/* Ukuran ditingkatkan lagi: w-180px (mobile) dan w-260px (desktop) */}
      <div className="relative w-[180px] md:w-[260px] h-[260px] md:h-[340px] flex flex-col items-center justify-center">
        
        {/* Kontainer Gambar Transparan */}
        <div className="relative w-full h-full">
          
          {/* Efek Love yang melimpah saat di-hover */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex gap-3 z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:-top-12">
            <span className="text-red-500 text-[20px] animate-bounce">❤</span>
            <span className="text-red-400 text-[14px] animate-pulse">❤</span>
            <span className="text-red-300 text-[18px] animate-bounce [animation-delay:0.2s]">❤</span>
            <span className="text-red-200 text-[12px] animate-pulse">❤</span>
          </div>

          {/* Gambar Bunga Raksasa */}
          <img 
            src="/bunga.png" 
            alt="Flower Bouquet"
            // Drop shadow dibuat lebih dramatis untuk mengimbangi ukuran besar
            className="w-full h-full object-contain drop-shadow-[0_35px_60px_rgba(0,0,0,0.35)] group-hover:scale-110 transition-transform duration-1000 ease-in-out"
          />
        </div>

        {/* Teks Hint yang lebih bold agar tetap terbaca di antara kelopak bunga */}
        <div className="absolute bottom-10 right-4 bg-white/90 backdrop-blur-lg border border-red-100 px-4 py-2 rounded-full shadow-lg z-20">
          <p className="text-[11px] md:text-[14px] text-[#3a2b2b] font-black italic tracking-tighter uppercase">
            {hint}
          </p>
        </div>

        {/* Partikel Kelopak Bunga (Lebih banyak karena area lebih luas) */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
           <span className="absolute top-10 left-0 text-[16px] animate-pulse">🌸</span>
           <span className="absolute bottom-24 right-0 text-[12px] opacity-80 rotate-45">🌸</span>
           <span className="absolute top-1/2 -left-8 text-[14px] opacity-60 -rotate-12">🌸</span>
           <span className="absolute bottom-1/4 left-1/2 text-[10px] opacity-40">🌸</span>
        </div>
      </div>
    </button>
  );
}

export default function OpenCard({
  polaroidSrc,
  polaroidCaption,
  onTicket,
  onFlower,
  onSeeMore,
  ticketHint = "click here",
  flowerHint = "click here",
  showSeeMore
}: {
  polaroidSrc: string;
  polaroidCaption: string;
  onTicket: () => void;
  onFlower: () => void;
  onSeeMore: () => void;
  ticketHint?: string;
  flowerHint?: string;
  showSeeMore: boolean;
}) {
  return (
    <div className="relative">
      {/* behind elements */}
      <TicketBehind onClick={onTicket} hint={ticketHint} />
      <BouquetBehind onClick={onFlower} hint={flowerHint} />

      {/* front letter */}
      <motion.div
        layoutId="letter"
        className="relative z-10 w-[310px] md:w-[540px] h-[200px] md:h-[270px]
                   rounded-2xl bg-[#f6f2ea] text-[#3a2b2b]
                   shadow-[0_30px_90px_rgba(0,0,0,.45)] border border-black/10 overflow-hidden"
      >
        <div className="absolute inset-0 rounded-2xl opacity-60 bg-[linear-gradient(135deg,rgba(0,0,0,.05),transparent_40%),linear-gradient(45deg,rgba(255,255,255,.7),transparent_40%)]" />
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-black/10 opacity-40" />

        <div className="absolute left-4 top-4">
          <div className="relative">
            <Polaroid src={polaroidSrc} caption={polaroidCaption} />
            <div className="pointer-events-none absolute -left-2 -top-2 text-[28px] md:text-[38px] text-[#c0182b] rotate-[-10deg]">
              ♥
            </div>
          </div>
        </div>

        <div className="absolute right-5 top-5 w-[46%]">
          <p className="font-serif text-[18px] md:text-[30px] text-[#7a2a2a] leading-none">
            Happy Valentine
            <br />
            Day
          </p>
          <div className="mt-3 space-y-2 opacity-60">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-[6px] w-full bg-[#3a2b2b]/15 rounded" />
            ))}
          </div>
        </div>

        {/* must click see more to view full letter */}
        {showSeeMore && (
          <button
            onClick={onSeeMore}
            className="absolute left-1/2 -translate-x-1/2 bottom-3 rounded-full bg-black/10 hover:bg-black/15
                       px-4 py-2 text-[10px] md:text-xs text-[#3a2b2b]/80"
          >
            see more
          </button>
        )}
      </motion.div>
    </div>
  );
}
