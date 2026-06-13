"use client";

import { useEffect, useRef } from "react";

type Props = {
  color?: string;
  className?: string;
};

export function GradientOrb({ color = "#5b4af0", className = "" }: Props) {
  const orbRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const frame = useRef<number>(0);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.06;
      pos.current.y += (target.current.y - pos.current.y) * 0.06;
      if (orbRef.current) {
        orbRef.current.style.transform = `translate(${pos.current.x - 200}px, ${pos.current.y - 200}px)`;
      }
      frame.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    frame.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <>
      {/* Mouse-following primary orb */}
      <div
        ref={orbRef}
        className={`pointer-events-none fixed top-0 left-0 z-0 h-[400px] w-[400px] rounded-full opacity-35 blur-[100px] max-md:hidden ${className}`}
        style={{ background: color }}
        aria-hidden
      />
      {/* Fixed secondary orb — top right ambient */}
      <div
        className="pointer-events-none fixed top-[-120px] right-[-120px] z-0 h-[500px] w-[500px] rounded-full opacity-20 blur-[140px] max-md:hidden animate-float-slow"
        style={{ background: `${color}99` }}
        aria-hidden
      />
      {/* Fixed tertiary orb — bottom left ambient */}
      <div
        className="pointer-events-none fixed bottom-[-160px] left-[-100px] z-0 h-[420px] w-[420px] rounded-full opacity-15 blur-[120px] max-md:hidden"
        style={{ background: `rgba(139, 92, 246, 0.6)` }}
        aria-hidden
      />
    </>
  );
}
