"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Hero from "@/components/ui/Hero";
import Peaks from "@/components/sections/Peaks";
import Culture from "@/components/sections/Culture";
import Nomad from "@/components/sections/Nomad";
import Footer from "@/components/sections/Footer";

const Experience = dynamic(() => import("@/components/three/Experience"), { ssr: false });

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hudData, setHudData] = useState({ lat: "42.1234", lon: "74.5678", alt: 4200 });
  const [hudVisible, setHudVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollY / totalHeight;
      
      setScrollProgress(progress);
      setHudVisible(progress > 0.02);
      
      // Dynamic coordinate logic
      setHudData({
        lat: (42.1 + progress * 0.8).toFixed(4),
        lon: (74.5 + progress * 0.5).toFixed(4),
        alt: Math.round(12000 - progress * 8000)
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sections = ["hero", "peaks", "culture", "nomad"];
  const currentSectionIdx = Math.floor(scrollProgress * sections.length);

  return (
    <main className="relative bg-[#080c18] min-h-[400vh]">
      {/* WebGL Experience */}
      <Experience />

      {/* Brighter Grain */}
      <div className="grain-overlay opacity-[0.03]"></div>

      {/* Hero UI */}
      <div className="relative h-[150vh] pointer-events-none" id="sec-hero">
        <Hero />
      </div>

      {/* Progress Nav */}
      <div className="progress-nav hidden lg:flex">
        {sections.map((section, idx) => (
          <a
            key={section}
            href={`#sec-${section}`}
            className={`progress-dot ${currentSectionIdx === idx ? "active" : ""}`}
            title={section.toUpperCase()}
          />
        ))}
      </div>

      {/* HUD: Coordinates with better readability */}
      <div 
        id="hud" 
        className={`fixed bottom-4 right-4 md:bottom-8 md:right-8 p-4 md:p-6 glass-card rounded-xl text-[0.55rem] md:text-[0.6rem] tracking-[0.3em] text-[#d4af37] text-right font-['Montserrat'] z-20 transition-all duration-700 pointer-events-none ${hudVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="text-white/40 mb-2 uppercase text-[0.5rem] font-bold">Location Data</div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between gap-8"><span>LAT:</span> <span className="text-white">{hudData.lat}°</span></div>
          <div className="flex justify-between gap-8"><span>LON:</span> <span className="text-white">{hudData.lon}°</span></div>
          <div className="flex justify-between gap-8"><span>ALT:</span> <span className="text-white font-bold">{hudData.alt} m</span></div>
        </div>
      </div>

      {/* Content Sections */}
      <Peaks />
      <Culture />
      <Nomad />
      <Footer />
    </main>
  );
}
