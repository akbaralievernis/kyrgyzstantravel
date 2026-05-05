"use client";

import { useState, useEffect } from "react";
import { ScrambleText, MagneticLink } from "./ui/Interactions";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav id="navbar" className={`fixed top-0 left-0 w-full z-[100] flex items-center justify-between transition-all duration-500 ${scrolled ? 'py-[1rem] px-[5vw] md:px-[3.5rem]' : 'py-[1.5rem] md:py-[2rem] px-[5vw] md:px-[3.5rem]'} before:content-[''] before:absolute before:inset-0 before:bg-gradient-to-b before:from-[rgba(5,8,16,0.9)] md:before:from-[rgba(5,8,16,0.7)] before:to-transparent before:pointer-events-none`}>
      <a href="#" className="nav-brand font-['Playfair_Display'] text-[1.2rem] font-bold tracking-[0.25em] text-[#b8965a] uppercase no-underline relative z-[1] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
        КГ
      </a>
      
      <ul className="nav-items flex gap-[2.8rem] list-none relative z-[1] hidden md:flex">
        {['ЧОКУЛАР', 'МАДАНИЯТ', 'МАРШРУТТАР', 'БАЙЛАНЫШУУ'].map((item) => (
          <li key={item}>
            <a href={`#sec-${item === 'ЧОКУЛАР' ? 'peaks' : item === 'МАДАНИЯТ' ? 'culture' : item === 'МАРШРУТТАР' ? 'nomad' : ''}`} className="text-[0.65rem] tracking-[0.25em] uppercase text-[rgba(232,237,242,0.45)] no-underline font-medium relative transition-colors hover:text-[#b8965a] group">
              <MagneticLink>
                <ScrambleText text={item} className="scramble" />
              </MagneticLink>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
