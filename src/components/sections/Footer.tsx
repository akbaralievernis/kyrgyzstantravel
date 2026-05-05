"use client";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#050810] border-t border-[rgba(184,150,90,0.18)] p-[3rem_3.5rem] flex items-center justify-between">
      <div className="foot-brand font-['Playfair_Display'] text-[1rem] font-bold tracking-[0.2em] text-[#b8965a] uppercase">
        КЫРГЫЗСТАН
      </div>
      
      <ul className="foot-links flex gap-8 list-none hidden md:flex">
        {['Чокулар', 'Маданият', 'Маршруттар'].map((link) => (
          <li key={link}>
            <a href={`#sec-${link === 'Чокулар' ? 'peaks' : link === 'Маданият' ? 'culture' : 'nomad'}`} className="text-[0.6rem] tracking-[0.2em] uppercase text-[rgba(232,237,242,0.45)] no-underline transition-colors hover:text-[#b8965a]">
              {link}
            </a>
          </li>
        ))}
      </ul>
      
      <p className="foot-copy text-[0.6rem] tracking-[0.15em] text-[rgba(232,237,242,0.45)]">
        © 2024 — Көчмөндүн санарип бейиши
      </p>
    </footer>
  );
}
