"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

interface ScrambleTextProps {
  text: string;
  className?: string;
  trigger?: "hover" | "mount";
}

export function ScrambleText({ text, className, trigger = "hover" }: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const chars = "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ";

  const scramble = () => {
    let frame = 0;
    const total = 18;
    const interval = setInterval(() => {
      if (frame >= total) {
        setDisplayText(text);
        clearInterval(interval);
        return;
      }
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (index < Math.floor((frame / total) * text.length)) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      frame++;
    }, 35);
  };

  useEffect(() => {
    if (trigger === "mount") {
      scramble();
    }
  }, [trigger]);

  return (
    <motion.span 
      onHoverStart={() => trigger === "hover" && scramble()} 
      className={className}
    >
      {displayText}
    </motion.span>
  );
}

export function MagneticLink({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) * 0.35;
      const dy = (e.clientY - cy) * 0.35;
      gsap.to(el, { x: dx, y: dy, duration: 0.4, ease: "power2.out" });
    };

    const handleMouseLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.4, ease: "power2.out" });
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return <span ref={ref} className={`inline-block ${className}`}>{children}</span>;
}

export function CustomCursor() {
  const curRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;

    const handleMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const handleMouseDown = () => document.body.classList.add('click');
    const handleMouseUp = () => document.body.classList.remove('click');

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    const animate = () => {
      rx += (mx - rx) * 0.1;
      ry += (my - ry) * 0.1;
      if (dotRef.current) {
        dotRef.current.style.left = `${mx}px`;
        dotRef.current.style.top = `${my}px`;
      }
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`;
        ringRef.current.style.top = `${ry}px`;
      }
      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <div id="cur" ref={curRef}>
      <div id="cur-dot" ref={dotRef}></div>
      <div id="cur-ring" ref={ringRef}></div>
    </div>
  );
}
