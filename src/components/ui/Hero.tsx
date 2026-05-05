"use client";

import { motion } from "framer-motion";
import { ScrambleText, MagneticLink } from "./Interactions";

export default function Hero() {
  const title = "КЫРГЫЗСТАН";

  return (
    <div id="hero-ui" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none w-[90vw] min-h-[50vh] md:min-h-[60vh] z-10 flex flex-col items-center justify-between py-10 px-6">
      <div className="vib-border absolute inset-0 border border-[rgba(184,150,90,0.18)] pointer-events-none origin-center rounded-xl bg-gradient-to-b from-black/5 via-transparent to-black/20 backdrop-blur-[2px]"></div>
      
      {/* Top Tagline */}
      <div className="w-full relative z-10 flex justify-center mt-2">
        <p className="hero-tagline text-[clamp(0.55rem,0.8vw,0.7rem)] md:text-[clamp(0.65rem,0.9vw,0.8rem)] tracking-[0.4em] uppercase text-[#b8965a] font-bold opacity-0 animate-[fadeUp_0.8s_1.2s_ease_forwards] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          Көчмөндүн санарип бейиши · 2024
        </p>
      </div>

      {/* Center Title */}
      <div className="flex-grow flex items-center justify-center my-8 relative z-10">
        <h1 className="hero-country font-['Playfair_Display'] text-[clamp(2.5rem,7.5vw,10rem)] font-bold tracking-[0.1em] leading-tight text-[#ffffff] uppercase whitespace-nowrap drop-shadow-[0_4px_30px_rgba(5,8,16,0.95)]">
          {title.split('').map((char, i) => (
            <span
              key={i}
              className="letter inline-block opacity-0 translate-y-[40px] animate-[letterIn_0.9s_cubic-bezier(0.16,1,0.3,1)_forwards]"
              style={{ animationDelay: `${0.4 + i * 0.07}s` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>
      </div>

      {/* Bottom Content */}
      <div className="w-full flex flex-col items-center gap-6 mt-auto relative z-10 mb-2">
        <p className="hero-sub font-['Playfair_Display'] text-[clamp(0.9rem,1.5vw,1.2rem)] font-bold italic text-[#ffffff] opacity-0 animate-[fadeUp_0.8s_1.4s_ease_forwards] tracking-[0.05em] drop-shadow-[0_4px_15px_rgba(5,8,16,0.95)] max-w-xl mx-auto leading-relaxed">
          тоолор булуттарга тийип, горизонт – бул башталышы гана болгон жер
        </p>

        <div className="opacity-0 animate-[fadeUp_0.8s_1.6s_ease_forwards] pointer-events-auto">
          <MagneticLink>
            <a href="#sec-peaks" className="hero-cta inline-flex items-center gap-[0.8rem] text-[0.65rem] tracking-[0.3em] uppercase text-[#b8965a] font-medium border border-[rgba(184,150,90,0.3)] px-[2.2rem] py-[0.9rem] transition-all hover:border-[#b8965a] hover:bg-[rgba(184,150,90,0.15)] group rounded-full backdrop-blur-md bg-black/10">
              <ScrambleText text="ИЗИЛДӨӨ" />
              <span className="arr transition-transform group-hover:translate-x-[5px]">→</span>
            </a>
          </MagneticLink>
        </div>
      </div>

      <div className="scroll-ind absolute bottom-[-15vh] left-1/2 -translate-x-1/2 flex flex-col items-center gap-[0.6rem] opacity-0 animate-[fadeUp_0.8s_2s_ease_forwards]">
        <span className="text-[0.55rem] tracking-[0.3em] uppercase text-[rgba(232,237,242,0.45)]">Төмөн сыдырыңыз</span>
        <div className="scroll-bar w-[1px] h-[44px] bg-gradient-to-b from-[#b8965a] to-transparent animate-[scrollAnim_2s_ease-in-out_infinite]"></div>
      </div>
    </div>
  );
}
