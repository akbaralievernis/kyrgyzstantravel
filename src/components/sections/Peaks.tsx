"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { ScrambleText } from "../ui/Interactions";

const peaks = [
  { id: "01", name: "Ысык-Көл", alt: "1 608 м", desc: "Карлуу чокулардын кучагындагы тоңбогон сапфир күзгүсү. Дүйнөдөгү эң чоң бийик тоолуу көлдөрдүн экинчиси.", icon: "🌊" },
  { id: "02", name: "Соң-Көл", alt: "3 016 м", desc: "Тунук көлү бар бийик тоолуу плато. Жайында бул жерде боз үй лагерлери тигилип, үйүр-үйүр жылкылар жайылат.", icon: "🐎" },
  { id: "03", name: "Ленин чокусу", alt: "7 134 м", desc: "Памир-Алайдын бийиктиги боюнча үчүнчү чокусу. Дүйнө жүзүндөгү альпинисттердин кыялы — асманга кол тийгизүүгө болот.", icon: "🏔️" }
];

export default function Peaks() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('in');
      });
    }, { threshold: 0.1 });

    const elements = containerRef.current?.querySelectorAll('.rv');
    elements?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="sec-peaks" className="relative z-10 min-h-screen flex items-center px-[5vw] md:px-[8vw] bg-gradient-to-b from-transparent via-[#080c18ee] to-[#080c18]" ref={containerRef}>
      <div className="w-full py-16 md:py-24">
        <div className="rv mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="sec-label flex items-center gap-[1rem] text-[0.7rem] tracking-[0.4em] uppercase text-[#d4af37] font-semibold mb-[1.5rem] before:content-[''] before:w-[40px] before:h-[2px] before:bg-[#d4af37]">
              Чокулар
            </p>
            <h2 className="sec-h font-['Playfair_Display'] text-[clamp(3rem,6vw,5.5rem)] font-bold leading-[1.1] tracking-[0.02em] text-white">
              Ыйык<br/><em className="italic text-[#f1e5ac] not-italic">күч жерлери</em>
            </h2>
          </div>
          <p className="text-[0.9rem] text-white/70 max-w-[400px] leading-relaxed font-light">
            Терең көк суулардан баштап Теңир-Тоонун асман тиреген бийиктиктерине чейин — табият жан дүйнө менен сүйлөшкөн жерлерди ачыңыз.
          </p>
        </div>

        <div className="peak-grid grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full rv transition-delay-[0.2s]">
          {peaks.map((peak) => (
            <div key={peak.id} className="peak-card glass-card p-8 md:p-10 relative overflow-hidden group cursor-none">
              <div className="flex justify-between items-start mb-8">
                <div className="peak-alt flex items-center gap-[0.6rem] text-[0.65rem] tracking-[0.25em] uppercase text-[#d4af37] font-bold before:content-[''] before:w-[20px] before:h-[1px] before:bg-[#d4af37]">
                  {peak.alt}
                </div>
                <span className="text-3xl filter grayscale group-hover:grayscale-0 transition-all duration-500 scale-90 group-hover:scale-110">{peak.icon}</span>
              </div>
              
              <h3 className="peak-name font-['Playfair_Display'] text-[2.5rem] font-bold leading-[1.1] mb-6 tracking-[0.02em] text-white">
                {peak.name}
              </h3>
              
              <p className="peak-desc text-[0.85rem] text-white/60 font-light leading-[1.9] mb-12 relative z-10">
                {peak.desc}
              </p>

              <div className="flex items-center gap-4 text-[#d4af37] text-[0.7rem] tracking-[0.3em] uppercase font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0 relative z-10">
                <span>Кененирээк</span>
                <span className="text-lg">→</span>
              </div>

              <span className="peak-num absolute -bottom-4 -right-4 font-['Playfair_Display'] text-[8rem] font-bold text-[#d4af37]/5 leading-none transition-colors group-hover:text-[#d4af37]/20 select-none z-0">
                {peak.id}
              </span>
            </div>
          ))}
        </div>

        <div className="stats-row grid grid-cols-2 md:grid-cols-4 glass-card mt-16 md:mt-24 w-full rv transition-delay-[0.3s] rounded-xl overflow-hidden border-none shadow-2xl">
          <div className="stat-c p-6 md:p-12 border-b md:border-b-0 border-r border-white/10 flex flex-col items-center text-center">
            <div className="stat-n font-['Playfair_Display'] text-[2.5rem] md:text-[4rem] font-bold text-[#f1e5ac] leading-none mb-2">88</div>
            <div className="stat-l text-[0.55rem] md:text-[0.65rem] tracking-[0.25em] uppercase text-white/50 font-medium">Ашуу</div>
          </div>
          <div className="stat-c p-6 md:p-12 border-b md:border-b-0 md:border-r border-white/10 flex flex-col items-center text-center">
            <div className="stat-n font-['Playfair_Display'] text-[2.5rem] md:text-[4rem] font-bold text-[#f1e5ac] leading-none mb-2">182</div>
            <div className="stat-l text-[0.55rem] md:text-[0.65rem] tracking-[0.25em] uppercase text-white/50 font-medium">км көл</div>
          </div>
          <div className="stat-c p-6 md:p-12 border-r border-white/10 flex flex-col items-center text-center">
            <div className="stat-n font-['Playfair_Display'] text-[2.5rem] md:text-[4rem] font-bold text-[#f1e5ac] leading-none mb-2">7 134</div>
            <div className="stat-l text-[0.55rem] md:text-[0.65rem] tracking-[0.25em] uppercase text-white/50 font-medium">м бийиктик</div>
          </div>
          <div className="stat-c p-6 md:p-12 flex flex-col items-center text-center">
            <div className="stat-n font-['Playfair_Display'] text-[2.5rem] md:text-[4rem] font-bold text-[#f1e5ac] leading-none mb-2">3 000</div>
            <div className="stat-l text-[0.55rem] md:text-[0.65rem] tracking-[0.25em] uppercase text-white/50 font-medium">жыл тарых</div>
          </div>
        </div>
      </div>
    </section>
  );
}
