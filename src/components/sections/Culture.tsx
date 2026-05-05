"use client";

import { useEffect, useRef } from "react";

export default function Culture() {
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
    <section id="sec-culture" className="relative z-10 min-h-screen flex items-center px-[5vw] md:px-[8vw] bg-[#080c18]" ref={containerRef}>
      <div className="culture-layout grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-center w-full py-16 md:py-24">
        <div className="rv">
          <p className="sec-label flex items-center gap-[1rem] text-[0.7rem] tracking-[0.4em] uppercase text-[#d4af37] font-semibold mb-[1.5rem] before:content-[''] before:w-[40px] before:h-[2px] before:bg-[#d4af37]">
            Маданият
          </p>
          <h2 className="sec-h font-['Playfair_Display'] text-[clamp(3rem,6vw,5.5rem)] font-bold leading-[1.1] tracking-[0.02em] text-white mb-8">
            Улуу талаа<br/><em className="italic text-[#f1e5ac] not-italic">мурасы</em>
          </h2>
          <p className="sec-p text-[0.95rem] text-white/70 font-light leading-[1.9] max-w-[520px] mb-12">
            Кыргыз маданияты — доорлорду байланыштырган тирүү жип. Улуу «Манас» эпосунан баштап боз үйдүн жылуулугуна чейин — салттарга болгон ар бир тийишүү жашоону терең мааниге толтурат.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { label: 'МАДАНИЯТ', title: 'Боз үй лагерлери', icon: '🛖' },
              { label: 'САЛТТАР', title: 'Ат оюндары', icon: '🐎' },
              { label: 'ӨНӨР', title: 'Шырдак оюулары', icon: '🎨' }
            ].map((item, idx) => (
              <div key={idx} className="glass-card p-6 rounded-lg group hover:scale-105 transition-all">
                <div className="text-2xl mb-4">{item.icon}</div>
                <div className="text-[0.6rem] tracking-[0.2em] text-[#d4af37] uppercase font-bold mb-2">
                  {item.label}
                </div>
                <div className="font-['Playfair_Display'] text-[1.2rem] text-white font-bold">{item.title}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="culture-visual relative h-[350px] md:h-[550px] w-full max-w-[350px] md:max-w-none mx-auto rv transition-delay-[0.2s]">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#d4af37]/10 to-transparent rounded-full blur-[60px] md:blur-[100px] opacity-30"></div>
          <div className="culture-frame absolute inset-0 border border-[#d4af37]/30 rounded-full scale-105 md:scale-110"></div>
          <div className="culture-inner absolute inset-4 overflow-hidden bg-gradient-to-b from-[#0f1c35] to-[#080c18] flex items-center justify-center rounded-full shadow-[0_0_40px_rgba(0,0,0,0.5)] md:shadow-[0_0_80px_rgba(0,0,0,0.5)] border border-white/5">
            <svg className="tunduk-anim w-[180px] h-[180px] md:w-[280px] md:h-[280px] animate-[rotateSlow_40s_linear_infinite]" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="110" cy="110" r="100" stroke="rgba(212, 175, 55, 0.2)" strokeWidth="1.5"/>
              <circle cx="110" cy="110" r="75" stroke="rgba(212, 175, 55, 0.25)" strokeWidth="1.5"/>
              <circle cx="110" cy="110" r="50" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="1.5"/>
              <circle cx="110" cy="110" r="25" stroke="rgba(212, 175, 55, 0.45)" strokeWidth="2"/>
              <circle cx="110" cy="110" r="8" fill="rgba(212, 175, 55, 0.6)"/>
              
              <line x1="110" y1="10" x2="110" y2="210" stroke="rgba(212, 175, 55, 0.25)" strokeWidth="1.5"/>
              <line x1="10" y1="110" x2="210" y2="110" stroke="rgba(212, 175, 55, 0.25)" strokeWidth="1.5"/>
              
              <path d="M110,35 L118,55 L110,75 L102,55 Z" fill="rgba(212, 175, 55, 0.3)"/>
              <path d="M110,145 L118,165 L110,185 L102,165 Z" fill="rgba(212, 175, 55, 0.3)"/>
              <path d="M35,110 L55,118 L75,110 L55,102 Z" fill="rgba(212, 175, 55, 0.3)"/>
              <path d="M145,110 L165,118 L185,110 L165,102 Z" fill="rgba(212, 175, 55, 0.3)"/>
              
              <text x="110" y="114" textAnchor="middle" fill="rgba(212, 175, 55, 0.6)" fontFamily="Playfair Display, serif" fontSize="9" letterSpacing="3" fontWeight="bold">МАНАС</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
