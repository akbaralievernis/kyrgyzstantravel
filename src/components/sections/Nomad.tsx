"use client";

import { useEffect, useRef } from "react";

export default function Nomad() {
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
    <section id="sec-nomad" className="relative z-10 min-h-screen flex flex-col items-start gap-10 md:gap-16 px-[5vw] md:px-[8vw] bg-[#080c18] py-16 md:py-24" ref={containerRef}>
      <div className="rv">
        <p className="sec-label flex items-center gap-[1rem] text-[0.7rem] tracking-[0.4em] uppercase text-[#d4af37] font-semibold mb-[1.5rem] before:content-[''] before:w-[40px] before:h-[2px] before:bg-[#d4af37]">
          Санарип көчмөн
        </p>
        <h2 className="sec-h font-['Playfair_Display'] text-[clamp(3rem,6vw,5.5rem)] font-bold leading-[1.1] tracking-[0.02em] text-white mb-8">
          Чек арасыз<br/><em className="italic text-[#f1e5ac] not-italic">эркиндик</em>
        </h2>
        <p className="sec-p text-[0.95rem] text-white/70 font-light leading-[1.9] max-w-[520px]">
          Кыргызстан — кол тийбеген табият менен санариптик ыңгайлуулуктун идеалдуу тең салмактуулугу. Тоолордогу тез интернет, шаарлардагы меймандос хабдар жана ар бир кадамдагы чексиз илхам.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full max-w-[1000px] rv transition-delay-[0.2s]">
        <div className="glass-card p-8 md:p-12 relative overflow-hidden group cursor-none rounded-2xl">
          <div className="text-4xl mb-6">⌨️</div>
          <div className="peak-alt flex items-center gap-[0.6rem] text-[0.65rem] tracking-[0.25em] uppercase text-[#d4af37] font-bold mb-4 before:content-[''] before:w-[20px] before:h-[1px] before:bg-[#d4af37]">
            Бишкек
          </div>
          <h3 className="font-['Playfair_Display'] text-[1.8rem] font-bold leading-[1.1] mb-6 text-white tracking-wide">
            Иштөө үчүн экосистема
          </h3>
          <p className="text-[0.9rem] text-white/60 font-light leading-[1.8] mb-8">
            Заманбап коворкингдер, гигабиттик интернет жана Борбордук Азиянын жүрөгүндөгү динамикалык коомчулук.
          </p>
          <div className="flex gap-3">
            <span className="text-[0.6rem] border border-white/20 px-3 py-1 rounded-full text-white/40 uppercase tracking-widest">Fiber</span>
            <span className="text-[0.6rem] border border-white/20 px-3 py-1 rounded-full text-white/40 uppercase tracking-widest">24/7 Access</span>
          </div>
        </div>

        <div className="glass-card p-8 md:p-12 relative overflow-hidden group cursor-none rounded-2xl">
          <div className="text-4xl mb-6">🏔️</div>
          <div className="peak-alt flex items-center gap-[0.6rem] text-[0.65rem] tracking-[0.25em] uppercase text-[#d4af37] font-bold mb-4 before:content-[''] before:w-[20px] before:h-[1px] before:bg-[#d4af37]">
            Каракол
          </div>
          <h3 className="font-['Playfair_Display'] text-[1.8rem] font-bold leading-[1.1] mb-6 text-white tracking-wide">
            Тоо штабы
          </h3>
          <p className="text-[0.9rem] text-white/60 font-light leading-[1.8] mb-8">
            Жумуш менен Теңир-Тоо боорлорундагы фрирайдды айкалыштырууну каалагандар үчүн базалык лагерь.
          </p>
          <div className="flex gap-3">
            <span className="text-[0.6rem] border border-white/20 px-3 py-1 rounded-full text-white/40 uppercase tracking-widest">Ski In</span>
            <span className="text-[0.6rem] border border-white/20 px-3 py-1 rounded-full text-white/40 uppercase tracking-widest">High Alt</span>
          </div>
        </div>
      </div>
    </section>
  );
}
